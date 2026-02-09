# Branch Workflow Rules - ENFORCEMENT ENABLED

**Status**: ACTIVE - Claude Code will enforce branch naming and protection

## Purpose
Maintain clean Git history, enforce branch naming conventions, and prevent accidental commits to protected branches.

---

## 🌳 Branch Structure

### Main Branches (Protected)

```
main        ← Production (protected, only via PR from release/)
develop     ← Integration (protected, only via PR from feature/)
```

**Protection Rules**:
- ✅ Require PR for all changes
- ✅ Require 1+ approvals
- ✅ Require CI checks to pass
- ✅ Require branches to be up-to-date
- ✅ Require conversation resolution
- ❌ Allow force pushes (disabled)
- ❌ Allow deletions (disabled)

---

### Supporting Branches (Temporary)

```
feature/TASKID-description  ← Feature development
bugfix/TASKID-description   ← Bug fixes
hotfix/TASKID-description   ← Production hotfixes
release/vX.Y.Z               ← Release preparation
```

**Lifecycle**:
1. Created from `develop` (or `main` for hotfix)
2. Work committed
3. PR opened
4. Reviewed and merged
5. **Deleted after merge** ✅

---

## 📏 Branch Naming Convention

### Format (BLOCKING)

**Pattern**:
```
<type>/<taskid>-<description>
```

**Components**:
- `type`: One of: feature, bugfix, hotfix, release
- `taskid`: ClickUp task ID (alphanumeric)
- `description`: Kebab-case description (lowercase, hyphens)

**Regex Validation**:
```regex
^(feature|bugfix|hotfix|release)/[a-zA-Z0-9]+-[a-z0-9-]+$
```

---

### Examples

#### ✅ Valid Branch Names

```bash
feature/abc123-user-authentication
feature/def456-add-export-csv
bugfix/ghi789-fix-email-validation
bugfix/jkl012-resolve-login-error
hotfix/mno345-critical-security-patch
release/v1.2.0
release/v2.0.0-beta.1
```

#### ❌ Invalid Branch Names

```bash
# Missing type prefix
abc123-user-auth

# Wrong type
feat/abc123-user-auth  # Should be 'feature'

# Missing task ID
feature/user-auth

# Uppercase in description
feature/abc123-User-Auth  # Should be lowercase

# Spaces instead of hyphens
feature/abc123-user auth

# Underscores instead of hyphens
feature/abc123-user_auth

# No description
feature/abc123
```

---

### Special Cases

#### Release Branches
```bash
# Format: release/vMAJOR.MINOR.PATCH
release/v1.0.0
release/v1.2.3
release/v2.0.0-beta.1
release/v2.1.0-rc.2
```

**Validation**:
```regex
^release/v\d+\.\d+\.\d+(-[a-z0-9.]+)?$
```

#### Experimental Branches (Personal)
```bash
# For experiments (not to be merged)
exp/username-spike-graphql
exp/username-test-performance
```

**Rules**:
- Prefix with `exp/`
- Not allowed to open PRs
- Auto-deleted after 30 days of inactivity

---

## 🚫 Pre-Branch Validations

### 1. Branch Name Format (BLOCKING)

**Validation**:
```bash
validate_branch_name() {
  local branch_name=$1

  # Check main/develop
  if [[ "$branch_name" == "main" || "$branch_name" == "develop" ]]; then
    return 0  # Protected branches, different rules
  fi

  # Check format
  if [[ ! "$branch_name" =~ ^(feature|bugfix|hotfix|release|exp)/[a-zA-Z0-9]+-[a-z0-9-]+$ ]]; then
    BLOCK: "Invalid branch name format"
  fi

  # Check for uppercase in description
  description=$(echo "$branch_name" | sed -E 's/^[^/]+\/[^-]+-(.+)$/\1/')
  if [[ "$description" =~ [A-Z] ]]; then
    BLOCK: "Branch description must be lowercase"
  fi

  # Check for underscores
  if [[ "$branch_name" =~ _ ]]; then
    BLOCK: "Use hyphens (-) not underscores (_)"
  fi
}
```

**Auto-Fix**:
```bash
# Input: "feature/ABC123-User-Auth"
# Output: "feature/abc123-user-auth"

# Input: "feat/abc123-add-login"
# Suggest: "feature/abc123-add-login"

# Input: "feature/abc123_add_login"
# Output: "feature/abc123-add-login"
```

