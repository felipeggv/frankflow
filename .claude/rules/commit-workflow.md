# Commit Workflow Rules - ENFORCEMENT ENABLED

**Status**: ACTIVE - Claude Code will enforce commit standards

## Purpose
Ensure every commit is meaningful, traceable, and follows professional standards for code history and automated changelog generation.

---

## 📏 Conventional Commits Standard

### Required Format (BLOCKING)

**Pattern**:
```
<type>(<scope>): <description> #TASKID

[optional body]

[optional footer]
```

**Regex Validation**:
```regex
^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?:\s.{1,72}\s#[a-zA-Z0-9]+$
```

---

### Commit Types

| Type | When to Use | Semantic Version | Changelog Section |
|------|-------------|------------------|-------------------|
| `feat` | New feature for users | MINOR (0.x.0) | Features |
| `fix` | Bug fix | PATCH (0.0.x) | Bug Fixes |
| `docs` | Documentation only | - | Documentation |
| `style` | Code style (formatting, etc.) | - | - |
| `refactor` | Code change (not feat or fix) | - | - |
| `perf` | Performance improvement | PATCH | Performance |
| `test` | Adding/updating tests | - | - |
| `build` | Build system changes | - | - |
| `ci` | CI/CD changes | - | - |
| `chore` | Maintenance tasks | - | Chores |
| `revert` | Revert previous commit | - | Reverts |

**Breaking Changes**: Add `!` after type/scope or `BREAKING CHANGE:` in footer → MAJOR version (x.0.0)

---

### Examples

#### ✅ Valid Commits

```bash
# Feature
feat: add user authentication #abc123

# Feature with scope
feat(auth): add JWT token validation #abc123

# Bug fix
fix: resolve email validation error #def456

# Bug fix with body
fix(api): handle null response from external API #ghi789

The API was returning null in some edge cases, causing
the application to crash. Added null checks and fallback.

# Breaking change
feat!: change API response format #jkl012

BREAKING CHANGE: API now returns data in { data, meta } format
instead of flat object. Update all API clients.

# Chore
chore: update dependencies #mno345

# Refactor
refactor(auth): simplify token validation logic #pqr678
```

#### ❌ Invalid Commits

```bash
# Missing type
Added login feature #abc123

# Missing task ID
feat: add login

# No colon
feat add login #abc123

# Wrong type
feature: add login #abc123

# Description too long (>72 chars)
feat: add a very long description that exceeds the maximum allowed character limit #abc123

# Lowercase type but uppercase description start (inconsistent)
feat: Add login #abc123  # Should be: feat: add login #abc123
```

---

## 🔍 Pre-Commit Validations

### 1. Commit Message Format (BLOCKING)

**Validation**:
```bash
validate_commit_message() {
  local message=$1

  # Check format
  if ! echo "$message" | grep -qE '^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?:\s.{1,72}\s#[a-zA-Z0-9]+$'; then
    BLOCK: "Commit message doesn't follow Conventional Commits"
  fi

  # Check description length
  description=$(echo "$message" | sed -E 's/^[^:]+:\s(.+)\s#.+$/\1/')
  if [[ ${#description} -gt 72 ]]; then
    BLOCK: "Commit description too long (max 72 chars)"
  fi

  # Check description starts lowercase
  first_char=$(echo "$description" | cut -c1)
  if [[ "$first_char" =~ [A-Z] ]]; then
    WARN: "Description should start with lowercase"
  fi
}
```

**Auto-Fix Suggestions**:
```bash
# Input: "Added login feature"
# Output: "feat: add login feature #abc123"

# Input: "Fix bug in validation"
# Output: "fix: bug in validation #abc123"

# Input: "feat add login #abc123"
# Output: "feat: add login #abc123"
```

---

### 2. Task ID Presence (BLOCKING)

**Rule**: Every commit MUST reference a ClickUp task

**Validation**:
```bash
validate_task_id() {
  local message=$1

  if ! echo "$message" | grep -qE '#[a-zA-Z0-9]+$'; then
    # Try to get from branch name
    branch=$(git branch --show-current)
    if [[ $branch =~ feature/([a-zA-Z0-9]+)- ]]; then
      task_id="${BASH_REMATCH[1]}"
      AUTO_FIX: "Add #$task_id to commit message"
    else
      BLOCK: "No task ID in commit message or branch name"
    fi
  fi
}
```

