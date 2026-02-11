# /project:testar - Run Tests

Run all tests, linting, type checking, and build.

---

## Usage

```bash
# Run all checks
/project:testar

# Run specific check
/project:testar lint
/project:testar test
/project:testar build

# Watch mode
/project:testar --watch
```

---

## What It Does

Runs in sequence:
1. ✅ Linting (`npm run lint`)
2. ✅ Type checking (`npm run typecheck`)
3. ✅ Unit tests (`npm test`)
4. ✅ Build (`npm run build`)

---

## Example

```bash
$ /project:testar

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Running Test Suite
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1️⃣ Linting...
✅ No linting errors (0.8s)

2️⃣ Type Checking...
✅ No type errors (1.2s)

3️⃣ Unit Tests...
✅ 48 tests passed (3.4s)
   Coverage: 87%

4️⃣ Build...
✅ Build successful (5.1s)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ All checks passed!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total time: 10.5s

🎯 Next: /project:enviar (create PR)
```

---

**Version**: 1.0.0
