# /project:validar - Pre-Flight Validation Check

Comprehensive validation tool that checks if your code is ready for PR creation.

---

## Description

Runs all pre-flight checks before creating a Pull Request. Validates Git workflow, ClickUp sync, code quality, tests, and CI readiness. Think of it as a "flight control checklist" before takeoff.

---

## Usage

```bash
# Run all validations
/project:validar

# Run specific validation group
/project:validar git
/project:validar clickup
/project:validar ci
/project:validar quality

# Verbose output (show all checks)
/project:validar --verbose

# Auto-fix issues
/project:validar --fix
```

---

## What It Validates

### 1. Git Workflow ✅

- [ ] Not on protected branch (main/develop)
- [ ] Branch name follows convention
- [ ] Branch up-to-date with develop
- [ ] All commits follow Conventional Commits
- [ ] All commits have task ID
- [ ] No uncommitted changes (clean working tree)
- [ ] No merge conflicts with develop

### 2. ClickUp Sync ✅

- [ ] Task exists in ClickUp
- [ ] Task status is "doing" or "in review"
- [ ] GitHub Branch field populated
- [ ] Sprint field set
- [ ] Fibonacci estimation set
- [ ] Task assigned to someone

### 3. CI/CD Checks ✅

- [ ] Linting passes (`npm run lint`)
- [ ] Type checking passes (`npm run typecheck`)
- [ ] Tests pass (`npm test`)
- [ ] Build succeeds (`npm run build`)
- [ ] No TODO/FIXME in critical files (warning)

### 4. Code Quality ✅

- [ ] No `console.log` in production code
- [ ] No `debugger` statements
- [ ] No large files (>10MB)
- [ ] Test coverage adequate (>80%)
- [ ] No security vulnerabilities

### 5. PR Readiness ✅

- [ ] At least 1 commit on branch
- [ ] Branch name matches ClickUp task
- [ ] Changes are atomic (focused on one thing)
- [ ] Documentation updated if needed

---

## Output Format

### Success (All Pass)

```
╭─────────────────────────────────────────╮
│  ✅ Pre-Flight Validation: PASSED       │
╰─────────────────────────────────────────╯

Git Workflow       ✅ All checks passed (7/7)
ClickUp Sync       ✅ All checks passed (6/6)
CI/CD Checks       ✅ All checks passed (4/4)
Code Quality       ✅ All checks passed (5/5)
PR Readiness       ✅ All checks passed (4/4)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 Ready to create PR!

Next steps:
  /project:enviar  # Create Pull Request
```

### Partial (Warnings)

```
╭─────────────────────────────────────────╮
│  ⚠️  Pre-Flight Validation: WARNINGS     │
╰─────────────────────────────────────────╯

Git Workflow       ✅ All checks passed (7/7)
ClickUp Sync       ⚠️  Issues found (5/6)
  └─ Sprint field not set
CI/CD Checks       ✅ All checks passed (4/4)
Code Quality       ⚠️  Issues found (4/5)
  └─ 3 console.log statements in production code
PR Readiness       ✅ All checks passed (4/4)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️  Can proceed but address warnings

Recommendations:
  1. Set Sprint field in ClickUp
  2. Remove console.log from:
     - src/api/client.ts:45
     - src/utils/logger.ts:12
     - src/components/Debug.tsx:8

Auto-fix available:
  /project:validar --fix

Continue to PR? [y/N]
```

### Failure (Blockers)

```
╭─────────────────────────────────────────╮
│  ❌ Pre-Flight Validation: FAILED        │
╰─────────────────────────────────────────╯

Git Workflow       ❌ Errors found (5/7)
  ✗ Branch is 3 commits behind develop
  ✗ 2 commits don't follow Conventional Commits
ClickUp Sync       ✅ All checks passed (6/6)
CI/CD Checks       ❌ Errors found (2/4)
  ✗ Tests failing (3 tests)
  ✗ Build failed
Code Quality       ✅ All checks passed (5/5)
PR Readiness       ❌ Errors found (3/4)
  ✗ Uncommitted changes detected

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

❌ NOT ready for PR - fix issues first

Required actions:
  1. Update branch:
     git pull origin develop

  2. Fix commit messages:
     git rebase -i develop
     # Change 'pick' to 'reword' for bad commits

  3. Fix failing tests:
     npm test

  4. Commit or stash changes:
     git add . && /project:commit
```

---

## Implementation

### Validation Runner

