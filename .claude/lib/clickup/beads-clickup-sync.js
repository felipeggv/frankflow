/**
 * @fileoverview Beads <-> ClickUp Bidirectional Sync
 *
 * Synchronizes beads issues with ClickUp tasks, allowing:
 * - Developers/agents to work in beads (bd CLI)
 * - PMs/stakeholders to view progress in ClickUp
 *
 * Source of truth: Beads for dev work, ClickUp for PM work.
 * The sync reconciles both sides.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// --- Status Mapping ---

const BEADS_TO_CLICKUP_STATUS = {
  open: 'backlog',        // open with no assignee
  open_assigned: 'ready', // open with assignee
  in_progress: 'doing',
  in_review: 'in review',
  blocked: 'blocked',
  done: 'done',
};

const CLICKUP_TO_BEADS_STATUS = {
  backlog: 'open',
  ready: 'open',
  doing: 'in_progress',
  'in review': 'in_progress', // beads has no in_review status; use label
  blocked: 'open',            // beads blocked = open + has blockers
  testing: 'in_progress',
  done: 'done',
};

// --- Priority Mapping ---

const BEADS_PRIORITY_TO_FIBONACCI = {
  0: 13, // P0 Critical
  1: 8,  // P1 High
  2: 5,  // P2 Medium
  3: 3,  // P3 Low
  4: 1,  // P4 Backlog
};

const FIBONACCI_TO_BEADS_PRIORITY = {
  21: 0,
  13: 0,
  8: 1,
  5: 2,
  3: 3,
  2: 4,
  1: 4,
};

// --- Mapping File Management ---

const MAPPING_FILE = path.join(process.cwd(), '.beads', 'clickup-mapping.json');

function loadMapping() {
  try {
    if (fs.existsSync(MAPPING_FILE)) {
      return JSON.parse(fs.readFileSync(MAPPING_FILE, 'utf8'));
    }
  } catch (error) {
    console.error(`Warning: Could not load mapping file: ${error.message}`);
  }
  return { mappings: {}, last_sync: null };
}

function saveMapping(mapping) {
  mapping.last_sync = new Date().toISOString();
  const dir = path.dirname(MAPPING_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(MAPPING_FILE, JSON.stringify(mapping, null, 2) + '\n');
}

// --- Beads Operations ---

function getBeadsState() {
  try {
    const output = execSync('bd list --json 2>/dev/null', {
      encoding: 'utf8',
      timeout: 10000,
    });
    return JSON.parse(output || '[]');
  } catch (error) {
    console.error(`Error reading beads state: ${error.message}`);
    return [];
  }
}

function getBeadDetails(beadId) {
  try {
    const output = execSync(`bd show ${beadId} --json 2>/dev/null`, {
      encoding: 'utf8',
      timeout: 10000,
    });
    return JSON.parse(output);
  } catch {
    return null;
  }
}

function resolveBeadsStatus(bead) {
  if (bead.status === 'done') return 'done';
  if (bead.status === 'in_progress') {
    // Check for in_review label
    if (bead.labels && bead.labels.includes('in-review')) {
      return 'in_review';
    }
    return 'in_progress';
  }
  if (bead.status === 'open') {
    if (bead.dependency_count > 0) return 'blocked';
    if (bead.owner) return 'open_assigned';
    return 'open';
  }
  return 'open';
}

function mapBeadsStatusToClickUp(beadsStatus) {
  return BEADS_TO_CLICKUP_STATUS[beadsStatus] || 'backlog';
}

function createBeadFromClickUp(task) {
  const priority = FIBONACCI_TO_BEADS_PRIORITY[task.fibonacci] || 2;
  const title = task.name.replace(/"/g, '\\"');

  try {
    const output = execSync(
      `bd create --title="${title}" --type=task --priority=${priority} 2>/dev/null`,
      { encoding: 'utf8', timeout: 10000 },
    );
    // Extract bead ID from output
    const match = output.match(/([a-z0-9-]+-[a-z0-9]+)/);
    return match ? match[1] : null;
  } catch (error) {
    console.error(`Error creating bead for "${task.name}": ${error.message}`);
    return null;
  }
}

function updateBeadStatus(beadId, clickUpStatus) {
  const beadsStatus = CLICKUP_TO_BEADS_STATUS[clickUpStatus.toLowerCase()];
  if (!beadsStatus) return;

  try {
    if (beadsStatus === 'done') {
      execSync(`bd close ${beadId} 2>/dev/null`, { timeout: 10000 });
    } else if (beadsStatus === 'in_progress') {
      execSync(`bd update ${beadId} --status=in_progress 2>/dev/null`, { timeout: 10000 });
    }
    // 'open' is default, no update needed unless reopening
  } catch (error) {
    console.error(`Error updating bead ${beadId}: ${error.message}`);
  }
}

// --- ClickUp Operations ---

function getClickUpHeaders() {
  const apiKey = process.env.CLICKUP_API_KEY;
  if (!apiKey) {
    throw new Error('CLICKUP_API_KEY not set. Add it to .env file.');
  }
  return {
    Authorization: apiKey,
    'Content-Type': 'application/json',
  };
}

function curlClickUp(method, endpoint, data) {
  const headers = getClickUpHeaders();
  const headerFlags = Object.entries(headers)
    .map(([k, v]) => `-H "${k}: ${v}"`)
    .join(' ');

  let cmd = `curl -s -X ${method} ${headerFlags}`;
  if (data) {
    const jsonStr = JSON.stringify(data).replace(/"/g, '\\"');
    cmd += ` -d "${jsonStr}"`;
  }
  cmd += ` "https://api.clickup.com/api/v2${endpoint}"`;

  try {
    const output = execSync(cmd, { encoding: 'utf8', timeout: 30000 });
    return JSON.parse(output);
  } catch (error) {
    console.error(`ClickUp API error (${method} ${endpoint}): ${error.message}`);
    return null;
  }
}

function getClickUpTasks(listId) {
  const tasks = [];
  let page = 0;
  let hasMore = true;

  while (hasMore) {
    const result = curlClickUp(
      'GET',
      `/list/${listId}/task?include_closed=true&subtasks=true&page=${page}`,
    );

    if (!result || !result.tasks) break;

    tasks.push(...result.tasks);
    hasMore = result.tasks.length >= 100;
    page++;
  }

  return tasks;
}

function parseClickUpTask(task) {
  const customFields = {};
  if (task.custom_fields) {
    for (const field of task.custom_fields) {
      if (field.name === 'Fibonacci' && field.value != null) {
        customFields.fibonacci = typeof field.value === 'object'
          ? parseInt(field.value.orderindex || 0)
          : parseInt(field.value);
      }
      if (field.name === 'Sprint' && field.value != null) {
        customFields.sprint = typeof field.value === 'object'
          ? field.value.name || field.value
          : field.value;
      }
      if (field.name === 'GitHub Branch' && field.value) {
        customFields.branch = field.value;
      }
      if (field.name === 'GitHub PR' && field.value) {
        customFields.pr = field.value;
      }
    }
  }

  return {
    id: task.id,
    name: task.name,
    status: task.status?.status?.toLowerCase() || 'backlog',
    assignees: (task.assignees || []).map(a => a.username || a.email),
    ...customFields,
  };
}

function createClickUpTask(listId, bead, fibonacci) {
  const data = {
    name: bead.title,
    status: mapBeadsStatusToClickUp(resolveBeadsStatus(bead)),
  };

  // Set Fibonacci custom field if mapped
  if (fibonacci) {
    data.custom_fields = [
      {
        id: 'f3e09707-a768-4da5-ae5c-386fdc4e4a12',
        value: fibonacci,
      },
    ];
  }

  return curlClickUp('POST', `/list/${listId}/task`, data);
}

function updateClickUpTaskStatus(taskId, status) {
  return curlClickUp('PUT', `/task/${taskId}`, { status });
}

function updateClickUpCustomField(taskId, fieldId, value) {
  return curlClickUp('POST', `/task/${taskId}/field/${fieldId}`, { value });
}

// --- Diff & Sync Logic ---

function diffStates(beadsIssues, clickUpTasks, mapping) {
  const changes = {
    beadsToClickUp: [],   // Changes to push to ClickUp
    clickUpToBeads: [],   // Changes to pull into beads
    newInBeads: [],       // Beads issues not in ClickUp
    newInClickUp: [],     // ClickUp tasks not in beads
    statusConflicts: [],  // Both changed since last sync
  };

  const mappedBeadIds = new Set(Object.keys(mapping.mappings));
  const mappedClickUpIds = new Set(Object.values(mapping.mappings));

  // Check beads issues against mapping
  for (const bead of beadsIssues) {
    const clickUpId = mapping.mappings[bead.id];

    if (!clickUpId) {
      // New bead, not yet synced to ClickUp
      changes.newInBeads.push(bead);
      continue;
    }

    // Find corresponding ClickUp task
    const clickUpTask = clickUpTasks.find(t => t.id === clickUpId);
    if (!clickUpTask) {
      // ClickUp task deleted — flag for user
      changes.beadsToClickUp.push({
        type: 'orphaned',
        bead,
        message: `Bead ${bead.id} mapped to ClickUp ${clickUpId} but task not found`,
      });
      continue;
    }

    // Compare statuses
    const beadsStatus = mapBeadsStatusToClickUp(resolveBeadsStatus(bead));
    const clickUpStatus = clickUpTask.status;

    if (beadsStatus !== clickUpStatus) {
      // Status differs — beads wins for dev work
      changes.beadsToClickUp.push({
        type: 'status_update',
        bead,
        clickUpTask,
        beadsStatus,
        clickUpStatus,
      });
    }
  }

  // Check ClickUp tasks against mapping
  for (const task of clickUpTasks) {
    if (!mappedClickUpIds.has(task.id)) {
      // New ClickUp task, not yet synced to beads
      changes.newInClickUp.push(task);
    }
  }

  return changes;
}

// --- Main Sync Functions ---

async function syncBeadsToClickUp(listId) {
  console.log('Syncing beads → ClickUp...\n');

  const mapping = loadMapping();
  const beadsIssues = getBeadsState();
  const clickUpTasks = getClickUpTasks(listId).map(parseClickUpTask);

  const diff = diffStates(beadsIssues, clickUpTasks, mapping);
  const results = { created: 0, updated: 0, errors: 0 };

  // Create new ClickUp tasks for unmapped beads
  for (const bead of diff.newInBeads) {
    const fibonacci = BEADS_PRIORITY_TO_FIBONACCI[bead.priority] || 5;
    console.log(`  Creating ClickUp task for: ${bead.title}`);

    const result = createClickUpTask(listId, bead, fibonacci);
    if (result && result.id) {
      mapping.mappings[bead.id] = result.id;
      results.created++;
      console.log(`    -> Created: ${result.id}`);
    } else {
      results.errors++;
      console.log(`    -> FAILED`);
    }
  }

  // Push status updates
  for (const change of diff.beadsToClickUp) {
    if (change.type === 'status_update') {
      console.log(
        `  Updating ${change.clickUpTask.id}: ${change.clickUpStatus} → ${change.beadsStatus}`,
      );
      const result = updateClickUpTaskStatus(change.clickUpTask.id, change.beadsStatus);
      if (result) {
        results.updated++;
      } else {
        results.errors++;
      }
    }
  }

  saveMapping(mapping);

  console.log(`\nBeads → ClickUp: ${results.created} created, ${results.updated} updated, ${results.errors} errors`);
  return results;
}

async function syncClickUpToBeads(listId) {
  console.log('Syncing ClickUp → beads...\n');

  const mapping = loadMapping();
  const beadsIssues = getBeadsState();
  const clickUpTasks = getClickUpTasks(listId).map(parseClickUpTask);

  const diff = diffStates(beadsIssues, clickUpTasks, mapping);
  const results = { created: 0, updated: 0, errors: 0 };

  // Create beads for unmapped ClickUp tasks
  for (const task of diff.newInClickUp) {
    console.log(`  Creating bead for: ${task.name}`);

    const beadId = createBeadFromClickUp(task);
    if (beadId) {
      mapping.mappings[beadId] = task.id;
      results.created++;
      console.log(`    -> Created: ${beadId}`);

      // Set status if not open/backlog
      if (task.status !== 'backlog') {
        updateBeadStatus(beadId, task.status);
      }
    } else {
      results.errors++;
      console.log(`    -> FAILED`);
    }
  }

  // Pull status updates from ClickUp to beads
  const reverseMapping = {};
  for (const [beadId, clickUpId] of Object.entries(mapping.mappings)) {
    reverseMapping[clickUpId] = beadId;
  }

  for (const task of clickUpTasks) {
    const beadId = reverseMapping[task.id];
    if (!beadId) continue;

    const bead = beadsIssues.find(b => b.id === beadId);
    if (!bead) continue;

    const currentBeadsStatus = mapBeadsStatusToClickUp(resolveBeadsStatus(bead));
    if (currentBeadsStatus !== task.status) {
      console.log(`  Updating bead ${beadId}: ${currentBeadsStatus} → ${task.status}`);
      updateBeadStatus(beadId, task.status);
      results.updated++;
    }
  }

  saveMapping(mapping);

  console.log(`\nClickUp → beads: ${results.created} created, ${results.updated} updated, ${results.errors} errors`);
  return results;
}

async function fullSync(listId) {
  console.log('=== Full Bidirectional Sync ===\n');

  const pushResults = await syncBeadsToClickUp(listId);
  console.log('');
  const pullResults = await syncClickUpToBeads(listId);

  console.log('\n=== Sync Complete ===');
  console.log(`  Push: ${pushResults.created} created, ${pushResults.updated} updated`);
  console.log(`  Pull: ${pullResults.created} created, ${pullResults.updated} updated`);

  const mapping = loadMapping();
  console.log(`  Total mappings: ${Object.keys(mapping.mappings).length}`);
  console.log(`  Last sync: ${mapping.last_sync}`);

  return { push: pushResults, pull: pullResults };
}

function showSyncDashboard(listId) {
  const mapping = loadMapping();
  const beadsIssues = getBeadsState();

  const totalMappings = Object.keys(mapping.mappings).length;
  const unmappedBeads = beadsIssues.filter(b => !mapping.mappings[b.id]).length;

  // Count by status
  const statusCounts = {};
  for (const bead of beadsIssues) {
    const status = resolveBeadsStatus(bead);
    statusCounts[status] = (statusCounts[status] || 0) + 1;
  }

  console.log('=== Beads <-> ClickUp Sync Dashboard ===\n');
  console.log(`Last sync: ${mapping.last_sync || 'never'}`);
  console.log(`ClickUp List: ${listId}`);
  console.log(`Total beads: ${beadsIssues.length}`);
  console.log(`Mapped to ClickUp: ${totalMappings}`);
  console.log(`Unmapped: ${unmappedBeads}`);
  console.log('');
  console.log('Status breakdown:');
  for (const [status, count] of Object.entries(statusCounts)) {
    const clickUpStatus = BEADS_TO_CLICKUP_STATUS[status] || status;
    console.log(`  ${status} (${clickUpStatus}): ${count}`);
  }
}

module.exports = {
  syncBeadsToClickUp,
  syncClickUpToBeads,
  fullSync,
  loadMapping,
  saveMapping,
  showSyncDashboard,
  getBeadsState,
  resolveBeadsStatus,
  mapBeadsStatusToClickUp,
  diffStates,
  // Exported for testing
  BEADS_TO_CLICKUP_STATUS,
  CLICKUP_TO_BEADS_STATUS,
  BEADS_PRIORITY_TO_FIBONACCI,
  FIBONACCI_TO_BEADS_PRIORITY,
};
