# Workflow: Start Task

Decision tree for starting work on a bead (task).

---

## Entry Point

User wants to start working on a task.

---

## Decision Tree

```
Start Task
    |
    +- Have Bead ID?
    |   +- Yes -> Go to step 2
    |   +- No -> Show available beads
    |           +- User picks one -> Got Bead ID
    |
    +- Is bead found?
    |   +- Yes -> Go to step 3
    |   +- No -> ERROR: Bead not found
    |
    +- Bead status = open/ready?
    |   +- Yes -> Go to step 4
    |   +- No (in_progress) -> Task already in progress
    |   |   +- Branch exists? -> Switch to branch
    |   +- No (other) -> ERROR: Can't start from this status
    |
    +- On develop branch?
    |   +- Yes -> Go to step 5
    |   +- No -> Uncommitted changes?
    |       +- Yes -> Stash or commit first
    |       +- No -> Checkout develop
    |
    +- Develop up-to-date?
    |   +- Yes -> Go to step 6
    |   +- No -> git pull origin develop
    |
    +- Create feature branch
    |   +- Name: feature/BEADID-description
    |       +- Extract description from bead title
    |
    +- Update bead
    |   +- bd update BEADID --status in_progress
    |   +- bd update BEADID --branch <branch name>
    |
    +- Show bead details & checklist
        +- DONE
```

---

## Commands

```bash
/project:iniciar BEAD_ID
```

---

## Example Flow

```
User: /project:iniciar abc123

Claude:
  1. Fetching bead...
     - Found: "Implement user login"

  2. Checking status...
     - Status: ready (can start)

  3. Preparing workspace...
     - On develop branch
     - Up-to-date with remote

  4. Creating branch...
     - Created: feature/abc123-user-login

  5. Updating bead...
     - Status: ready -> in_progress
     - Branch field updated

  Bead Details:
  - Estimation: 5 points
  - Sprint: Sprint 2
  - Checklist: 4 items

  Ready to code!
```

---

## Error Handling

### Bead Not Found
```
Bead abc123 not found

Verify:
  - Bead ID is correct
  - Bead exists in the project
  - Run: bd list
```

### Already In Progress
```
Bead is already "in_progress"

Existing branch: feature/abc123-user-login

Options:
  1. Switch to existing branch
  2. Create new branch (discouraged)
  3. Cancel

Choose: [1/2/3]
```

### Uncommitted Changes
```
You have uncommitted changes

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

**Version**: 2.0.0
