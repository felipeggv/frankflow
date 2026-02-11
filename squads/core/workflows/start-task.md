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
    |   +- No (other) -> ERROR: Can't start from this status
    |
    +- Update bead
    |   +- bd update BEADID --status in_progress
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
     - Found: "Task title"

  2. Checking status...
     - Status: open (can start)

  3. Updating bead...
     - Status: open -> in_progress

  Bead Details:
  - Priority: P2
  - Dependencies: none

  Ready to work!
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

Options:
  1. Continue working on it
  2. Cancel
```

---

## Integration

Used by:
- `/project:iniciar`
- Dashboard when picking task

---

**Version**: 1.0.0
