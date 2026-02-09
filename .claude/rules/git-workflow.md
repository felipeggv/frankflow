# Git Workflow Rules - ENFORCEMENT ENABLED

**Status**: ACTIVE - Claude Code will enforce these rules automatically

## Purpose
Prevent common Git mistakes, ensure code quality, and maintain professional development practices.

---

## 🚫 BLOCKING Validations (Must Pass)

### Before ANY Commit

#### 1. Protected Branch Check
**Rule**: Never commit directly to `main` or `develop`

**Validation**:
```bash
current_branch=$(git branch --show-current)
if [[ "$current_branch" == "main" || "$current_branch" == "develop" ]]; then
  BLOCK: "Direct commits to protected branches are forbidden"
fi
```

**Auto-Fix**:
```bash
# Suggest creating feature branch
git checkout -b feature/TASKID-description
```

**Error Message**:
```
❌ BLOCKED: You are on a protected branch '${current_branch}'

Protected branches: main, develop

🔧 Create a feature branch first:
   git checkout -b feature/TASKID-description

Example: git checkout -b feature/abc123-add-login
```

---

#### 2. Conventional Commit Format
**Rule**: All commits must follow Conventional Commits specification

**Valid Formats**:
- `feat: description #TASKID` - New feature
- `fix: description #TASKID` - Bug fix
- `chore: description #TASKID` - Maintenance
- `docs: description #TASKID` - Documentation
- `refactor: description #TASKID` - Code refactoring
- `test: description #TASKID` - Tests
- `perf: description #TASKID` - Performance improvement
- `ci: description #TASKID` - CI/CD changes
- `build: description #TASKID` - Build system changes
- `revert: description #TASKID` - Revert previous commit

**Validation Regex**:
```regex
^(feat|fix|chore|docs|refactor|test|perf|ci|build|revert):\s.+\s#[a-zA-Z0-9]+$
```

**Auto-Fix Examples**:
```
Input:  "added login feature"
Output: "feat: add login feature #TASKID"

Input:  "Fix bug in validation"
Output: "fix: bug in validation #TASKID"
```

**Error Message**:
```
❌ BLOCKED: Commit message doesn't follow Conventional Commits

Current: "${message}"
Required format: "type: description #TASKID"

Valid types: feat, fix, chore, docs, refactor, test, perf, ci, build, revert

Examples:
  feat: add user authentication #abc123
  fix: resolve email validation bug #def456
  chore: update dependencies #ghi789

🔧 Would you like me to reformat it automatically?
```

---

#### 3. Task ID Reference
**Rule**: All commits must reference a ClickUp task ID

**Validation**:
```bash
if ! echo "$message" | grep -qE "#[a-zA-Z0-9]+"; then
  BLOCK: "Missing task ID reference"
fi
```

**Error Message**:
```
❌ BLOCKED: Commit message missing task ID

Current: "${message}"
Required: Include #TASKID at the end

🔧 Add task ID:
   Current task: #${CURRENT_TASK_ID} (from ClickUp context)

   Suggested: "${message} #${CURRENT_TASK_ID}"
```

---

#### 4. Sensitive Files Check
**Rule**: Never commit sensitive files (.env, credentials, secrets)

**Blocked Patterns**:
- `.env*` (except `.env.example`, `.env.template`)
- `*secret*`
- `*credential*`
- `*password*`
- `*.pem`
- `*.key` (except `*.pubkey`)
- `config/secrets.*`

**Validation**:
```bash
staged_files=$(git diff --cached --name-only)
for file in $staged_files; do
  if [[ $file =~ \.env$ ]] || [[ $file =~ secret|credential|password ]]; then
    BLOCK: "Sensitive file detected: $file"
  fi
done
```

**Error Message**:
```
❌ BLOCKED: Sensitive file(s) detected in staging area

Files:
  - ${file1}
  - ${file2}

These files should NEVER be committed.

🔧 Remove from staging:
   git reset ${file}

💡 Use .env.example instead for environment templates
```

---

## ⚠️ WARNING Validations (Recommend Fix)

### Before Push

#### 1. Local Branch Sync
**Rule**: Branch should be up-to-date with remote develop

**Validation**:
```bash
git fetch origin develop
commits_behind=$(git rev-list HEAD..origin/develop --count)
if [[ $commits_behind -gt 0 ]]; then
  WARN: "Branch is $commits_behind commits behind develop"
fi
```

**Warning Message**:
```
⚠️  WARNING: Your branch is ${commits_behind} commits behind develop

This may cause merge conflicts in your PR.

🔧 Recommended action:
   git pull origin develop
   # Resolve any conflicts
   # Re-run tests

Continue anyway? [y/N]
```

---

#### 2. Local Tests Pass
**Rule**: Tests should pass before pushing

**Validation**:
```bash
if npm test &>/dev/null; then
  OK: "Tests passing"
else
  WARN: "Tests are failing locally"
fi
```

