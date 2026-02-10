# /project:beads-sync - Sync beads <-> ClickUp

## Description
Synchronizes beads issues with ClickUp tasks bidirectionally. Beads is the operational layer for devs/agents; ClickUp is the visual layer for PMs/stakeholders. This command keeps both in sync.

## Parameter
$ARGUMENTS = sync direction (optional):
- (empty) or `full` → Bidirectional sync (default)
- `push` → Push beads state → ClickUp only
- `pull` → Pull ClickUp tasks → beads only
- `status` → Show sync dashboard without syncing

## Flow

### Step 1: Validate prerequisites

1. **Check `.env`** for `CLICKUP_API_KEY`:
   - If missing: **ERROR** →
     ```
     CLICKUP_API_KEY not set.
     Add to .env: CLICKUP_API_KEY=pk_...
     ```

2. **Determine ClickUp List ID**:
   - Read from `.clickup/project.json` if it exists (field: `list_id`)
   - Or use env var `CLICKUP_LIST_ID`
   - Or from `.pm-config.yaml` under `clickup.list_id`
   - If none found: **ERROR** →
     ```
     ClickUp List ID not found.
     Set CLICKUP_LIST_ID in .env or run /project:clickup-criar
     ```

3. **Check beads is initialized**:
   - Run `bd list --json` to verify beads works
   - If fails: **ERROR** → `beads not initialized. Run: bd init`

### Step 2: Load sync library

Load `.claude/lib/clickup/beads-clickup-sync.js` and use its functions.

### Step 3: Execute sync based on argument

#### If `push` (beads → ClickUp):

1. Read all beads via `bd list --json`
2. Load mapping from `.beads/clickup-mapping.json`
3. For each unmapped bead → create ClickUp task
4. For each mapped bead with status change → update ClickUp status
5. Save updated mapping

**Status mapping (beads → ClickUp):**
| Beads | ClickUp |
|-------|---------|
| `open` (no owner) | `backlog` |
| `open` (with owner) | `ready` |
| `in_progress` | `doing` |
| `in_progress` + label `in-review` | `in review` |
| `open` + has blockers | `blocked` |
| `done` | `done` |

**Priority mapping (beads → ClickUp Fibonacci):**
| Beads Priority | Fibonacci |
|---------------|-----------|
| P0 (Critical) | 13 |
| P1 (High) | 8 |
| P2 (Medium) | 5 |
| P3 (Low) | 3 |
| P4 (Backlog) | 1 |

#### If `pull` (ClickUp → beads):

1. Fetch all tasks from ClickUp List via API
2. Load mapping
3. For each unmapped ClickUp task → create bead via `bd create`
4. For each mapped task with status change → update bead status
5. Save updated mapping

#### If `full` (default):

1. Run push (beads → ClickUp)
2. Run pull (ClickUp → beads)
3. Save mapping with timestamp

#### If `status`:

1. Load mapping
2. Read beads state
3. Show dashboard (no API calls)

### Step 4: Display sync dashboard

```
=== Beads <-> ClickUp Sync Dashboard ===

Last sync: 2026-02-09T20:00:00Z
ClickUp List: 901325201581

Sync Results:
  Beads → ClickUp:
    Created: 3 new tasks
    Updated: 2 status changes
    Errors: 0

  ClickUp → Beads:
    Created: 1 new bead
    Updated: 1 status change
    Errors: 0

Current State:
  Total beads: 15
  Mapped to ClickUp: 14
  Unmapped: 1

Status Breakdown:
  open (backlog): 5
  open_assigned (ready): 3
  in_progress (doing): 2
  in_review (in review): 1
  done (done): 4
```

### Step 5: Sync beads changes

After sync completes:
```bash
bd sync
```

## Mapping File

Location: `.beads/clickup-mapping.json` (gitignored, local state)

```json
{
  "mappings": {
    "frankflow-ai-squad-abc": "clickup_task_id_123"
  },
  "last_sync": "2026-02-09T20:00:00Z"
}
```

## Environment Variables
- `CLICKUP_API_KEY` - ClickUp API token
- `CLICKUP_LIST_ID` - (optional) Target ClickUp List ID

## Notes
- The mapping file is local-only (gitignored) — each developer has their own
- `push` is safe to run anytime — it only creates/updates, never deletes
- `pull` creates new beads for PM-created tasks
- `full` sync runs push first, then pull, to avoid duplicate creation
- Rate limits: paginated GET for lists >100 tasks
- On API errors, continues with remaining items and reports errors at end
- Run `bd sync` after to commit beads changes to git
