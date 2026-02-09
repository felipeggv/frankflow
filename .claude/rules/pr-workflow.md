# Pull Request Workflow Rules - ENFORCEMENT ENABLED

**Status**: ACTIVE - Claude Code will enforce PR best practices

## Purpose
Ensure all Pull Requests meet quality standards, pass automated checks, and maintain professional code review practices.

---

## 🚫 BLOCKING: Pre-PR Checklist

Before creating ANY Pull Request, ALL must pass:

### 1. Base Branch Validation
**Rule**: PRs MUST target `develop`, NEVER `main`

**Validation**:
```bash
validate_base_branch() {
  local base=${1:-develop}
  if [[ "$base" == "main" ]]; then
    BLOCK: "PRs cannot target 'main' directly"
  fi
  return 0
}
```

**Error Message**:
```
❌ BLOCKED: Pull Request targets 'main' branch

🚫 Direct PRs to 'main' are forbidden

✅ Correct workflow:
   feature branch → develop → main

🔧 Use correct base:
   gh pr create --base develop
```

**Exception**: Only release PRs (`release/v*`) can target `main`, and only by PM/Release Manager.

---

### 2. CI Status Check
**Rule**: All CI checks must pass before PR can be created

**Validation**:
```bash
validate_ci_locally() {
  echo "Running pre-flight CI checks..."

  # 1. Linting
  if ! npm run lint; then
    BLOCK: "Linting failed - fix errors first"
  fi

  # 2. Type checking (if TypeScript)
  if [[ -f tsconfig.json ]]; then
    if ! npm run typecheck; then
      BLOCK: "Type errors detected"
    fi
  fi

  # 3. Tests
  if ! npm test; then
    BLOCK: "Tests failing"
  fi

  # 4. Build
  if ! npm run build; then
    BLOCK: "Build failed"
  fi

  return 0
}
```

**Error Message**:
```
❌ BLOCKED: CI checks failing locally

Failed checks:
  ${failed_check_1}
  ${failed_check_2}

These will fail on GitHub Actions anyway.

🔧 Fix locally first:
   npm run lint:fix    # Auto-fix linting
   npm test -- --watch # Fix failing tests
   npm run build       # Fix build errors

Run all checks:
   /project:testar
```

---

### 3. Branch Up-to-Date
**Rule**: Feature branch should be up-to-date with develop

**Validation**:
```bash
validate_branch_sync() {
  git fetch origin develop
  commits_behind=$(git rev-list HEAD..origin/develop --count)

  if [[ $commits_behind -gt 0 ]]; then
    WARN: "Branch is $commits_behind commits behind develop"
    echo "Merge conflicts may occur. Update branch?"
    read -p "[Y/n] " answer
    if [[ "$answer" != "n" ]]; then
      git pull origin develop
    fi
  fi
}
```

**Warning Message**:
```
⚠️  WARNING: Your branch is ${commits_behind} commits behind develop

This may cause:
  - Merge conflicts in PR
  - Outdated dependencies
  - Failed integration tests

🔧 Recommended action:
   git pull origin develop
   npm install  # Update dependencies
   npm test     # Verify everything still works

Continue without updating? [y/N]
```

---

### 4. Required Files Changed Check
**Rule**: Warn if PR touches critical files without tests

**Validation**:
```bash
validate_test_coverage() {
  changed_files=$(git diff develop --name-only)

  # Check if core files changed
  if echo "$changed_files" | grep -qE "(src/|lib/|app/).*\.(ts|js|tsx|jsx)$"; then
    # Check if corresponding tests changed
    if ! echo "$changed_files" | grep -qE "(test/|__tests__|spec\.)"; then
      WARN: "Core files changed but no tests updated"
    fi
  fi
}
```

**Warning Message**:
```
⚠️  WARNING: Core code changed without test updates

Changed files:
  src/auth/login.ts
  src/utils/validation.ts

No test files modified.

🔧 Consider adding tests:
   src/auth/__tests__/login.test.ts
   src/utils/__tests__/validation.test.ts

Continue without tests? [y/N]
```

---

## 📝 PR Title and Description Standards

### Title Format (BLOCKING)

**Required Format**:
```
<type>: <description> #TASKID
```

**Valid Types**:
- `feat` - New feature
- `fix` - Bug fix
- `refactor` - Code refactoring
- `perf` - Performance improvement
- `docs` - Documentation only
- `chore` - Maintenance tasks
- `test` - Test additions/fixes
- `ci` - CI/CD changes
- `build` - Build system changes
- `revert` - Revert previous changes

**Examples**:
```
✅ feat: add user authentication #abc123
✅ fix: resolve email validation bug #def456
✅ refactor: simplify API client logic #ghi789
❌ Added login feature (missing type and task ID)
❌ feat add login (missing colon)
❌ feat: add login (missing task ID)
```