**Warning Message**:
```
⚠️  WARNING: Tests are failing locally

This will likely fail CI checks.

🔧 Recommended action:
   npm test  # See failures
   # Fix failing tests

Continue anyway? [y/N]
```

---

#### 3. Linting Clean
**Rule**: Code should pass linting

**Validation**:
```bash
if npm run lint &>/dev/null; then
  OK: "Linting clean"
else
  WARN: "Linting errors detected"
fi
```

**Warning Message**:
```
⚠️  WARNING: Linting errors detected

Files with issues:
${lint_output}

🔧 Auto-fix available:
   npm run lint:fix

Continue anyway? [y/N]
```

---

## 🔍 Pre-PR Validations (BLOCKING)

#### 1. Base Branch Check
**Rule**: PRs must target `develop`, never `main`

**Validation**:
```bash
base_branch=$(gh pr view --json baseRefName -q .baseRefName 2>/dev/null || echo "")
if [[ "$base_branch" == "main" ]]; then
  BLOCK: "PR targets main instead of develop"
fi
```

**Error Message**:
```
❌ BLOCKED: Pull Request targets 'main' branch

Base branch MUST be 'develop'

🔧 Change base branch:
   gh pr edit --base develop

Or recreate PR:
   gh pr close
   gh pr create --base develop
```

---

#### 2. ClickUp Task Status
**Rule**: Task must be in "doing" or "in review" status

**Validation**:
```bash
task_status=$(curl -s -H "Authorization: $CLICKUP_API_KEY" \
  "https://api.clickup.com/api/v2/task/${TASK_ID}" | jq -r .status.status)

if [[ "$task_status" != "doing" && "$task_status" != "in review" ]]; then
  BLOCK: "ClickUp task status is '${task_status}'"
fi
```

**Error Message**:
```
❌ BLOCKED: ClickUp task #${TASK_ID} is in '${task_status}' status

Required status: 'doing' or 'in review'

🔧 Update ClickUp:
   /project:clickup-sync

Or manually move task to 'doing' in ClickUp
```

---

#### 3. Required Custom Fields
**Rule**: ClickUp task must have all required fields filled

**Required Fields**:
- GitHub Branch
- Sprint
- Fibonacci (estimation)

**Validation**:
```bash
# Check each required field
for field in "GitHub Branch" "Sprint" "Fibonacci"; do
  value=$(jq -r ".custom_fields[] | select(.name==\"$field\") | .value" task.json)
  if [[ -z "$value" || "$value" == "null" ]]; then
    BLOCK: "Missing required field: $field"
  fi
done
```

**Error Message**:
```
❌ BLOCKED: ClickUp task missing required fields

Missing:
  - GitHub Branch: ${current_branch}
  - Sprint: (not set)
  - Fibonacci: (not set)

🔧 Auto-fill:
   /project:clickup-sync  # Updates all fields automatically
```

---

## 🛡️ Auto-Fix Capabilities

Claude Code can automatically fix these issues:

| Issue | Auto-Fix |
|-------|----------|
| Wrong branch | Create feature branch with correct naming |
| Bad commit message | Reformat to Conventional Commits |
| Missing task ID | Add current task ID from context |
| Outdated branch | Pull and rebase from develop |
| Linting errors | Run `npm run lint:fix` |
| ClickUp out of sync | Update via API |
| Missing custom fields | Fill with git context |

---

## 📊 Validation Flow

```
┌─────────────────┐
│ Developer Action│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Pre-Flight     │ ◄── Read this file
│  Validations    │
└────────┬────────┘
         │
    ┌────┴────┐
    │ BLOCK?  │
    └────┬────┘
         │
    ┌────┴─────┐
    │   Yes    │    No
    │          │
    ▼          ▼
┌────────┐  ┌──────────┐
│ Error  │  │ Warning? │
│ + Fix  │  └────┬─────┘
└────────┘       │
              ┌──┴───┐
              │ Yes  │  No
              │      │
              ▼      ▼
         ┌─────┐  ┌─────────┐
         │Ask  │  │ Execute │
         │User │  │ Action  │
         └──┬──┘  └─────────┘
            │
        ┌───┴────┐
        │Proceed?│
        └───┬────┘
            │
       ┌────┴─────┐
       │Yes      No│
       │          │
       ▼          ▼
   ┌────────┐  ┌──────┐
   │Execute │  │Cancel│
   └────────┘  └──────┘
```

---

## 🎯 Usage in Commands

Commands should call validations like this:

```bash
# In /project:commit
validate_git_workflow() {
  # Run all BLOCKING checks
  check_protected_branch || return 1
  check_commit_format "$message" || return 1
  check_task_id "$message" || return 1
  check_sensitive_files || return 1

  # Run WARNING checks (ask user)
  check_branch_sync && check_tests && check_linting
}
```

---

## 📝 References

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)
- [ClickUp API](https://clickup.com/api/)

---

**Last Updated**: 2026-02-08
**Maintained By**: Project Framework
**Version**: 1.0.0
