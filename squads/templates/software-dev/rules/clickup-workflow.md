# ClickUp Workflow Rules - ENFORCEMENT ENABLED

**Status**: ACTIVE - Claude Code will enforce ClickUp sync automatically

## Purpose
Ensure ClickUp always reflects the true state of development work, enabling accurate tracking, sprint planning, and team visibility.

---

## 🔄 Status Synchronization Rules

### Status Flow (Must Follow)
```
backlog → ready → doing → in review → testing → done
                     ↓
                  blocked
```

### BLOCKING: Invalid Status Transitions

**Never allow**:
- `backlog` → `done` (skip intermediate states)
- `done` → `doing` (moving backwards)
- `in review` → `backlog` (use `blocked` instead)

**Validation**:
```javascript
const VALID_TRANSITIONS = {
  'backlog': ['ready', 'doing'],
  'ready': ['doing', 'backlog'],
  'doing': ['in review', 'blocked', 'backlog'],
  'in review': ['testing', 'doing', 'blocked'],
  'blocked': ['doing', 'backlog'],
  'testing': ['done', 'doing'],
  'done': [] // final state
};

function validateTransition(from, to) {
  if (!VALID_TRANSITIONS[from].includes(to)) {
    BLOCK: `Invalid transition: ${from} → ${to}`;
  }
}
```

**Error Message**:
```
❌ BLOCKED: Invalid status transition

Current: ${current_status}
Attempted: ${new_status}

Valid next states: ${VALID_TRANSITIONS[current_status].join(', ')}

💡 Did you mean:
   - Move to 'blocked' if waiting on something
   - Move to 'backlog' to deprioritize
```

---

## 🎯 When to Update ClickUp Status

### Automatic Updates (Claude Code does this)

| Git Action | ClickUp Update | Trigger |
|------------|----------------|---------|
| `/project:iniciar TASKID` | `backlog/ready` → `doing` | Command execution |
| `git push` (first time) | Add GitHub Branch field | First push detected |
| `/project:enviar` (create PR) | `doing` → `in review` | PR created |
| PR merged | `in review/testing` → `done` | GitHub webhook/manual |
| PR closed (not merged) | `in review` → `doing` or `backlog` | PR closed |

### Manual Updates Required

| Scenario | Action | ClickUp Update |
|----------|--------|----------------|
| Blocked by dependency | Developer marks | → `blocked` + add blocker comment |
| Ready for QA testing | Developer marks | → `testing` |
| Bug found in testing | QA marks | → `doing` + add bug comment |
| Task deprioritized | PM/PO marks | → `backlog` |

---

## 📋 Required Custom Fields

### BLOCKING: Missing Required Fields Before PR

Before creating a PR, these fields MUST be filled:

#### 1. GitHub Branch
**Field ID**: `9795bc9d-a01d-4db0-9aff-01309e3f9953`
**Type**: Text
**Format**: `feature/TASKID-description`

**Validation**:
```bash
branch=$(git branch --show-current)
if [[ ! $branch =~ ^feature/[a-zA-Z0-9]+-[a-z0-9-]+$ ]]; then
  BLOCK: "Invalid branch name format"
fi

# Check if field is set in ClickUp
current_value=$(get_clickup_field "GitHub Branch" "$TASK_ID")
if [[ "$current_value" != "$branch" ]]; then
  AUTO_FIX: Update ClickUp with current branch
fi
```

---

#### 2. Sprint
**Field ID**: `86968805-f11c-4b39-af40-5881050fc994`
**Type**: Dropdown
**Options**: Sprint 1, Sprint 2, Sprint 3, Sprint 4, Sprint 5, Sprint 6

**Validation**:
```bash
sprint=$(get_clickup_field "Sprint" "$TASK_ID")
if [[ -z "$sprint" || "$sprint" == "null" ]]; then
  WARN: "Sprint not set - task may not appear in sprint planning"
  # Suggest current active sprint
  current_sprint=$(get_current_sprint)
  AUTO_FIX: Set to "${current_sprint}"
fi
```

**Warning Message**:
```
⚠️  WARNING: Sprint field not set

This task won't appear in sprint planning/burndown.

🔧 Suggested sprint: ${current_sprint} (currently active)

Set sprint now? [Y/n]
```

---

#### 3. Fibonacci (Estimation)
**Field ID**: `f3e09707-a768-4da5-ae5c-386fdc4e4a12`
**Type**: Dropdown
**Options**: 1, 2, 3, 5, 8, 13, 21

