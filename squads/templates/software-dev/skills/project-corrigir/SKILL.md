# /project:corrigir - Fix PR Feedback

Read PR review comments and apply suggested fixes.

---

## Usage

```bash
/project:corrigir
```

---

## What It Does

1. ✅ Fetches PR review comments
2. ✅ Fetches CodeRabbit suggestions
3. ✅ Categorizes feedback (critical/minor)
4. ✅ Shows each comment with context
5. ✅ Applies auto-fixable issues
6. ✅ Guides you through manual fixes
7. ✅ Commits fixes
8. ✅ Re-requests reviews

---

## Example

```bash
$ /project:corrigir

🔍 Fetching PR feedback...

📝 Review Comments (3):

1. @reviewer1 (critical):
   "Add input validation for email field"
   File: src/auth/login.ts:45

   🔧 Suggested fix:
   Add: if (!isValidEmail(email)) throw new Error(...)

   Apply fix? [Y/n]

2. CodeRabbit (suggestion):
   "Extract magic number to constant"
   File: src/utils/validator.ts:12

   🔧 Auto-fix available

   Apply? [Y/n]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ All feedback addressed

Committing fixes...
✅ Committed: fix: address PR feedback #abc123

Re-requesting reviews...
✅ Reviews re-requested

🎯 Next: Wait for re-approval
```

---

**References**: `.claude/rules/pr-workflow.md`
**Version**: 1.0.0
