---
paths: **/*
---

# Codebase Exploration Strategy - Hybrid Pattern

## Decision Tree: How to explore code

### RULE 1: Large directory or new codebase (>20 files)
**Always use Repomix MCP first:**
```
mcp__repomix__pack_codebase(directory, compress=true, topFilesLength=15)
```
Then use `grep_repomix_output` / `read_repomix_output` for targeted analysis.

### RULE 2: Specific file, function or class lookup
**Use native tools directly** (faster):
- `Glob` for finding files by pattern
- `Grep` for finding content across files
- `Read` for reading known files

### RULE 3: Deep investigation (bugs, refactoring, architecture)
**Hybrid approach:**
1. Repomix `pack_codebase(compress=true)` for the macro map
2. `grep_repomix_output` to locate relevant code in the packed output
3. `Read` on specific files identified for full implementation details

### RULE 4: Remote repository analysis
**Use Repomix remote:**
```
mcp__repomix__pack_remote_repository(url, compress=true)
```

### RULE 5: Reuse within session
- Save `outputId` from Repomix calls
- Never re-pack the same directory in the same session
- Use `grep_repomix_output(outputId, pattern)` for subsequent queries

## Anti-patterns (NEVER do these)
- 30+ Glob/Read calls to understand a project structure (use Repomix)
- Repomix for a single known file (use Read)
- Re-packing same directory in same session (reuse outputId)
- Exploring without a plan — define what you need before choosing tools

## Tool Selection Matrix

| Need | Tool | Why |
|------|------|-----|
| Project overview | Repomix pack (compressed) | 1 call vs 40+ |
| File tree | Repomix pack | Complete tree included |
| Metrics (lines, tokens) | Repomix pack | Automatic |
| Find file by name | Glob | Faster, direct |
| Find code pattern | Grep | Faster, direct |
| Read 1-3 files | Read | Direct access |
| Understand module (>5 files) | Repomix pack (scoped) | Efficient |
| GitHub repo analysis | Repomix remote | No clone needed |
| Code review (many files) | Repomix pack | Consolidated view |
| Bug investigation | Hybrid (Repomix + Read) | Map + detail |