**Validation**:
```bash
validate_pr_title() {
  local title=$1
  local pattern='^(feat|fix|refactor|perf|docs|chore|test|ci|build|revert):\s.+\s#[a-zA-Z0-9]+$'

  if [[ ! "$title" =~ $pattern ]]; then
    BLOCK: "PR title doesn't match required format"
  fi
}
```

---

### Description Template (REQUIRED)

**Auto-generated template**:
```markdown
## Summary
<!-- Brief description of what this PR does -->

## Changes
<!-- List key changes -->
-
-
-

## Testing
<!-- How was this tested? -->
- [ ] Unit tests added/updated
- [ ] Integration tests passing
- [ ] Manual testing performed

## ClickUp Task
<!-- Auto-filled -->
Task: #TASKID - [Task Title](https://app.clickup.com/t/TASKID)

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated (if needed)
- [ ] No breaking changes (or documented)
- [ ] CI checks passing

## Screenshots (if UI changes)
<!-- Add screenshots or GIFs -->

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

**Validation**:
```bash
validate_pr_description() {
  local body=$1

  # Check required sections exist
  required_sections=("## Summary" "## Changes" "## Testing" "## Checklist")

  for section in "${required_sections[@]}"; do
    if ! echo "$body" | grep -q "$section"; then
      WARN: "PR description missing section: $section"
    fi
  done
}
```

---

## 🔍 Code Review Requirements

### Auto-Requested Reviewers

**Rules**:
1. **Always request**: CodeRabbit (automated review)
2. **Backend changes** (`src/api/`, `src/server/`): Request backend team
3. **Frontend changes** (`src/components/`, `src/pages/`): Request frontend team
4. **Infrastructure** (`docker/`, `.github/`, `terraform/`): Request DevOps
5. **Database** (`migrations/`, `schema/`): Request backend + DBA

**Validation**:
```bash
auto_assign_reviewers() {
  changed_files=$(git diff develop --name-only)
  reviewers=()

  # Always add CodeRabbit
  reviewers+=("coderabbitai")

  # Detect areas
  if echo "$changed_files" | grep -qE "^src/(api|server)/"; then
    reviewers+=("@backend-team")
  fi

  if echo "$changed_files" | grep -qE "^src/(components|pages|styles)/"; then
    reviewers+=("@frontend-team")
  fi

  if echo "$changed_files" | grep -qE "^(docker|\.github|terraform|k8s)/"; then
    reviewers+=("@devops-team")
  fi

  if echo "$changed_files" | grep -qE "^(migrations|prisma)/"; then
    reviewers+=("@backend-team" "@dba")
  fi

  # Request reviews
  gh pr edit --add-reviewer "${reviewers[@]}"
}
```

---

### Review Checklist (for Reviewers)

Reviewers must verify:

- [ ] **Code Quality**
  - [ ] Follows project conventions and style guide
  - [ ] No code smells or anti-patterns
  - [ ] Proper error handling
  - [ ] No hardcoded values (use config/env)

- [ ] **Security**
  - [ ] No sensitive data exposed
  - [ ] Input validation present
  - [ ] No SQL injection vulnerabilities
  - [ ] No XSS vulnerabilities
  - [ ] Authentication/authorization proper

- [ ] **Performance**
  - [ ] No N+1 queries
  - [ ] Efficient algorithms
  - [ ] Proper caching where needed
  - [ ] No memory leaks

- [ ] **Testing**
  - [ ] Tests cover new functionality
  - [ ] Edge cases tested
  - [ ] Tests are meaningful (not just for coverage)

- [ ] **Documentation**
  - [ ] Complex logic has comments
  - [ ] README updated if needed
  - [ ] API docs updated if endpoints changed

---

## ✅ Merge Requirements (BLOCKING)

Before merge is allowed:

### 1. Approval Requirements
**Rule**: Minimum 1 approval from team member

**Validation**:
```bash
validate_approvals() {
  approvals=$(gh pr view --json reviews -q '[.reviews[] | select(.state == "APPROVED")] | length')

  if [[ $approvals -lt 1 ]]; then
    BLOCK: "PR requires at least 1 approval"
  fi
}
```

**Exception**: Hotfixes can be merged with 0 approvals if:
- Tagged with `hotfix` label
- Approved by Tech Lead or CTO
- Fixes production-critical issue

---

### 2. CI Checks Status
**Rule**: All required CI checks must pass

**Required Checks**:
- ✅ Lint
- ✅ Type Check
- ✅ Tests
- ✅ Build
- ✅ CodeRabbit Review

**Validation**:
```bash
validate_ci_checks() {
  checks=$(gh pr checks --required)

  if echo "$checks" | grep -qE "fail|pending"; then
    BLOCK: "CI checks not passing"
  fi
}
```

**Error Message**:
```
❌ BLOCKED: CI checks failing or pending

Status:
  ✓ Lint
  ✓ Tests
  ✗ Build - Failed
  ⏳ CodeRabbit - Pending

🔧 Fix failing checks before merge:
   - Check GitHub Actions logs
   - Fix build errors
   - Wait for CodeRabbit review
