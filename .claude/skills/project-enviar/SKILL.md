# /project:enviar - Send for Review

Create Pull Request and update ClickUp status.

---

## Usage

```bash
/project:enviar
```

---

## What It Does

1. ✅ Runs `/project:validar` (pre-flight checks)
2. ✅ Pushes branch to remote
3. ✅ Creates PR with template
4. ✅ Auto-assigns reviewers based on changed files
5. ✅ Updates ClickUp status to `in review`
6. ✅ Sets GitHub PR custom field
7. ✅ Adds comment to ClickUp task

---

## PR Template

Auto-generates:
- Title: `type: description #TASKID`
- Summary from commits
- Testing checklist
- Links to ClickUp task

---

## Example

```bash
$ /project:enviar

🔍 Running pre-flight validations...
✅ All checks passed

📤 Pushing to remote...
✅ Pushed feature/abc123-user-login

🔗 Creating Pull Request...
✅ PR created: https://github.com/org/repo/pull/456

👥 Assigning reviewers...
✅ Reviewers assigned: @backend-team, coderabbitai

📝 Updating ClickUp...
✅ Status: doing → in review
✅ GitHub PR field updated

🎯 Next Steps:
   - Wait for reviews
   - Address feedback: /project:corrigir
   - Check status: gh pr view
```

---

**References**: `.claude/rules/pr-workflow.md`
**Version**: 1.0.0
