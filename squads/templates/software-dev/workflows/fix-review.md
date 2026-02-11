# Workflow: Fix PR Review Feedback

Handle PR review comments and requested changes.

---

## Entry Point

PR has review comments or requested changes.

---

## Process

### 1. Read Feedback
```bash
/project:corrigir
# Auto-fetches and categorizes feedback
```

### 2. Prioritize Issues

**Critical (Must Fix)**:
- Security vulnerabilities
- Broken functionality
- Failing tests
- Requested changes from reviewers

**Important (Should Fix)**:
- Code quality issues
- Performance concerns
- Missing tests
- Documentation gaps

**Nice-to-Have (Optional)**:
- Style suggestions
- Minor optimizations
- Nitpicks

---

## Fix Workflow

```
For each comment:
    │
    ├─ Understand the issue
    │   └─ Ask reviewer if unclear
    │
    ├─ Categorize severity
    │   ├─ Critical → Fix immediately
    │   ├─ Important → Fix before merge
    │   └─ Optional → Discuss or defer
    │
    ├─ Apply fix
    │   ├─ Auto-fixable? → Apply automatically
    │   └─ Manual → Guide user through fix
    │
    ├─ Test fix
    │   └─ npm test
    │
    ├─ Commit
    │   └─ /project:commit "fix: address review comment #TASKID"
    │
    └─ Resolve conversation
        └─ Reply to reviewer
```

---

## Example Feedback Types

### Code Quality
```
Reviewer: "Extract this to a reusable function"

Action:
  1. Create new function
  2. Replace duplicated code
  3. Add tests for function
  4. Commit: "refactor: extract validation to function #TASKID"
```

### Missing Tests
```
CodeRabbit: "Add test for error case"

Action:
  1. Write test for error scenario
  2. Ensure test passes
  3. Commit: "test: add error case coverage #TASKID"
```

### Security Issue
```
Reviewer: "Sanitize user input to prevent XSS"

Action:
  1. Add input sanitization
  2. Add security test
  3. Verify fix
  4. Commit: "fix: sanitize input to prevent XSS #TASKID"
```

### Documentation
```
CodeRabbit: "Add JSDoc for this function"

Action:
  1. Add comprehensive JSDoc
  2. Commit: "docs: add JSDoc for validation #TASKID"
```

---

## After Fixing

### 1. Push Changes
```bash
git push origin feature/TASKID-description
```

### 2. Re-Request Review
```bash
gh pr review --request
```

### 3. Add Comment
```
@reviewer1 Addressed all feedback:
- ✅ Extracted validation function
- ✅ Added test coverage
- ✅ Updated documentation

Ready for re-review!
```

---

## Handling Disagreements

### If you disagree with feedback:

1. **Don't ignore it**
2. **Reply with reasoning**:
   ```
   Thanks for the feedback! I kept it this way because [reason].

   However, I'm open to changing if you feel strongly.
   What do you think?
   ```
3. **Escalate if needed**: Ask tech lead

---

## Response Time

**Target**: Address feedback within 24 hours

**If blocked**:
- Comment on PR: "Working on this, need [X]"
- Mark bead as blocked: `bd update BEADID --status blocked`
- Notify reviewer

---

## Commands

```bash
# Fetch and apply feedback
/project:corrigir

# Check PR status
gh pr view

# View specific comment
gh pr view --comments

# Reply to comment
gh pr comment --body "Fixed in latest commit"

# Re-request review
gh pr review --request
```

---

## Decision Tree

```
Review Feedback Received
    │
    ├─ Changes Requested?
    │   ├─ Yes → Must fix before merge
    │   └─ No (comments) → Fix recommended
    │
    ├─ Understand all feedback?
    │   ├─ Yes → Proceed
    │   └─ No → Ask for clarification
    │
    ├─ Agree with feedback?
    │   ├─ Yes → Apply fixes
    │   ├─ Partially → Discuss
    │   └─ No → Explain reasoning
    │
    ├─ Apply fixes
    │   └─ Test each fix
    │
    ├─ Commit fixes
    │   └─ One commit per logical fix
    │
    ├─ Push to PR
    │
    ├─ Resolve conversations
    │
    └─ Re-request review
```

---

## Metrics

Track improvement:
- Time to address feedback
- Number of review rounds
- Feedback categories

**Goal**: Single-round approval

---

**Version**: 1.0.0
