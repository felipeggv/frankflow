# Workflow: Finish Task

Decision tree for completing a task.

---

## Entry Point

User has finished work and wants to mark task as complete.

---

## Decision Tree

```
Finish Task
    |
    +- Work complete?
    |   +- Yes -> Go to step 2
    |   +- No -> Continue working
    |
    +- Run validations
    |   +- All pass -> Go to step 3
    |   +- Warnings -> Ask user: continue?
    |   +- Errors -> BLOCK: Fix issues first
    |
    +- Update bead
    |   +- bd close BEADID
    |
    +- Show completion summary
        +- DONE
```

---

## Commands

```bash
bd close BEAD_ID
```

---

## Pre-Completion Checks

Before closing task, verify:

**Beads**
- Bead in "in_progress" status
- All acceptance criteria met
- No open blockers

**Quality**
- Work has been reviewed/validated
- Results meet expectations

---

## Example Flow

```
User: bd close abc123

Claude:
  1. Checking task...
     - Found: "Task title"
     - Status: in_progress

  2. Closing task...
     - Status: in_progress -> closed

  Task completed!

  Next: /project:triage (see what to work on next)
```

---

## After Completion

1. **Check for unblocked tasks**:
   ```bash
   bd ready
   ```

2. **Start next task**:
   ```bash
   /project:triage next
   /project:iniciar NEXT_BEAD_ID
   ```

---

**Version**: 1.0.0
