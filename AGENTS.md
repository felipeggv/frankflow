# Agent Instructions

This project uses **bd** (beads) for issue tracking and **Claude Code** with 29 plugins for AI-assisted development. Run `bd onboard` to get started.

## Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --status in_progress  # Claim work
bd close <id>         # Complete work
bd sync               # Sync with git
bd stats              # View statistics
```

## Available Tools

### Issue Tracking
- **bd** (beads CLI) - Git-backed issue tracker
- **bv** (`bv --robot-*` flags) - AI-friendly triage, graph analysis, stats
- **beads MCP** - Programmatic access via Claude Code

### MCP Servers
- **repomix** - Codebase exploration (pack, grep, search)
- **docs-mcp-server** - Documentation indexer with semantic search (port 6280)
- **beads** - Issue tracking via MCP

### Plugins (29 enabled)
Organized by category: backend, frontend, testing, security, database, DevOps, review, documentation, UI/UX. See `.claude/settings.json` for full list.

## Project Commands

### Development workflow
| Command | What it does |
|---------|-------------|
| `/project:iniciar BEAD_ID` | Fetch task, create branch, mark in_progress |
| `/project:enviar` | Push + create PR + label in-review |
| `/project:corrigir` | Read PR feedback and apply fixes |
| `/project:testar` | Run lint + tests + build |
| `/project:status` | Unified dashboard (beads + git + PR) |
| `/project:triage` | Smart recommendations via dependency graph |
| `/project:graph` | Visualize dependency graph |

### Squad creation
| Command | What it does |
|---------|-------------|
| `/squad:create "Name"` | 6-step wizard to create AI agent squad |
| `/squad:list` | List available templates and generated squads |
| `/squad:generate manifest.yaml` | Generate squad from manifest |

## Workflow Pattern

1. **Start**: Run `bd ready` to find actionable work
2. **Claim**: Use `bd update <id> --status=in_progress` or `/project:iniciar <id>`
3. **Work**: Implement the task (guided navigation available)
4. **Test**: Run `/project:testar`
5. **Complete**: Use `bd close <id>` and `/project:enviar`
6. **Sync**: Always run `bd sync` at session end

## Git Rules

- **Never** commit directly to `main` or `develop`
- **Always** use feature branches: `feature/TASKID-description`
- **Always** include `#TASKID` in commit messages
- **Format**: Conventional Commits (`feat:`, `fix:`, `chore:`, etc.)
- **PRs**: Target `develop`, never `main` directly

## Key Concepts

- **Dependencies**: Issues can block other issues. `bd ready` shows only unblocked work.
- **Priority**: P0=critical, P1=high, P2=medium, P3=low, P4=backlog (use numbers, not words)
- **Types**: task, bug, feature, epic, question, docs
- **Blocking**: `bd dep add <issue> <depends-on>` to add dependencies

## Landing the Plane (Session Completion)

**When ending a work session**, you MUST complete ALL steps below. Work is NOT complete until `git push` succeeds.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **PUSH TO REMOTE** - This is MANDATORY:
   ```bash
   git pull --rebase
   bd sync
   git push
   git status  # MUST show "up to date with origin"
   ```
5. **Clean up** - Clear stashes, prune remote branches
6. **Verify** - All changes committed AND pushed
7. **Hand off** - Provide context for next session

**CRITICAL RULES:**
- Work is NOT complete until `git push` succeeds
- NEVER stop before pushing - that leaves work stranded locally
- NEVER say "ready to push when you are" - YOU must push
- If push fails, resolve and retry until it succeeds

## Session Protocol

**Before ending any session, run this checklist:**

```bash
git status              # Check what changed
git add <files>         # Stage code changes
bd sync                 # Commit beads changes
git commit -m "..."     # Commit code
bd sync                 # Commit any new beads changes
git push                # Push to remote
```

## Best Practices

- Check `bd ready` at session start to find available work
- Update status as you work (in_progress -> closed)
- Create new issues with `bd create` when you discover tasks
- Use descriptive titles and set appropriate priority/type
- Always `bd sync` before ending session
- Use `bv --robot-triage` for AI-friendly task recommendations
- Use `bv --robot-graph` for dependency analysis

<!-- bv-agent-instructions-v1 -->
<!-- end-bv-agent-instructions -->
