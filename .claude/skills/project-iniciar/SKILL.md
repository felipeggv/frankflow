# /project:iniciar - Start Task

Start working on a ClickUp task with proper Git branch and status updates.

---

## Usage

```bash
/project:iniciar TASKID
```

---

## What It Does

1. ✅ Verifies task exists in ClickUp
2. ✅ Checks task is in `backlog` or `ready` status
3. ✅ Ensures you're on `develop` branch
4. ✅ Pulls latest `develop`
5. ✅ Creates feature branch: `feature/TASKID-description`
6. ✅ Updates ClickUp status to `doing`
7. ✅ Sets GitHub Branch custom field
8. ✅ Shows task checklist

---

## Example

```bash
$ /project:iniciar abc123

🔍 Fetching task from ClickUp...
✅ Task found: "Implement user login"

📊 Task Details:
   ID: abc123
   Status: ready
   Sprint: Sprint 2
   Estimation: 5 points

🌳 Creating branch...
✅ Branch created: feature/abc123-implement-user-login

📝 ClickUp Updated:
   Status: ready → doing
   GitHub Branch: feature/abc123-implement-user-login

🎯 Next Steps:
   1. Start coding
   2. Commit often: /project:commit
   3. When done: /project:enviar
```

---

**References**: `.claude/rules/git-workflow.md`, `.claude/rules/clickup-workflow.md`
**Version**: 1.0.0