```bash
#!/bin/bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Validation results
declare -a git_checks=()
declare -a clickup_checks=()
declare -a ci_checks=()
declare -a quality_checks=()
declare -a pr_checks=()

# Run all validations
run_validations() {
  echo "Running pre-flight validations..."
  echo ""

  validate_git_workflow
  validate_clickup_sync
  validate_ci_checks
  validate_code_quality
  validate_pr_readiness

  show_results
}

# Git Workflow Validations
validate_git_workflow() {
  echo "🔍 Validating Git workflow..."

  # Check protected branch
  branch=$(git branch --show-current)
  if [[ "$branch" != "main" && "$branch" != "develop" ]]; then
    git_checks+=("✅ Not on protected branch")
  else
    git_checks+=("❌ On protected branch: $branch")
  fi

  # Check branch naming
  if [[ $branch =~ ^(feature|bugfix|hotfix)/[a-zA-Z0-9]+-[a-z0-9-]+$ ]]; then
    git_checks+=("✅ Branch name follows convention")
  else
    git_checks+=("❌ Invalid branch name: $branch")
  fi

  # Check branch sync
  git fetch origin develop --quiet
  commits_behind=$(git rev-list HEAD..origin/develop --count)
  if [[ $commits_behind -eq 0 ]]; then
    git_checks+=("✅ Branch up-to-date with develop")
  else
    git_checks+=("⚠️  Branch is $commits_behind commits behind develop")
  fi

  # Check conventional commits
  bad_commits=$(git log develop..HEAD --oneline | \
    grep -vE '^[a-f0-9]+ (feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?:' | \
    wc -l)
  if [[ $bad_commits -eq 0 ]]; then
    git_checks+=("✅ All commits follow Conventional Commits")
  else
    git_checks+=("❌ $bad_commits commits don't follow convention")
  fi

  # Check task ID in commits
  commits_without_id=$(git log develop..HEAD --oneline | \
    grep -vE '#[a-zA-Z0-9]+$' | \
    wc -l)
  if [[ $commits_without_id -eq 0 ]]; then
    git_checks+=("✅ All commits have task ID")
  else
    git_checks+=("❌ $commits_without_id commits missing task ID")
  fi

  # Check working tree
  if git diff-index --quiet HEAD --; then
    git_checks+=("✅ No uncommitted changes")
  else
    git_checks+=("⚠️  Uncommitted changes detected")
  fi

  # Check merge conflicts
  if git merge-tree $(git merge-base HEAD origin/develop) HEAD origin/develop | grep -q '<<<<<<<'; then
    git_checks+=("❌ Merge conflicts with develop")
  else
    git_checks+=("✅ No merge conflicts")
  fi
}

# ClickUp Sync Validations
validate_clickup_sync() {
  echo "🔍 Validating ClickUp sync..."

  if [[ -z "$CLICKUP_API_KEY" ]]; then
    clickup_checks+=("⚠️  ClickUp API key not configured")
    return
  fi

  # Extract task ID from branch
  branch=$(git branch --show-current)
  if [[ $branch =~ feature/([a-zA-Z0-9]+)- ]]; then
    task_id="${BASH_REMATCH[1]}"
  else
    clickup_checks+=("❌ Cannot extract task ID from branch")
    return
  fi

  # Fetch task
  task=$(curl -s -H "Authorization: $CLICKUP_API_KEY" \
    "https://api.clickup.com/api/v2/task/${task_id}")

  if [[ $(echo "$task" | jq -r .err) == "null" ]]; then
    clickup_checks+=("✅ Task exists in ClickUp")
  else
    clickup_checks+=("❌ Task not found: $task_id")
    return
  fi

  # Check status
  status=$(echo "$task" | jq -r .status.status)
  if [[ "$status" == "doing" || "$status" == "in review" ]]; then
    clickup_checks+=("✅ Task status: $status")
  else
    clickup_checks+=("⚠️  Task status is '$status' (should be 'doing' or 'in review')")
  fi

  # Check custom fields
  github_branch=$(echo "$task" | jq -r '.custom_fields[] | select(.name=="GitHub Branch") | .value')
  if [[ -n "$github_branch" && "$github_branch" != "null" ]]; then
    clickup_checks+=("✅ GitHub Branch field set")
  else
    clickup_checks+=("⚠️  GitHub Branch field not set")
  fi

  sprint=$(echo "$task" | jq -r '.custom_fields[] | select(.name=="Sprint") | .value')
  if [[ -n "$sprint" && "$sprint" != "null" ]]; then
    clickup_checks+=("✅ Sprint field set: $sprint")
  else
    clickup_checks+=("⚠️  Sprint field not set")
  fi

  fibonacci=$(echo "$task" | jq -r '.custom_fields[] | select(.name=="Fibonacci") | .value')
  if [[ -n "$fibonacci" && "$fibonacci" != "null" ]]; then
    clickup_checks+=("✅ Fibonacci estimation set: $fibonacci")
  else
    clickup_checks+=("⚠️  Fibonacci estimation not set")
  fi

  # Check assignment
  assignees=$(echo "$task" | jq -r '.assignees | length')
  if [[ $assignees -gt 0 ]]; then
    clickup_checks+=("✅ Task assigned")
  else
    clickup_checks+=("⚠️  Task not assigned to anyone")
  fi
}

# CI Checks
validate_ci_checks() {
  echo "🔍 Validating CI/CD checks..."

  # Linting
  if npm run lint &>/dev/null; then
    ci_checks+=("✅ Linting passed")
  else
    ci_checks+=("❌ Linting failed")
  fi

  # Type checking (if TypeScript)
  if [[ -f tsconfig.json ]]; then
    if npm run typecheck &>/dev/null; then
      ci_checks+=("✅ Type checking passed")
    else
      ci_checks+=("❌ Type checking failed")
    fi
  else
    ci_checks+=("➖ Type checking N/A")
  fi

  # Tests
  if npm test &>/dev/null; then
    ci_checks+=("✅ Tests passed")
  else
    ci_checks+=("❌ Tests failed")
  fi

  # Build
  if npm run build &>/dev/null; then
    ci_checks+=("✅ Build succeeded")
  else
    ci_checks+=("❌ Build failed")
  fi
}

# Code Quality
validate_code_quality() {
  echo "🔍 Validating code quality..."

  # Check for console.log
  console_logs=$(git diff develop --name-only | \
    xargs grep -l 'console\.log' 2>/dev/null | \
    grep -v 'test\|spec' | \
    wc -l)
  if [[ $console_logs -eq 0 ]]; then
    quality_checks+=("✅ No console.log in production")
  else
    quality_checks+=("⚠️  $console_logs files with console.log")
  fi

  # Check for debugger
  debuggers=$(git diff develop --name-only | \
    xargs grep -l 'debugger' 2>/dev/null | \
    wc -l)
  if [[ $debuggers -eq 0 ]]; then
    quality_checks+=("✅ No debugger statements")
  else
    quality_checks+=("❌ $debuggers files with debugger")
  fi

  # Check large files
  large_files=$(git diff develop --name-only | \
    while read file; do
      if [[ -f "$file" ]]; then
        size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file")
        if [[ $size -gt 10485760 ]]; then
          echo "$file"
        fi
      fi
    done | wc -l)
  if [[ $large_files -eq 0 ]]; then
    quality_checks+=("✅ No large files (>10MB)")
  else
    quality_checks+=("⚠️  $large_files large files detected")
  fi

  # Test coverage (if available)
  if command -v jest &>/dev/null; then
    coverage=$(npm test -- --coverage --silent 2>/dev/null | grep 'All files' | awk '{print $4}' | tr -d '%')
    if [[ -n "$coverage" ]] && [[ $coverage -ge 80 ]]; then
      quality_checks+=("✅ Test coverage: ${coverage}%")
    elif [[ -n "$coverage" ]]; then
      quality_checks+=("⚠️  Test coverage: ${coverage}% (target: 80%)")
    else
      quality_checks+=("➖ Test coverage N/A")
    fi
  fi

  # Security vulnerabilities
  if command -v npm &>/dev/null; then
    vulns=$(npm audit --json 2>/dev/null | jq '.metadata.vulnerabilities.total')
    if [[ "$vulns" == "0" ]]; then
      quality_checks+=("✅ No security vulnerabilities")
    else
      quality_checks+=("⚠️  $vulns security vulnerabilities found")
    fi
  fi
}

# PR Readiness
validate_pr_readiness() {
  echo "🔍 Validating PR readiness..."

  # Check commits exist
  commits=$(git log develop..HEAD --oneline | wc -l)
  if [[ $commits -gt 0 ]]; then
    pr_checks+=("✅ Has $commits commit(s)")
  else
    pr_checks+=("❌ No commits on branch")
  fi

  # Check branch matches task
  branch=$(git branch --show-current)
  if [[ $branch =~ feature/([a-zA-Z0-9]+)- ]]; then
    pr_checks+=("✅ Branch name matches task pattern")
  else
    pr_checks+=("⚠️  Branch name doesn't match task pattern")
  fi

  # Check atomic changes
  files_changed=$(git diff develop --name-only | wc -l)
  if [[ $files_changed -le 20 ]]; then
    pr_checks+=("✅ Atomic changes ($files_changed files)")
  else
    pr_checks+=("⚠️  Large changeset ($files_changed files)")
  fi

  # Check documentation
  if git diff develop --name-only | grep -qE 'README|docs/'; then
    pr_checks+=("✅ Documentation updated")
  elif git diff develop --name-only | grep -qE 'src/|lib/'; then
    pr_checks+=("⚠️  Code changed but no docs updated")
  else
    pr_checks+=("➖ Documentation N/A")
  fi
}

# Show results
show_results() {
  echo ""
  echo "╭─────────────────────────────────────────╮"

  # Count results
  git_passed=$(printf '%s\n' "${git_checks[@]}" | grep -c '✅')
  git_total=${#git_checks[@]}

  clickup_passed=$(printf '%s\n' "${clickup_checks[@]}" | grep -c '✅')
  clickup_total=${#clickup_checks[@]}

  ci_passed=$(printf '%s\n' "${ci_checks[@]}" | grep -c '✅')
  ci_total=${#ci_checks[@]}

  quality_passed=$(printf '%s\n' "${quality_checks[@]}" | grep -c '✅')
  quality_total=${#quality_checks[@]}

  pr_passed=$(printf '%s\n' "${pr_checks[@]}" | grep -c '✅')
  pr_total=${#pr_checks[@]}

  # Determine overall status
  has_errors=$(printf '%s\n' "${git_checks[@]}" "${clickup_checks[@]}" "${ci_checks[@]}" "${quality_checks[@]}" "${pr_checks[@]}" | grep -c '❌')
  has_warnings=$(printf '%s\n' "${git_checks[@]}" "${clickup_checks[@]}" "${ci_checks[@]}" "${quality_checks[@]}" "${pr_checks[@]}" | grep -c '⚠️')

  if [[ $has_errors -gt 0 ]]; then
    echo "│  ❌ Pre-Flight Validation: FAILED        │"
  elif [[ $has_warnings -gt 0 ]]; then
    echo "│  ⚠️  Pre-Flight Validation: WARNINGS     │"
  else
    echo "│  ✅ Pre-Flight Validation: PASSED       │"
  fi

  echo "╰─────────────────────────────────────────╯"
  echo ""

  # Show summary
  echo "Git Workflow       $(status_icon $git_passed $git_total) ($git_passed/$git_total)"
  echo "ClickUp Sync       $(status_icon $clickup_passed $clickup_total) ($clickup_passed/$clickup_total)"
  echo "CI/CD Checks       $(status_icon $ci_passed $ci_total) ($ci_passed/$ci_total)"
  echo "Code Quality       $(status_icon $quality_passed $quality_total) ($quality_passed/$quality_total)"
  echo "PR Readiness       $(status_icon $pr_passed $pr_total) ($pr_passed/$pr_total)"

  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""

  # Show detailed results if verbose
  if [[ "$1" == "--verbose" ]]; then
    show_details
  fi

  # Final recommendation
  if [[ $has_errors -gt 0 ]]; then
    echo "❌ NOT ready for PR - fix issues first"
  elif [[ $has_warnings -gt 0 ]]; then
    echo "⚠️  Can proceed but address warnings"
    echo ""
    echo "Continue to PR? [y/N]"
  else
    echo "🚀 Ready to create PR!"
    echo ""
    echo "Next steps:"
    echo "  /project:enviar  # Create Pull Request"
  fi
}

status_icon() {
  if [[ $1 -eq $2 ]]; then
    echo "✅"
  else
    echo "❌"
  fi
}

run_validations "$@"
```

