# Workflow: Emergency Rollback

Recovery procedures for mistakes and emergencies.

---

## Scenarios

### 1. Committed to Wrong Branch

**Scenario**: Accidentally committed to `main` or `develop`

**IF NOT PUSHED YET**:
```bash
# Save your work
git log -1 --format=%B > /tmp/commit-msg.txt
git diff HEAD^ HEAD > /tmp/changes.patch

# Reset branch
git reset --hard HEAD^

# Create proper branch
git checkout -b feature/TASKID-description

# Apply changes
git apply /tmp/changes.patch
git add .
git commit -F /tmp/commit-msg.txt
```

**IF ALREADY PUSHED** (Contact Admin):
- Protected branches should block this
- If somehow pushed, admin must revert

---

### 2. Wrong Commit Message

**IF NOT PUSHED**:
```bash
# Amend last commit
git commit --amend -m "correct: message #TASKID"
```

**IF ALREADY PUSHED**:
```bash
# Amend and force push (use with caution!)
git commit --amend -m "correct: message #TASKID"
git push --force-with-lease origin feature/TASKID-description
```

⚠️ **Only force push to feature branches, never main/develop!**

---

### 3. Committed Sensitive Data

**IMMEDIATE ACTION**:
```bash
# 1. Remove file
git rm --cached .env
git commit -m "chore: remove sensitive file #TASKID"

# 2. If already pushed - CRITICAL
git push

# 3. Rotate ALL secrets immediately
# - Change API keys
# - Rotate passwords
# - Update credentials

# 4. Contact security team

# 5. Rewrite history (if caught quickly)
git filter-branch --tree-filter 'rm -f .env' HEAD
git push --force origin feature/TASKID-description
```

⚠️ **Assume secrets are compromised, rotate them!**

---

### 4. Need to Undo Last Commit

**Completely remove**:
```bash
git reset --hard HEAD^  # Lose changes
```

**Keep changes, uncommit**:
```bash
git reset --soft HEAD^  # Keep staged
```

**Keep changes, unstage**:
```bash
git reset HEAD^  # Keep in working tree
```

---

### 5. Merge Conflict Disaster

**Start over**:
```bash
# Abort merge/rebase
git merge --abort
# or
git rebase --abort

# Recover original state
git checkout feature/TASKID-description
git reset --hard origin/feature/TASKID-description
```

---

### 6. Deleted Branch Accidentally

**Recover**:
```bash
# Find commit SHA
git reflog | grep "branch-name"

# Recreate branch
git checkout -b feature/TASKID-description <commit-sha>
```

---

### 7. Force-Pushed by Mistake

**IF Others Were Using Branch**:
```bash
# Contact team members immediately
# They need to:
git fetch origin
git reset --hard origin/feature/TASKID-description
```

---

### 8. PR Merged But Breaks Production

**Revert PR**:
```bash
# Find merge commit
git log --oneline develop

# Revert the merge
git revert -m 1 <merge-commit-sha>

# Create revert PR
git checkout -b revert/TASKID-revert-issue
git push origin revert/TASKID-revert-issue
gh pr create --base develop \
  --title "revert: PR #456 - breaks production #TASKID" \
  --body "Reverts #456 due to production issue: [description]"
```

**For Hotfix** (if in main):
```bash
git checkout main
git pull origin main
git revert -m 1 <merge-commit-sha>
git checkout -b hotfix/TASKID-revert
git push origin hotfix/TASKID-revert
gh pr create --base main --label hotfix
```

---

### 9. Lost Work (Not Committed)

**Try to recover**:
```bash
# Check reflog
git reflog

# Check stash
git stash list

# Check file history in editor
# VS Code: Timeline view
# Or check IDE's local history
```

---

### 10. Accidentally Deleted Files

**IF Committed Before**:
```bash
# Restore specific file
git checkout HEAD -- path/to/file

# Restore all deleted files
git checkout HEAD -- .
```

**IF Never Committed**:
- Check editor local history
- Check file system trash
- Check backups

---

## Prevention Checklist

✅ **Before Risky Operations**:
- [ ] Check current branch: `git branch --show-current`
- [ ] Verify no uncommitted work: `git status`
- [ ] Create backup: `git branch backup-$(date +%s)`
- [ ] Ensure latest: `git pull`

✅ **Git Aliases for Safety**:
```bash
# Add to ~/.gitconfig
[alias]
  # Safe force push
  force = push --force-with-lease

  # Undo last commit (keep changes)
  undo = reset --soft HEAD^

  # Show what would be pushed
  dry = push --dry-run
```

---

## Emergency Contacts

**IF Production is Down**:
1. Revert immediately (don't debug)
2. Notify team in Slack
3. Create incident report
4. Debug in separate branch
5. Create proper fix PR

**IF Secrets Exposed**:
1. Rotate all secrets immediately
2. Notify security team
3. Check access logs
4. File incident report

---

## Git Safety Rules

1. ✅ **Never** force push to main/develop
2. ✅ **Always** check branch before commit
3. ✅ **Never** commit secrets
4. ✅ **Always** pull before push
5. ✅ **Use** `--force-with-lease` instead of `--force`
6. ✅ **Verify** branch name in prompts
7. ✅ **Create** backups before risky operations

---

## Recovery Commands Cheat Sheet

```bash
# Undo last commit (keep changes)
git reset --soft HEAD^

# Undo last commit (lose changes)
git reset --hard HEAD^

# Recover deleted branch
git checkout -b branch-name <commit-sha>

# Abort merge
git merge --abort

# Abort rebase
git rebase --abort

# Restore deleted file
git checkout HEAD -- file

# Revert commit
git revert <commit-sha>

# See all recent actions
git reflog

# Create backup
git branch backup-$(date +%s)
```

---

**Remember**: Git almost never loses data. If you made a mistake, there's usually a way to recover.

**When in doubt**: STOP, don't make it worse, ask for help!

---

**Version**: 1.0.0
