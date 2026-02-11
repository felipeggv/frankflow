# Workflow: Finish Task

Decision tree for completing a task and creating PR.

---

## Entry Point

Developer has finished coding and wants to create PR.

---

## Decision Tree

```
Finish Task (Create PR)
    |
    +- Working tree clean?
    |   +- Yes -> Go to step 2
    |   +- No -> Uncommitted changes
    |       +- Commit or stash first
    |
    +- Has commits?
    |   +- Yes -> Go to step 3
    |   +- No -> ERROR: No work to submit
    |
    +- Run /project:validar
    |   +- All pass -> Go to step 4
    |   +- Warnings -> Ask user: continue?
    |   +- Errors -> BLOCK: Fix issues first
    |
    +- Branch pushed to remote?
    |   +- Yes -> Go to step 5
    |   +- No -> git push origin BRANCH
    |
    +- Generate PR template
    |   +- Title: from commits
    |   +- Body: summary + checklist
    |   +- Link bead
    |
    +- Assign reviewers
    |   +- Auto-detect from files
    |   +- Add CodeRabbit
    |   +- Team members
    |
    +- Create PR
    |   +- Base: develop
    |
    +- Update bead
    |   +- bd update BEADID --status in_review
    |   +- bd update BEADID --pr <PR_URL>
    |
    +- Show PR URL & next steps
        +- DONE
```

---

## Commands

```bash
/project:enviar
```

---

## Pre-Flight Checks

Before creating PR, verify:

**Git Workflow**
- Not on protected branch
- Branch name valid
- All commits conventional
- All commits have task ID
- Up-to-date with develop

**Beads**
- Bead in "in_progress" status
- Required fields filled
- Branch field matches

**CI/CD**
- Lint passing
- Tests passing
- Build succeeds

**Quality**
- No console.log
- No debugger
- No large files
- Good test coverage

---

## Example Flow

```
User: /project:enviar

Claude:
  1. Pre-flight checks...
     - Git workflow (7/7)
     - Beads sync (3/3)
     - CI checks (4/4)
     - Code quality (5/5)

  2. Pushing to remote...
     - Pushed 5 commits

  3. Creating PR...
     - PR #456 created

  4. Assigning reviewers...
     - @backend-team, coderabbitai

  5. Updating bead...
     - bd update BEADID --status in_review
     - bd update BEADID --pr https://github.com/org/repo/pull/456

  PR: https://github.com/org/repo/pull/456

  Next: Wait for reviews
```

---

## Error Recovery

### Pre-Flight Failed
```
Pre-flight checks failed

Issues:
  - Tests failing (3 tests)
  - Branch 2 commits behind develop

Fix:
  1. npm test (fix tests)
  2. git pull origin develop (update branch)
  3. /project:validar (re-check)
  4. /project:enviar (retry)
```

### PR Already Exists
```
PR already exists for this branch

PR #456: feat: add user login #abc123

Options:
  1. View PR: gh pr view 456
  2. Update PR: git push (force push)
  3. Cancel

Choose: [1/2/3]
```

---

**Version**: 2.0.0
