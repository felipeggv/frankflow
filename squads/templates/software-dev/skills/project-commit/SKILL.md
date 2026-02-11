# /project:commit - Smart Commit with Validations

Safe commit command that enforces Git workflow rules and prevents common mistakes.

---

## Description

Interactive commit command that validates your changes against all workflow rules before committing. Prevents commits to protected branches, ensures conventional commit format, checks for sensitive data, and auto-syncs with ClickUp.

---

## Usage

```bash
# Interactive mode (recommended)
/project:commit

# With pre-written message
/project:commit "feat: add user login #abc123"

# Quick commit (auto-generates message)
/project:commit --auto
```

---

## What It Does

### Pre-Flight Checks (Automatic)

1. **Protected Branch Check** (BLOCKING)
   - Verifies you're not on `main` or `develop`
   - Auto-suggests creating feature branch if needed

2. **Conventional Commit Format** (BLOCKING)
   - Validates message follows `type: description #TASKID`
   - Auto-fixes common formatting issues
   - Suggests correct type based on changed files

3. **Task ID Validation** (BLOCKING)
   - Ensures ClickUp task ID is present
   - Auto-extracts from branch name if missing

4. **Sensitive Data Scan** (BLOCKING)
   - Scans for `.env` files, API keys, credentials
   - Warns about large files (>10MB)
   - Blocks commit if secrets detected

5. **Code Quality Checks** (WARNING)
   - Warns about `console.log` in production code
   - Detects `debugger` statements
   - Flags new `TODO`/`FIXME` comments

6. **ClickUp Sync** (AUTO)
   - Verifies task is in "doing" status
   - Updates task with commit reference
   - Keeps ClickUp in sync with Git

---

## Execution Flow

```
User runs: /project:commit
           │
           ▼
    ┌──────────────┐
    │ Show Staged  │ ← List files to be committed
    │    Files     │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │ Pre-Flight   │ ← Run all validations
    │  Validations │
    └──────┬───────┘
           │
      ┌────┴─────┐
      │ BLOCKING?│
      └────┬─────┘
           │
       ┌───┴────┐
    NO │        │ YES
       │        │
       ▼        ▼
   ┌─────┐  ┌────────┐
   │Next │  │ Error  │ → Show fix suggestions
   │Step │  │ + Exit │
   └──┬──┘  └────────┘
      │
      ▼
   ┌──────────────┐
   │ Suggest      │ ← Generate commit message
   │ Commit Msg   │   based on changes
   └──────┬───────┘
      │
      ▼
   ┌──────────────┐
   │ User Edit/   │ ← User can modify message
   │ Confirm      │
   └──────┬───────┘
      │
      ▼
   ┌──────────────┐
   │ Format       │ ← Ensure correct format
   │ Validation   │
   └──────┬───────┘
      │
      ▼
   ┌──────────────┐
   │ Execute      │
   │ Commit       │
   └──────┬───────┘
      │
      ▼
   ┌──────────────┐
   │ Update       │ ← Add commit to ClickUp
   │ ClickUp      │   task comments
   └──────┬───────┘
      │
      ▼
   ┌──────────────┐
   │ Success!     │ ← Show commit SHA
   └──────────────┘
```

---

## Implementation

### Step 1: Check Staged Files

```bash
validate_has_changes() {
  local staged_files=$(git diff --cached --name-only)

  if [[ -z "$staged_files" ]]; then
    echo "❌ No files staged for commit"
    echo ""
    echo "🔧 Stage files first:"
    echo "   git add <files>"
    echo "   or use: git add . (stage all)"
    exit 1
  fi

  echo "📝 Files to be committed:"
  git diff --cached --name-status
  echo ""
}
```

---

### Step 2: Protected Branch Check

```bash
validate_not_protected_branch() {
  local branch=$(git branch --show-current)

  if [[ "$branch" == "main" || "$branch" == "develop" ]]; then
    echo "❌ BLOCKED: Cannot commit to protected branch '$branch'"
    echo ""
    echo "🔧 Create a feature branch first:"
    echo "   git checkout -b feature/TASKID-description"
    echo ""
    echo "Example:"
    echo "   git checkout -b feature/abc123-add-login"
    exit 1
  fi
}
```