**Error Message**:
```
❌ BLOCKED: Commit message missing task ID

Current: "${message}"

Every commit must reference a ClickUp task.

🔧 Auto-detected from branch: #${task_id}

Use: "${message} #${task_id}"
```

---

### 3. Sensitive Data Check (BLOCKING)

**Rule**: Never commit secrets, credentials, or sensitive data

**Checks**:
1. Staged file names (`.env`, `*.key`, etc.)
2. File contents (API keys, passwords, tokens)
3. Large files (>10MB)

**Validation**:
```bash
validate_no_secrets() {
  # 1. Check file names
  staged_files=$(git diff --cached --name-only)
  for file in $staged_files; do
    if [[ $file =~ \.(env|key|pem|crt)$ ]] && [[ ! $file =~ \.(example|template)$ ]]; then
      BLOCK: "Sensitive file: $file"
    fi
  done

  # 2. Check file contents
  secrets_patterns=(
    'API_KEY\s*=\s*["\047][^"\047]+["\047]'
    'PASSWORD\s*=\s*["\047][^"\047]+["\047]'
    'SECRET\s*=\s*["\047][^"\047]+["\047]'
    'PRIVATE_KEY'
    'BEGIN RSA PRIVATE KEY'
    'Bearer [A-Za-z0-9-._~+/]+'
    'ghp_[A-Za-z0-9]{36}'  # GitHub Personal Access Token
    'pk_[a-z0-9]{32}'      # ClickUp API Key
  )

  for pattern in "${secrets_patterns[@]}"; do
    if git diff --cached | grep -qE "$pattern"; then
      BLOCK: "Potential secret detected in changes"
    fi
  done

  # 3. Check file sizes
  while IFS= read -r file; do
    size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file")
    if [[ $size -gt 10485760 ]]; then  # 10MB
      WARN: "Large file: $file ($(numfmt --to=iec $size))"
    fi
  done < <(git diff --cached --name-only)
}
```

**Error Message**:
```
❌ BLOCKED: Sensitive data detected

Type: API Key pattern in src/config.ts
Line: API_KEY = "pk_1234567890abcdef"

🚫 NEVER commit:
  - API keys
  - Passwords
  - Private keys
  - Credentials
  - Tokens

🔧 Use environment variables instead:
  1. Add to .env (already in .gitignore)
  2. Use process.env.API_KEY in code
  3. Add .env.example with dummy values
```

---

### 4. Code Quality Check (WARNING)

**Rule**: Warn about common issues before commit

**Checks**:
- `console.log` in production code
- `debugger` statements
- `TODO` or `FIXME` comments (newly added)
- Long functions (>50 lines)
- High cyclomatic complexity

**Validation**:
```bash
validate_code_quality() {
  staged_files=$(git diff --cached --name-only | grep -E '\.(ts|js|tsx|jsx)$')

  for file in $staged_files; do
    # Check for console.log in non-test files
    if [[ ! $file =~ (test|spec)\. ]] && git diff --cached "$file" | grep -E '^\+.*console\.log'; then
      WARN: "console.log found in $file (remove or use logger)"
    fi

    # Check for debugger
    if git diff --cached "$file" | grep -E '^\+.*debugger'; then
      WARN: "debugger statement found in $file"
    fi

    # Check for TODOs
    if git diff --cached "$file" | grep -E '^\+.*(TODO|FIXME)'; then
      WARN: "TODO/FIXME comment added in $file"
    fi
  done
}
```

---

## 📝 Commit Best Practices

### Atomic Commits

**Rule**: One logical change per commit

**Good** (atomic):
```bash
git add src/auth/login.ts tests/auth/login.test.ts
git commit -m "feat(auth): add login validation #abc123"

git add src/auth/logout.ts tests/auth/logout.test.ts
git commit -m "feat(auth): add logout functionality #abc123"
```

**Bad** (mixed changes):
```bash
git add src/auth/* src/api/* src/utils/*
git commit -m "feat: various updates #abc123"
```

---

### Commit Frequency

**Guidelines**:
- ✅ **Commit often**: After each logical unit of work
- ✅ **Before breaks**: Commit before lunch, end of day
- ✅ **Before switching tasks**: Commit current work
- ❌ **Not too granular**: Don't commit every line
- ❌ **Not too large**: Avoid commits with 50+ files

**Ideal commit size**:
- 1-10 files changed
- 50-300 lines changed
- Represents 30min-2h of work

---

### Commit Message Body