---

## Usage Examples

### All Pass
```bash
$ /project:validar

Running pre-flight validations...

🔍 Validating Git workflow...
🔍 Validating ClickUp sync...
🔍 Validating CI/CD checks...
🔍 Validating code quality...
🔍 Validating PR readiness...

╭─────────────────────────────────────────╮
│  ✅ Pre-Flight Validation: PASSED       │
╰─────────────────────────────────────────╯

Git Workflow       ✅ (7/7)
ClickUp Sync       ✅ (6/6)
CI/CD Checks       ✅ (4/4)
Code Quality       ✅ (5/5)
PR Readiness       ✅ (4/4)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 Ready to create PR!

Next steps:
  /project:enviar  # Create Pull Request
```

---

## Integration

Use before PR creation:

```bash
# Workflow
/project:status      # Check current state
/project:testar      # Run tests
/project:validar     # Pre-flight check ← THIS COMMAND
/project:enviar      # Create PR
```

---

## Auto-Fix Mode

```bash
$ /project:validar --fix

⚠️  Sprint field not set
🔧 Setting to: Sprint 2

⚠️  console.log found in src/api/client.ts
🔧 Removing...

✅ All issues auto-fixed!
```

---

**Maintained By**: Project Framework
**Version**: 1.0.0
**Last Updated**: 2026-02-08