---

### Step 3: Sensitive Data Check

```bash
validate_no_sensitive_data() {
  local staged_files=$(git diff --cached --name-only)
  local blocked_files=()

  # Check file names
  while IFS= read -r file; do
    # Block .env files (except examples)
    if [[ $file =~ \.env$ ]] && [[ ! $file =~ \.(example|template)$ ]]; then
      blocked_files+=("$file - Environment file")
    fi

    # Block key files
    if [[ $file =~ \.(key|pem|crt)$ ]]; then
      blocked_files+=("$file - Private key/certificate")
    fi

    # Check file size
    if [[ -f "$file" ]]; then
      size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file")
      if [[ $size -gt 10485760 ]]; then  # 10MB
        echo "⚠️  WARNING: Large file detected: $file ($(numfmt --to=iec $size))"
      fi
    fi
  done <<< "$staged_files"

  # Check file contents for secrets
  local secret_patterns=(
    'API_KEY\s*=\s*["\047][^"\047]{10,}["\047]'
    'PASSWORD\s*=\s*["\047][^"\047]+["\047]'
    'SECRET\s*=\s*["\047][^"\047]+["\047]'
    'pk_[a-z0-9]{32}'
    'ghp_[A-Za-z0-9]{36}'
  )

  for pattern in "${secret_patterns[@]}"; do
    if git diff --cached | grep -qE "$pattern"; then
      echo "❌ BLOCKED: Potential secret detected in staged changes"
      echo ""
      echo "Pattern matched: $pattern"
      echo ""
      echo "🚫 Never commit sensitive data:"
      echo "   - API keys"
      echo "   - Passwords"
      echo "   - Credentials"
      echo "   - Tokens"
      echo ""
      echo "🔧 Use environment variables instead:"
      echo "   1. Add to .env (gitignored)"
      echo "   2. Use process.env.VAR_NAME in code"
      echo "   3. Create .env.example with placeholders"
      exit 1
    fi
  done

  if [[ ${#blocked_files[@]} -gt 0 ]]; then
    echo "❌ BLOCKED: Sensitive files detected"
    echo ""
    echo "Files:"
    printf '  - %s\n' "${blocked_files[@]}"
    echo ""
    echo "🔧 Remove from staging:"
    for file in "${blocked_files[@]%%:*}"; do
      echo "   git reset $file"
    done
    exit 1
  fi
}
```

---

### Step 4: Generate Commit Message

```bash
suggest_commit_message() {
  local staged_files=$(git diff --cached --name-only)
  local branch=$(git branch --show-current)

  # Extract task ID from branch
  local task_id=""
  if [[ $branch =~ feature/([a-zA-Z0-9]+)- ]]; then
    task_id="${BASH_REMATCH[1]}"
  fi

  # Detect commit type based on files
  local commit_type="chore"

  if echo "$staged_files" | grep -qE '^(src|lib|app)/.*\.(ts|js|tsx|jsx)$'; then
    # Check if test files changed
    if echo "$staged_files" | grep -qE '(test|spec)\.'; then
      commit_type="test"
    else
      # Heuristic: if more additions than deletions, likely a feature
      local stats=$(git diff --cached --shortstat)
      if echo "$stats" | grep -qE '[0-9]+ insertion'; then
        commit_type="feat"
      else
        commit_type="fix"
      fi
    fi
  elif echo "$staged_files" | grep -qE '\.(md|txt)$'; then
    commit_type="docs"
  elif echo "$staged_files" | grep -qE 'package\.json|package-lock\.json'; then
    commit_type="chore"
  fi

  # Generate description
  local description=""
  if [[ $(echo "$staged_files" | wc -l) -eq 1 ]]; then
    # Single file - use file name
    filename=$(basename "$staged_files" | sed 's/\.[^.]*$//')
    description="update $filename"
  else
    # Multiple files - generic
    description="update $(echo "$staged_files" | wc -l) files"
  fi

  echo "${commit_type}: ${description} #${task_id}"
}
```

