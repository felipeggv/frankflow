# Workflow: Start Task

Decision tree for starting work on a ClickUp task.

---

## Entry Point

User wants to start working on a task.

---

## Decision Tree

```
Start Task
    │
    ├─ Have Task ID?
    │   ├─ Yes → Go to step 2
    │   └─ No → Show available tasks
    │           └─ User picks one → Got Task ID
    │
    ├─ Is task in ClickUp?
    │   ├─ Yes → Go to step 3
    │   └─ No → ERROR: Task not found
    │
    ├─ Task status = backlog/ready?
    │   ├─ Yes → Go to step 4
    │   ├─ No (doing) → Task already in progress
    │   │   └─ Branch exists? → Switch to branch
    │   └─ No (other) → ERROR: Can't start from this status
    │
    ├─ On develop branch?
    │   ├─ Yes → Go to step 5
    │   └─ No → Uncommitted changes?
    │       ├─ Yes → Stash or commit first
    │       └─ No → Checkout develop
    │
    ├─ Develop up-to-date?
    │   ├─ Yes → Go to step 6
    │   └─ No → git pull origin develop
    │
    ├─ Create feature branch
    │   └─ Name: feature/TASKID-description
    │       └─ Extract description from task title
    │
    ├─ Update ClickUp
    │   ├─ Status: → doing
    │   ├─ GitHub Branch: → branch name
    │   └─ Start timer (if enabled)
    │
    └─ Show task details & checklist
        └─ DONE ✓
```

---

## Commands

```bash
/project:iniciar TASKID
```

---

## Example Flow

```
User: /project:iniciar abc123

Claude:
  1. Fetching task...
     ✓ Found: "Implement user login"

  2. Checking status...
     ✓ Status: ready (can start)

  3. Preparing workspace...
     ✓ On develop branch
     ✓ Up-to-date with remote

  4. Creating branch...
     ✓ Created: feature/abc123-user-login

  5. Updating ClickUp...
     ✓ Status: ready → doing
     ✓ GitHub Branch updated

  Task Details:
  - Estimation: 5 points
  - Sprint: Sprint 2
  - Checklist: 4 items

  Ready to code! 🚀
```

---

## Error Handling

### Task Not Found
```
❌ Task abc123 not found in ClickUp

Verify:
  - Task ID is correct
  - Task exists in configured space
  - API key has access
```

### Already In Progress
```
⚠️  Task is already "doing"

Existing branch: feature/abc123-user-login

Options:
  1. Switch to existing branch
  2. Create new branch (discouraged)
  3. Cancel

Choose: [1/2/3]
```

### Uncommitted Changes
```
⚠️  You have uncommitted changes

Options:
  1. Commit changes: /project:commit
  2. Stash changes: git stash
  3. Cancel

Choose: [1/2/3]
```

---

## Integration

Used by:
- `/project:iniciar`
- Dashboard when picking task

---

**Version**: 1.0.0