**Validation**:
```bash
fibonacci=$(get_clickup_field "Fibonacci" "$TASK_ID")
if [[ -z "$fibonacci" || "$fibonacci" == "null" ]]; then
  WARN: "Estimation not set"
  # Suggest based on changed lines
  lines_changed=$(git diff develop --stat | tail -1 | grep -oE '[0-9]+ insertions')
  suggested=$(estimate_fibonacci "$lines_changed")
  AUTO_FIX: Set to "${suggested}"
fi
```

**Estimation Guidelines**:
```
1  = Tiny (< 50 lines, < 1 hour)
2  = Small (50-100 lines, 1-2 hours)
3  = Medium (100-200 lines, 2-4 hours)
5  = Large (200-400 lines, 4-8 hours)
8  = Very Large (400-800 lines, 1-2 days)
13 = Huge (800+ lines, 2-3 days)
21 = Epic (should be split into smaller tasks)
```

**Warning Message**:
```
⚠️  WARNING: Fibonacci estimation not set

Estimated based on changes: ${suggested} (${lines_changed} lines)

Guidelines:
  1 = < 1h, 2 = 1-2h, 3 = 2-4h, 5 = 4-8h, 8 = 1-2d, 13 = 2-3d

Set estimation to ${suggested}? [Y/n/custom]
```

---

#### 4. GitHub PR (After PR Created)
**Field ID**: `b5f7989f-132d-432a-87c7-4a2b1c4a19d3`
**Type**: URL
**Format**: `https://github.com/org/repo/pull/123`

**Validation**:
```bash
# Auto-filled when PR is created
pr_url=$(gh pr view --json url -q .url)
current_value=$(get_clickup_field "GitHub PR" "$TASK_ID")

if [[ -n "$pr_url" && "$current_value" != "$pr_url" ]]; then
  AUTO_FIX: Update ClickUp with PR URL
fi
```

---

## 🔄 Sync Triggers

### When `/project:clickup-sync` Runs

**Purpose**: Bidirectional sync between Git context and ClickUp

**What it does**:
1. **Git → ClickUp**:
   - Update GitHub Branch field with current branch
   - Update GitHub PR field if PR exists
   - Update status based on git/PR state

2. **ClickUp → Local**:
   - Fetch task details (title, description, checklist)
   - Fetch current sprint
   - Fetch estimation
   - Show dashboard summary

**Output**:
```
📊 ClickUp Sync Dashboard
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Task: #abc123 - Implement user login
Status: doing → in review (updated ✓)

Custom Fields:
  ✓ GitHub Branch: feature/abc123-user-login
  ✓ GitHub PR: https://github.com/org/repo/pull/456
  ✓ Sprint: Sprint 2
  ✓ Fibonacci: 5

Sprint Progress:
  Sprint 2: 12/20 points completed (60%)
  Remaining: 4 tasks

Next Actions:
  → Wait for PR review
  → Address CodeRabbit feedback if any
```

---

## 🚨 Critical Sync Points

### Point 1: Starting Work (`/project:iniciar`)

**MUST happen**:
1. Verify task exists in ClickUp
2. Check task is in `backlog` or `ready` status
3. Move to `doing`
4. Create feature branch
5. Update GitHub Branch field

**Validation**:
```bash
validate_task_start() {
  # 1. Task exists
  task=$(fetch_clickup_task "$TASK_ID")
  [[ -z "$task" ]] && BLOCK: "Task $TASK_ID not found in ClickUp"

  # 2. Valid starting status
  status=$(echo "$task" | jq -r .status.status)
  [[ "$status" != "backlog" && "$status" != "ready" ]] &&
    BLOCK: "Task is in '$status', must be 'backlog' or 'ready' to start"

  # 3. Update status
  update_clickup_status "$TASK_ID" "doing"

  # 4. Create branch
  branch="feature/${TASK_ID}-${description}"
  git checkout -b "$branch"

  # 5. Update custom field
  update_clickup_field "$TASK_ID" "GitHub Branch" "$branch"
}
```

---

### Point 2: Creating PR (`/project:enviar`)

**MUST happen**:
1. Verify all required fields are set
2. Move status to `in review`
3. Update GitHub PR field
4. Add PR link to task comments

