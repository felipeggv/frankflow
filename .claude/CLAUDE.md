# Vitascience - Beads + ClickUp + GitHub Integration

Voce esta trabalhando no repositorio de desenvolvimento da Vitascience, com integracao completa entre **beads** (operacional, devs/agentes), **ClickUp** (visual, PMs/stakeholders), **GitHub** (codigo), **CodeRabbit** (review) e **Claude Code** (desenvolvimento).

## Arquitetura de duas camadas

- **beads** (`bd` CLI) = camada operacional. Devs e agentes usam para criar, atualizar e fechar issues. Storage em git.
- **ClickUp** = camada visual. PMs e stakeholders acompanham progresso, sprints e estimativas.
- **`/project:beads-sync`** = sincronizacao bidirecional entre as duas camadas.

## Comandos /project:

Comandos rapidos que integram Git + beads + ClickUp + GitHub:

**Dia a dia (desenvolvimento):**

| Comando | O que faz |
|---------|-----------|
| `/project:iniciar BEAD_ID` | Busca bead, cria branch, marca in_progress (sync ClickUp opcional) |
| `/project:enviar` | Push + cria PR + label in-review no bead (sync ClickUp opcional) |
| `/project:corrigir` | Le feedback do PR e aplica correcoes |
| `/project:testar` | Roda lint, testes, build |
| `/project:status` | Dashboard unificado: beads triage + grafo + git + PR |
| `/project:triage` | Recomendacoes inteligentes via bv (PageRank, critical path) |
| `/project:graph` | Visualizar grafo de dependencias (HTML, Mermaid, plan, insights) |

**Setup e sync ClickUp (opcional):**

| Comando | O que faz |
|---------|-----------|
| `/project:clickup-criar "Nome"` | Cria projeto (List) no ClickUp ou conecta a existente |
| `/project:clickup-popular` | Le docs shardados e cria epics + tasks no ClickUp |
| `/project:clickup-sprint planejar` | Organiza tasks em sprints no ClickUp |
| `/project:clickup-sync` | Sincroniza estado ClickUp <-> local |
| `/project:beads-sync` | Sync bidirecional beads <-> ClickUp |

## Issue Tracking (beads)

Issues sao gerenciadas via beads (`bd` CLI) com backup em git. Dashboard visual via `bv` (beads viewer).

### Comandos essenciais
| Comando | O que faz |
|---------|-----------|
| `bd ready` | Mostra tasks prontas para trabalhar |
| `bd create --title="..." --type=task` | Cria nova issue |
| `bd update <id> --status=in_progress` | Inicia trabalho |
| `bd close <id>` | Marca como completa |
| `bd sync` | Sincroniza com git remote |
| `bv` | Abre dashboard visual (TUI) |

## Regras de Desenvolvimento

### Git
- **Nunca** commit direto em `main` ou `develop`
- **Sempre** trabalhar em branch `feature/TASKID-descricao`
- **Sempre** referenciar `#TASKID` nos commits
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`
- Squash and Merge como padrao

### Pull Requests
- Base: `develop` (nunca direto para `main`)
- Titulo: `tipo: descricao #TASKID`
- CI deve passar + CodeRabbit review + 1 approval

## Variaveis de Ambiente

Carregar do `.env` na raiz (opcionais - necessarias apenas para sync com ClickUp):
```
CLICKUP_API_KEY=pk_...
CLICKUP_TEAM_ID=8403150
CLICKUP_SPACE_ID=55147424
CLICKUP_FOLDER_IA_ID=901312686022
```

Se nao configuradas, os comandos funcionam normalmente com beads-only.

## Custom Field IDs (referencia ClickUp)

| Campo | ID |
|-------|-----|
| Fibonacci | `f3e09707-a768-4da5-ae5c-386fdc4e4a12` |
| Sprint | `86968805-f11c-4b39-af40-5881050fc994` |
| GitHub Branch | `9795bc9d-a01d-4db0-9aff-01309e3f9953` |
| GitHub PR | `b5f7989f-132d-432a-87c7-4a2b1c4a19d3` |

## Documentacao

- `.claude/commands/project/` - Definicoes dos comandos /project:*
- `.claude/workflows/` - Workflows multi-step (start-task, create-pr, etc.)
- `.claude/rules/` - Regras de enforcement (git, PR, commit, branch, ClickUp)
- `.claude/lib/clickup/` - Integracao ClickUp (adapters, helpers, sync)
- `fluxo-trabalho-scrum/` - Documentacao do workflow scrum

---

## Code Standards
- Write clean, self-documenting code
- Follow existing patterns in the codebase
- Include comprehensive error handling
- Add unit tests for all new functionality
- Use TypeScript/JavaScript best practices

## Testing Requirements
- Run all tests before marking tasks complete
- Ensure linting passes: `npm run lint`
- Verify type checking: `npm run typecheck`
- Add tests for new features
- Test edge cases and error scenarios

## Project Structure

```
.claude/
├── commands/project/  # /project:* command definitions
├── lib/clickup/       # ClickUp integration library (sync opcional)
├── rules/             # Enforcement rules (git, PR, commit, branch, ClickUp)
├── skills/project-*/  # Project skill definitions
└── workflows/         # Multi-step workflow definitions

docs/
├── stories/           # Development stories (numbered)
├── prd/               # Product requirement documents
├── architecture/      # System architecture documentation
└── guides/            # User and developer guides
```

## Best Practices

### When implementing features:
- Check existing patterns first
- Reuse components and utilities
- Follow naming conventions
- Keep functions focused and testable

### When handling errors:
```javascript
try {
  // Operation
} catch (error) {
  console.error(`Error in ${operation}:`, error);
  throw new Error(`Failed to ${operation}: ${error.message}`);
}
```

## Environment Setup

### Required Tools
- Node.js 18+
- GitHub CLI
- Git
- Your preferred package manager (npm/yarn/pnpm)

## Development Commands
- `npm run dev` - Start development
- `npm test` - Run tests
- `npm run lint` - Check code style
- `npm run build` - Build project

## Claude Code Configuration

### Tool Usage Guidelines
- Always use the Grep tool for searching, never `grep` or `rg` in bash
- Use the Task tool for complex multi-step operations
- Batch file reads/writes when processing multiple files
- Prefer editing existing files over creating new ones

### Error Recovery
- Always provide recovery suggestions for failures
- Include error context in messages to user
- Suggest rollback procedures when appropriate

---
*Vitascience Project Configuration v4.0*
