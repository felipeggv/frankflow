# /project:checklist - Next Action Advisor

Shows what you should do next in your development workflow.

---

## Description

Context-aware checklist that analyzes your current Git/ClickUp state and recommends the next logical action. Acts as your workflow guide.

---

## Usage

```bash
/project:checklist
```

---

## Output Examples

### Starting Fresh
```
📋 Workflow Checklist

Current Status: No active task

Next Action: Start a task
  /project:iniciar TASKID

Available tasks in Sprint 2:
  1. #abc123 - Implement user login (5 pts)
  2. #def456 - Add CSV export (3 pts)
  3. #ghi789 - Fix validation bug (2 pts)
```

### Working on Task
```
📋 Workflow Checklist

Current Task: #abc123 - Implement user login
Branch: feature/abc123-user-login
Status: doing

Progress:
  ✅ Branch created
  ✅ 3 commits made
  ⏳ No PR yet

Next Action: Continue coding or create PR
  - Keep working: /project:commit
  - Ready for review: /project:enviar
```

### PR Open
```
📋 Workflow Checklist

Current Task: #abc123 - Implement user login
PR: #456 (in review)
Status: in review

PR Checks:
  ✅ CI passed
  ✅ CodeRabbit approved
  ⏳ Awaiting 1 approval

Next Action: Wait for review or address feedback
  - Check PR: gh pr view
  - Address feedback: /project:corrigir
```

### Ready to Merge
```
📋 Workflow Checklist

Current Task: #abc123 - Implement user login
PR: #456 (approved ✅)
Status: in review

All checks passed! ✅
  ✅ 1 approval
  ✅ CI passed
  ✅ CodeRabbit approved

Next Action: Merge PR
  gh pr merge --squash --delete-branch

After merge:
  /project:status  # Pick next task
```

---

**Maintained By**: Project Framework
**Version**: 1.0.0
