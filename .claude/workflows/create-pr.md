# Workflow: Create Pull Request

Comprehensive PR creation workflow with validations.

---

## Checklist

### Before Creating PR

- [ ] **Code Complete**
  - [ ] Feature fully implemented
  - [ ] Edge cases handled
  - [ ] Error handling added

- [ ] **Tests**
  - [ ] Unit tests written
  - [ ] Tests passing locally
  - [ ] Coverage adequate (>80%)

- [ ] **Code Quality**
  - [ ] Linting clean
  - [ ] No console.log in production
  - [ ] No commented code
  - [ ] Self-review completed

- [ ] **Documentation**
  - [ ] Code comments added
  - [ ] README updated (if needed)
  - [ ] API docs updated (if endpoints changed)

- [ ] **Git**
  - [ ] Commits follow convention
  - [ ] Commit messages clear
  - [ ] No WIP commits
  - [ ] Branch up-to-date with develop

- [ ] **Beads**
  - [ ] Bead in "in_progress" status
  - [ ] Bead has estimation set
  - [ ] Branch field matches current branch

---

## Creation Steps

### 1. Final Commit
```bash
git status
git add .
/project:commit "feat: final implementation #BEADID"
```

### 2. Pre-Flight Validation
```bash
/project:validar
# Must pass all checks
```

### 3. Create PR
```bash
/project:enviar
# Auto-creates with template
```

### 4. Verify PR
- Check PR description complete
- Verify reviewers assigned
- Confirm CI started
- Bead updated via `bd sync`

---

## PR Template

```markdown
## Summary
Brief description of changes (1-2 sentences)

## Changes
- Key change 1
- Key change 2
- Key change 3

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests passing
- [ ] Manual testing completed

## Bead
Bead: #BEADID - [Bead Title]

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] CI passing

## Screenshots
(if UI changes)
```

---

## After PR Created

### Monitor CI
```bash
gh pr checks --watch
```

### Wait for Reviews
- CodeRabbit: ~2 minutes
- Team members: ~2-4 hours

### Address Feedback
```bash
/project:corrigir
```

### Update Bead
```bash
bd update BEADID --status in_review
bd update BEADID --pr <PR_URL>
```

---

## Decision Points

### Should I create PR now?

**YES if:**
- Feature complete
- Tests passing
- Self-review done
- Ready for team review

**NO if:**
- Still implementing
- Tests failing
- Known bugs
- Not ready for feedback

### Draft PR vs Regular PR?

**Draft PR when:**
- Early feedback needed
- Architecture review required
- WIP but want CI to run

**Regular PR when:**
- Ready for merge
- Feature complete
- All checks passing

---

## Common Issues

### CI Failing
```
Problem: Tests fail on CI but pass locally

Solutions:
  1. Check Node version matches
  2. Clear node_modules, reinstall
  3. Check environment variables
  4. Run CI locally: act -j test
```

### Merge Conflicts
```
Problem: Conflicts with develop

Solutions:
  1. git pull origin develop
  2. Resolve conflicts in editor
  3. git add .
  4. git commit -m "chore: resolve conflicts #BEADID"
  5. git push
```

### Missing Reviewers
```
Problem: No reviewers auto-assigned

Solutions:
  1. Manually assign: gh pr edit --add-reviewer @user
  2. Add team: gh pr edit --add-reviewer @team
  3. Check CODEOWNERS file
```

---

## Best Practices

### PR Size
- **Ideal**: 200-400 lines changed
- **Maximum**: 800 lines
- **Too large?** Split into multiple PRs

### PR Description
- Clear summary
- Explain "why" not just "what"
- Include screenshots for UI
- Link related PRs/issues

### Commit History
- Squash WIP commits
- Ensure all follow convention
- Each commit should be atomic

---

**Commands**:
- `/project:validar` - Pre-flight check
- `/project:enviar` - Create PR
- `gh pr view` - View PR
- `gh pr checks` - Check CI status

**Version**: 2.0.0