```

---

### 3. No Merge Conflicts
**Rule**: PR must have no conflicts with base branch

**Validation**:
```bash
validate_no_conflicts() {
  mergeable=$(gh pr view --json mergeable -q .mergeable)

  if [[ "$mergeable" == "CONFLICTING" ]]; then
    BLOCK: "PR has merge conflicts"
  fi
}
```

**Error Message**:
```
❌ BLOCKED: Merge conflicts detected

Files with conflicts:
  ${conflicted_file_1}
  ${conflicted_file_2}

🔧 Resolve conflicts:
   git pull origin develop
   # Fix conflicts in editor
   git add .
   git commit -m "chore: resolve merge conflicts #TASKID"
   git push
```

---

### 4. No Changes Requested
**Rule**: All "changes requested" reviews must be resolved

**Validation**:
```bash
validate_no_changes_requested() {
  changes_requested=$(gh pr view --json reviews \
    -q '[.reviews[] | select(.state == "CHANGES_REQUESTED")] | length')

  if [[ $changes_requested -gt 0 ]]; then
    BLOCK: "PR has unresolved change requests"
  fi
}
```

**Error Message**:
```
❌ BLOCKED: Changes requested by reviewers

Reviewers requesting changes:
  - @reviewer1: "Add input validation"
  - @reviewer2: "Fix error handling"

🔧 Address feedback:
   /project:corrigir  # Auto-reads and applies feedback
```

---

## 🎯 Post-Merge Actions

### Automatic (via GitHub Actions)
After PR is merged:

1. ✅ **Delete feature branch** (GitHub setting)
2. ✅ **Update ClickUp** status to `done`
3. ✅ **Close linked issues** (if `Closes #123` in description)
4. ✅ **Notify in Slack** (if configured)
5. ✅ **Tag release** (if release PR)

### Manual
Developer should:

1. **Delete local branch**:
   ```bash
   git checkout develop
   git pull origin develop
   git branch -d feature/TASKID-description
   ```

2. **Verify ClickUp updated**:
   ```bash
   /project:clickup-sync
   # Should show task as "done"
   ```

3. **Start next task**:
   ```bash
   /project:status  # See next task in sprint
   /project:iniciar NEXT_TASK_ID
   ```

---

## 🚨 Emergency Procedures

### Hotfix PRs (Production Issues)

**Special Rules**:
- Can target `main` directly (exception to base branch rule)
- Require `hotfix` label
- Need Tech Lead approval
- Can merge with 0 peer reviews (but Tech Lead approval required)
- Must be backported to `develop` after merge

**Create hotfix**:
```bash
git checkout main
git pull origin main
git checkout -b hotfix/TASKID-description
# Fix issue
git push origin hotfix/TASKID-description
gh pr create --base main --label hotfix \
  --title "hotfix: description #TASKID" \
  --reviewer @tech-lead
```

**After hotfix merged to main**:
```bash
# Backport to develop
git checkout develop
git pull origin develop
git cherry-pick <hotfix-commit-sha>
git push origin develop
```

---

### Reverting a PR

If a merged PR causes issues:

```bash
# Find the merge commit
merge_commit=$(gh pr view PRNUMBER --json mergeCommit -q .mergeCommit.oid)

# Create revert PR
git checkout develop
git pull origin develop
git revert $merge_commit
git push origin revert/TASKID-revert-description

gh pr create --base develop \
  --title "revert: description #TASKID" \
  --body "Reverts #PRNUMBER due to ${reason}"
```

---

## 📊 PR Metrics Dashboard

Track PR health with `/project:pr-stats`:

```
╭─────────────────────────────────────────╮
│  📊 PR Metrics Dashboard                │
╰─────────────────────────────────────────╯

Current PR: #456
  Title: feat: add user login #abc123
  Created: 2 hours ago
  Updated: 30 minutes ago

✅ Checks (4/4 passing)
  ✓ Lint
  ✓ Tests (98% coverage)
  ✓ Build
  ✓ CodeRabbit (approved)

👥 Reviews (1/1 required)
  ✓ @reviewer1 approved
  ⏳ @reviewer2 pending

📝 Changes
  Files: 12 (+456 -123 lines)
  Commits: 3
  Conversations: 2 resolved, 0 open

⏱️  Time to Merge
  Estimated: Ready now
  Avg team time: 4 hours

🎯 Next Action
  → Merge PR (all requirements met)
```

---

## 🛠️ Helper Commands

### Pre-PR Validation
```bash
/project:validar  # Runs all pre-PR checks
```

### Create PR with Template
```bash
/project:enviar  # Auto-fills template, assigns reviewers
```

### Address PR Feedback
```bash
/project:corrigir  # Reads comments, suggests fixes
```

### Check PR Status
```bash
/project:pr-status  # Shows dashboard
```

---

**Last Updated**: 2026-02-08
**Maintained By**: Project Framework
**Version**: 1.0.0