---

### Step 5: Validate Commit Message

```bash
validate_commit_message() {
  local message=$1

  # Check format
  if ! echo "$message" | grep -qE '^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?:\s.{1,72}\s#[a-zA-Z0-9]+$'; then
    echo "❌ BLOCKED: Invalid commit message format"
    echo ""
    echo "Current: \"$message\""
    echo ""
    echo "Required format: type: description #TASKID"
    echo ""
    echo "Valid types:"
    echo "  feat, fix, docs, style, refactor, perf,"
    echo "  test, build, ci, chore, revert"
    echo ""
    echo "Examples:"
    echo "  feat: add user authentication #abc123"
    echo "  fix: resolve email validation bug #def456"
    echo "  chore: update dependencies #ghi789"
    return 1
  fi

  # Check description length
  local desc=$(echo "$message" | sed -E 's/^[^:]+:\s(.+)\s#.+$/\1/')
  if [[ ${#desc} -gt 72 ]]; then
    echo "⚠️  WARNING: Description is long (${#desc} chars, max 72)"
    echo ""
    read -p "Continue anyway? [y/N] " answer
    if [[ "$answer" != "y" ]]; then
      return 1
    fi
  fi

  return 0
}
```

---

### Step 6: Execute Commit

```bash
execute_commit() {
  local message=$1

  # Commit
  if git commit -m "$message"; then
    local commit_sha=$(git rev-parse --short HEAD)
    echo ""
    echo "✅ Commit successful: $commit_sha"
    echo "   $message"

    # Update ClickUp
    if [[ -n "$CLICKUP_API_KEY" ]]; then
      local task_id=$(echo "$message" | grep -oE '#[a-zA-Z0-9]+' | tr -d '#')
      update_clickup_comment "$task_id" "Commit: $commit_sha - $message"
    fi

    echo ""
    echo "📊 Next steps:"
    echo "   - Continue coding: make more commits"
    echo "   - Ready for review: /project:enviar"
    echo "   - Check status: /project:status"
  else
    echo "❌ Commit failed"
    exit 1
  fi
}
```

---

## Usage Examples

### Example 1: Interactive Commit

```bash
$ /project:commit

📝 Files to be committed:
M  src/auth/login.ts
M  tests/auth/login.test.ts

✅ All validations passed

💡 Suggested message:
   feat: update login #abc123

Edit message or press Enter to accept:
> feat: add JWT authentication to login #abc123

✅ Commit successful: a1b2c3d
   feat: add JWT authentication to login #abc123

📊 Next steps:
   - Continue coding: make more commits
   - Ready for review: /project:enviar
```

---

### Example 2: With Pre-Written Message

```bash
$ /project:commit "feat: add CSV export functionality #def456"

📝 Files to be committed:
A  src/features/export.ts
A  tests/features/export.test.ts

✅ All validations passed

✅ Commit successful: d4e5f6g
   feat: add CSV export functionality #def456
```

---

### Example 3: Blocked by Validation

```bash
$ /project:commit

📝 Files to be committed:
M  .env
M  src/config.ts

❌ BLOCKED: Sensitive files detected

Files:
  - .env - Environment file

🔧 Remove from staging:
   git reset .env
```

---

## Integration with Other Commands

### Before Commit
```bash
/project:status    # Check current task
git add .          # Stage changes
/project:commit    # This command
```

### After Commit
```bash
/project:testar    # Run tests
/project:enviar    # Create PR
```

---

## Configuration

### Environment Variables

```bash
# Required for ClickUp integration
CLICKUP_API_KEY=pk_...

# Optional: customize behavior
COMMIT_REQUIRE_TESTS=true      # Warn if no tests updated
COMMIT_AUTO_PUSH=false         # Auto-push after commit
```

---

## References

- Rules: `.claude/rules/commit-workflow.md`
- Rules: `.claude/rules/git-workflow.md`
- Conventional Commits: https://www.conventionalcommits.org/

---

**Maintained By**: Project Framework
**Version**: 1.0.0
**Last Updated**: 2026-02-08
