# /project:status - Status Dashboard

Comprehensive dashboard showing Git, ClickUp, PR, and Sprint status.

---

## Usage

```bash
/project:status
```

---

## Example Output

```
╭─────────────────────────────────────────────╮
│  📊 Project Status Dashboard                │
╰─────────────────────────────────────────────╯

🎯 Current Task
   #abc123: Implement user login
   Status: in review
   Sprint: Sprint 2 (5 points)
   Assigned to: @developer

📂 Git Context
   Branch: feature/abc123-user-login
   Commits: 5 ahead of develop, 0 behind
   Changes: 12 files (+456/-123 lines)
   Uncommitted: None (clean ✓)

🔗 GitHub PR
   PR: #456 (in review)
   Created: 2 hours ago
   Updated: 30 minutes ago

   Checks:
   ✅ Lint
   ✅ Tests (98% coverage)
   ✅ Build
   ✅ CodeRabbit approved

   Reviews:
   ✅ @reviewer1 approved
   ⏳ @reviewer2 pending

   Status: Ready to merge ✓

📈 Sprint 2 Progress
   Duration: Feb 1-14 (Day 8/14)
   Completed: 12/20 points (60%)
   Remaining: 4 tasks
   Velocity: 1.5 pts/day
   Projected: On track ✓

📋 Team Activity (today)
   - 3 PRs merged
   - 2 PRs in review
   - 5 tasks in progress

⚡ Next Action
   → Merge PR (all checks passed)
   → gh pr merge --squash --delete-branch
```

---

**References**: `.claude/rules/*-workflow.md`
**Version**: 1.0.0