**Validation**:
```bash
validate_pr_creation() {
  # 1. Required fields
  check_required_fields "$TASK_ID" || BLOCK: "Missing required fields"

  # 2. Create PR
  pr_url=$(gh pr create --base develop --title "$title" --body "$body")

  # 3. Update ClickUp
  update_clickup_status "$TASK_ID" "in review"
  update_clickup_field "$TASK_ID" "GitHub PR" "$pr_url"

  # 4. Add comment
  add_clickup_comment "$TASK_ID" "PR created: $pr_url"
}
```

---

### Point 3: PR Merged

**MUST happen**:
1. Move status to `done`
2. Add merge comment with commit SHA
3. Close task if all checklist items done

**Validation**:
```bash
on_pr_merged() {
  # 1. Update status
  update_clickup_status "$TASK_ID" "done"

  # 2. Add comment
  merge_sha=$(gh pr view --json mergeCommit -q .mergeCommit.oid)
  add_clickup_comment "$TASK_ID" "PR merged: $merge_sha"

  # 3. Check if should close
  checklist=$(get_task_checklist "$TASK_ID")
  all_done=$(echo "$checklist" | jq 'all(.resolved == true)')
  [[ "$all_done" == "true" ]] && close_task "$TASK_ID"
}
```

---

## 📊 Dashboard Requirements

### `/project:status` Output

Must show:
- Current task (ID, title, status)
- Custom fields (Branch, PR, Sprint, Fibonacci)
- Git status (branch, commits ahead/behind)
- PR status (if exists: reviews, CI, checks)
- Sprint progress (points completed/total)
- Next recommended action

**Example**:
```
╭─────────────────────────────────────────────╮
│  📋 Project Status Dashboard                │
╰─────────────────────────────────────────────╯

🎯 Current Task
   #abc123: Implement user login
   Status: doing
   Sprint: Sprint 2 (5 points)

📂 Git Context
   Branch: feature/abc123-user-login
   Commits: 3 ahead of develop
   Changes: 12 files, +456/-123 lines

🔗 GitHub
   PR: #456 (in review)
   ✓ CI passed
   ✓ CodeRabbit approved
   ⏳ Awaiting 1 approval

📈 Sprint Progress
   Sprint 2: 12/20 points (60%)
   Days remaining: 3
   Velocity: 4 pts/day

⚡ Next Action
   → Respond to PR review comments
```

---

## 🛠️ ClickUp API Helpers

### Fetch Task
```bash
fetch_clickup_task() {
  local task_id=$1
  curl -s -H "Authorization: $CLICKUP_API_KEY" \
    "https://api.clickup.com/api/v2/task/${task_id}"
}
```

### Update Status
```bash
update_clickup_status() {
  local task_id=$1
  local new_status=$2
  curl -s -X PUT \
    -H "Authorization: $CLICKUP_API_KEY" \
    -H "Content-Type: application/json" \
    -d "{\"status\": \"$new_status\"}" \
    "https://api.clickup.com/api/v2/task/${task_id}"
}
```

### Update Custom Field
```bash
update_clickup_field() {
  local task_id=$1
  local field_name=$2
  local field_value=$3

  # Map field name to ID
  case "$field_name" in
    "GitHub Branch") field_id="9795bc9d-a01d-4db0-9aff-01309e3f9953" ;;
    "GitHub PR") field_id="b5f7989f-132d-432a-87c7-4a2b1c4a19d3" ;;
    "Sprint") field_id="86968805-f11c-4b39-af40-5881050fc994" ;;
    "Fibonacci") field_id="f3e09707-a768-4da5-ae5c-386fdc4e4a12" ;;
  esac

  curl -s -X POST \
    -H "Authorization: $CLICKUP_API_KEY" \
    -H "Content-Type: application/json" \
    -d "{\"value\": \"$field_value\"}" \
    "https://api.clickup.com/api/v2/task/${task_id}/field/${field_id}"
}
```

---

## 🔍 Validation Summary

| Checkpoint | Blocking | Warning | Auto-Fix |
|------------|----------|---------|----------|
| Status transition | ✅ | - | ❌ |
| Required fields before PR | ✅ | - | ✅ |
| Sprint not set | - | ✅ | ✅ |
| Fibonacci not set | - | ✅ | ✅ |
| Branch name mismatch | - | ✅ | ✅ |
| PR URL missing | - | - | ✅ |

---

**Last Updated**: 2026-02-08
**Maintained By**: Project Framework
**Version**: 1.0.0