**When to add body**:
- Breaking changes (explain migration)
- Complex logic (explain why, not what)
- Bug fixes (explain root cause)
- Performance improvements (show metrics)

**Format**:
```
feat(api): add caching layer #abc123

Implemented Redis-based caching for frequently accessed
API endpoints to improve response time.

Performance impact:
- /api/users: 150ms → 20ms (87% faster)
- /api/products: 200ms → 30ms (85% faster)

Cache TTL: 5 minutes
Cache invalidation: on write operations
```

---

### Squashing Commits

**Before PR** (recommended):
```bash
# Squash WIP commits into logical commits
git rebase -i develop

# Example: turn this
# - WIP: start login feature
# - WIP: add validation
# - WIP: fix tests
# - WIP: add error handling

# Into this:
# - feat(auth): add login with validation #abc123
```

**During PR merge** (GitHub):
- Use "Squash and Merge" for feature PRs
- Ensure squashed commit message follows convention

---

## 🚫 Commit Anti-Patterns

### 1. Vague Messages
```bash
❌ "fix bugs"
❌ "update code"
❌ "changes"
❌ "wip"

✅ "fix(auth): resolve token expiration bug #abc123"
✅ "refactor(api): simplify error handling #abc123"
```

### 2. Mixed Concerns
```bash
❌ One commit with:
   - New feature
   - Unrelated bug fix
   - Dependency update

✅ Three separate commits:
   1. "feat: add feature X #abc123"
   2. "fix: resolve bug Y #def456"
   3. "chore: update dependencies #ghi789"
```

### 3. Commented-Out Code
```bash
❌ Committing:
   // const oldFunction = () => { ... }
   const newFunction = () => { ... }

✅ Delete old code (it's in Git history):
   const newFunction = () => { ... }
```

### 4. Merge Commits in Feature Branches
```bash
❌ git merge develop  # Creates merge commits

✅ git rebase develop  # Clean linear history
```

---

## 🔧 Helper Commands

### Interactive Commit
```bash
/project:commit  # Guided commit with validations
```

**Flow**:
1. Show staged files
2. Detect commit type from changes
3. Suggest commit message
4. Validate format
5. Confirm and commit

---

### Amend Last Commit
```bash
# Only for local commits (not pushed)
git add <forgotten-file>
git commit --amend --no-edit
```

**⚠️ Warning**: Never amend pushed commits (breaks history)

---

### Fix Commit Message
```bash
# Last commit (not pushed)
git commit --amend -m "new message #abc123"

# Older commits (not pushed)
git rebase -i HEAD~3  # Edit last 3 commits
# Change 'pick' to 'reword' for commits to fix
```

---

## 📊 Commit Quality Metrics

Track commit quality with analytics:

```
╭─────────────────────────────────────────╮
│  📊 Commit Quality Report               │
╰─────────────────────────────────────────╯

Last 10 Commits:
  ✅ Conventional format: 10/10 (100%)
  ✅ Task ID present: 10/10 (100%)
  ✅ Appropriate size: 9/10 (90%)
  ⚠️  Message clarity: 7/10 (70%)

Average commit:
  Files changed: 5
  Lines changed: 178
  Time between commits: 2.5 hours

Recommendations:
  - Good job on formatting!
  - Consider more descriptive messages
```

---

## 🎓 Examples by Scenario

### Adding a Feature
```bash
git add src/features/export.ts tests/features/export.test.ts
git commit -m "feat(export): add CSV export functionality #abc123"
```

### Fixing a Bug
```bash
git add src/utils/validation.ts tests/utils/validation.test.ts
git commit -m "fix(validation): handle null email addresses #def456"
```

### Refactoring
```bash
git add src/api/client.ts
git commit -m "refactor(api): simplify error handling logic #ghi789"
```

### Documentation
```bash
git add README.md docs/api.md
git commit -m "docs: update API documentation #jkl012"
```

### Dependencies
```bash
git add package.json package-lock.json
git commit -m "chore: update react to v18.3.1 #mno345"
```

### Breaking Change
```bash
git add src/api/v2/*
git commit -m "feat!: migrate to API v2 #pqr678

BREAKING CHANGE: API endpoints now use /v2/ prefix.
Update all API calls to use new endpoints.

Migration guide: docs/migration-v1-to-v2.md"
```

---

**Last Updated**: 2026-02-08
**Maintained By**: Project Framework
**Version**: 1.0.0