**Error Message**:
```
❌ BLOCKED: Invalid branch name

Current: "${branch_name}"
Required format: <type>/<taskid>-<description>

Valid types: feature, bugfix, hotfix, release
Description: lowercase-with-hyphens

Examples:
  feature/abc123-user-login
  bugfix/def456-fix-validation
  hotfix/ghi789-security-patch

🔧 Suggested fix: "${suggested_name}"

Create with correct name? [Y/n]
```

---

### 2. Base Branch Check (BLOCKING)

**Rule**: Feature branches must be created from `develop`

**Validation**:
```bash
validate_base_branch() {
  local branch_type=$1
  local current_branch=$(git branch --show-current)

  case "$branch_type" in
    feature|bugfix)
      if [[ "$current_branch" != "develop" ]]; then
        BLOCK: "Feature/bugfix branches must be created from 'develop'"
      fi
      ;;
    hotfix)
      if [[ "$current_branch" != "main" ]]; then
        BLOCK: "Hotfix branches must be created from 'main'"
      fi
      ;;
    release)
      if [[ "$current_branch" != "develop" ]]; then
        BLOCK: "Release branches must be created from 'develop'"
      fi
      ;;
  esac
}
```

**Error Message**:
```
❌ BLOCKED: Wrong base branch

Creating: feature/abc123-add-login
Current branch: main

Feature branches MUST be created from 'develop'

🔧 Correct workflow:
   git checkout develop
   git pull origin develop
   git checkout -b feature/abc123-add-login
```

---

### 3. Branch Already Exists (WARNING)

**Validation**:
```bash
validate_branch_not_exists() {
  local branch_name=$1

  # Check local
  if git branch --list "$branch_name" | grep -q .; then
    WARN: "Branch exists locally"
  fi

  # Check remote
  if git ls-remote --heads origin "$branch_name" | grep -q .; then
    WARN: "Branch exists on remote"
  fi
}
```

**Warning Message**:
```
⚠️  WARNING: Branch already exists

Local: ${branch_name} exists
Remote: origin/${branch_name} exists

This might mean:
  - You already started this task
  - Someone else is working on it
  - Old branch not deleted

Options:
  1. Switch to existing branch: git checkout ${branch_name}
  2. Delete old and recreate: git branch -D ${branch_name}
  3. Use different name: ${branch_name}-v2

What would you like to do? [1/2/3]
```

---

## 🔒 Protected Branch Enforcement

### Direct Commit Prevention (BLOCKING)

**Rule**: Never commit directly to `main` or `develop`

**Validation** (pre-commit hook):
```bash
validate_not_protected() {
  local branch=$(git branch --show-current)

  if [[ "$branch" == "main" || "$branch" == "develop" ]]; then
    BLOCK: "Direct commits to protected branches forbidden"
  fi
}
```

**Error Message**:
```
❌ BLOCKED: Cannot commit to protected branch '${branch}'

Protected branches: main, develop

🔧 Correct workflow:
   1. Create feature branch:
      git checkout -b feature/TASKID-description

   2. Commit your changes:
      git add .
      git commit -m "feat: description #TASKID"

   3. Push and create PR:
      git push origin feature/TASKID-description
      gh pr create --base develop
```

---

### Force Push Prevention (BLOCKING)

**Rule**: Never force push to `main` or `develop`

**Git Hook** (.git/hooks/pre-push):
```bash
#!/bin/bash
branch=$(git branch --show-current)

if [[ "$branch" == "main" || "$branch" == "develop" ]]; then
  # Check if force push
  if [[ "$@" =~ --force|-f ]]; then
    echo "❌ BLOCKED: Force push to $branch forbidden"
    exit 1
  fi
fi
```

---

## 🔄 Branch Lifecycle

### 1. Create Branch

**Command**:
```bash
/project:iniciar TASKID
```

**What happens**:
1. Verify current branch is `develop`
2. Pull latest `develop`
3. Extract task info from ClickUp
4. Generate branch name: `feature/TASKID-description`
5. Validate branch name format
6. Create and checkout branch
7. Update ClickUp status to "doing"
8. Update ClickUp "GitHub Branch" field

**Manual**:
```bash
git checkout develop
git pull origin develop
git checkout -b feature/abc123-user-login
```

---

### 2. Work on Branch

**Best Practices**:
- Commit often (atomic commits)
- Keep branch up-to-date with develop:
  ```bash
  git fetch origin develop
  git rebase origin/develop
  ```
- Push regularly (backup):
  ```bash
  git push origin feature/abc123-user-login
  ```

---

### 3. Open PR

**Command**:
```bash
/project:enviar
```

**What happens**:
1. Run pre-flight validations
2. Push branch if not pushed
3. Create PR with template
4. Auto-assign reviewers
5. Update ClickUp status to "in review"
6. Update ClickUp "GitHub PR" field

---

### 4. Merge PR

**GitHub Settings** (recommended):
- ✅ Squash and Merge (default)
- ✅ Automatically delete branch after merge
- ❌ Allow merge commits
- ❌ Allow rebase merging

**What happens**:
1. Squash all commits into one
2. Merge to `develop`
3. Delete feature branch on GitHub
4. Update ClickUp status to "done"

---

### 5. Cleanup Local Branch

**After PR merged**:
```bash
git checkout develop
git pull origin develop
git branch -d feature/abc123-user-login  # Delete local branch
```

**Bulk cleanup** (delete all merged branches):
```bash
git branch --merged develop | grep -E 'feature/|bugfix/' | xargs git branch -d
```

---

## 🚨 Emergency Procedures

### Accidentally Committed to Protected Branch

**If not pushed yet**:
```bash
# Save your work
git stash

# Create proper feature branch
git checkout -b feature/TASKID-description

# Apply your work
git stash pop

# Commit properly
git add .
git commit -m "feat: description #TASKID"

# Reset protected branch
git checkout develop
git reset --hard origin/develop
```

**If already pushed** (contact admin):
- Protected branches block direct pushes
- If somehow pushed, admin needs to revert

---

### Force Update Branch (Rebase Issues)

**If local branch diverged from remote**:
```bash
# WARNING: Only if you're the only one working on this branch
git fetch origin
git rebase origin/develop
git push --force-with-lease origin feature/abc123-description
```

**`--force-with-lease`**: Safer than `--force`, fails if remote changed

---

### Recover Deleted Branch

**If branch deleted but not merged**:
```bash
# Find commit SHA
git reflog | grep "branch-name"

# Recreate branch
git checkout -b feature/abc123-recovered <commit-sha>
```

---

## 📊 Branch Management Dashboard

### View All Branches

**Command**:
```bash
/project:branches
```

**Output**:
```
╭─────────────────────────────────────────╮
│  🌳 Branch Management Dashboard         │
╰─────────────────────────────────────────╯

Active Branches:
  * feature/abc123-user-login (current)
    ↳ 3 commits ahead of develop
    ↳ Last commit: 2 hours ago
    ↳ PR: #456 (in review)

  feature/def456-add-export
    ↳ 5 commits ahead, 2 behind develop
    ↳ Last commit: 1 day ago
    ↳ ⚠️  Outdated, rebase recommended

  bugfix/ghi789-fix-validation
    ↳ Merged 3 days ago
    ↳ ⚠️  Can be deleted

Stale Branches (>30 days):
  - feature/old-feature (45 days)
  - bugfix/old-bug (60 days)

🔧 Cleanup:
   git branch -d bugfix/ghi789-fix-validation
   git push origin --delete feature/old-feature
```

---

## 🎯 Branch Naming Decision Tree

```
Need to create branch?
│
├─ New feature?
│  └─ feature/TASKID-description
│
├─ Fixing bug?
│  └─ bugfix/TASKID-description
│
├─ Production hotfix?
│  └─ hotfix/TASKID-description
│
├─ Preparing release?
│  └─ release/vX.Y.Z
│
└─ Just experimenting?
   └─ exp/username-experiment-name
```

---

## 🔧 Auto-Fix Capabilities

| Issue | Auto-Fix | How |
|-------|----------|-----|
| Uppercase in name | ✅ Yes | Convert to lowercase |
| Underscores | ✅ Yes | Replace with hyphens |
| Wrong type prefix | ✅ Suggest | Map feat→feature, fix→bugfix |
| Missing task ID | ⚠️ Partial | Extract from context if available |
| On wrong base branch | ✅ Yes | Checkout correct base, recreate |
| Branch exists | ⚠️ Ask user | Offer options: switch/delete/rename |

---

**Last Updated**: 2026-02-08
**Maintained By**: Project Framework
**Version**: 1.0.0
