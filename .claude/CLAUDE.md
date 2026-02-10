# Vitascience - ClickUp + GitHub Integration

Voce esta trabalhando no repositorio de desenvolvimento da Vitascience, com integracao completa entre ClickUp (gestao), GitHub (codigo), CodeRabbit (review) e Claude Code (desenvolvimento).

## Comandos /project:

Comandos rapidos que integram Git + ClickUp + GitHub:

**Setup do projeto (ClickUp):**

| Comando | O que faz |
|---------|-----------|
| `/project:clickup-criar "Nome"` | Cria projeto (List) no ClickUp ou conecta a existente |
| `/project:clickup-popular` | Le docs shardados e cria epics + tasks no ClickUp |
| `/project:clickup-sprint planejar` | Organiza tasks em sprints no ClickUp |
| `/project:clickup-sync` | Sincroniza estado ClickUp <-> local, mostra progresso |

**Dia a dia (desenvolvimento):**

| Comando | O que faz |
|---------|-----------|
| `/project:iniciar BEAD_ID` | Busca bead, cria branch, marca in_progress (ClickUp sync opcional) |
| `/project:enviar` | Push + cria PR + label in-review no bead (ClickUp sync opcional) |
| `/project:corrigir` | Le feedback do PR e aplica correcoes |
| `/project:testar` | Roda lint, testes, build |
| `/project:status` | Dashboard unificado: beads triage + grafo + git + PR |
| `/project:triage` | Recomendacoes inteligentes via bv (PageRank, critical path) |
| `/project:graph` | Visualizar grafo de dependencias (HTML, Mermaid, plan, insights) |

**Sync (beads <-> ClickUp):**

| Comando | O que faz |
|---------|-----------|
| `/project:beads-sync` | Sync bidirecional beads <-> ClickUp (full) |
| `/project:beads-sync push` | Push beads → ClickUp (criar/atualizar tasks) |
| `/project:beads-sync pull` | Pull ClickUp → beads (importar tasks do PM) |
| `/project:beads-sync status` | Dashboard de sync sem chamar API |

## Estrutura ClickUp

```
[Area] IA (folder 901312686022)
├── Backlog Dev (list 901325201581)     <- intake geral
├── [Projeto] Nome A                     <- tudo do projeto A
└── [Projeto] Nome B                     <- tudo do projeto B
```

- **Cada List = um Projeto** com tudo dentro (tasks, sprints via campo)
- **Status flow:** backlog → ready → doing → in review → blocked → testing → done
- **Custom Fields:** Fibonacci (estimativa), Sprint (organizacao), GitHub Branch, GitHub PR

## Regras de Desenvolvimento

### Git
- **Nunca** commit direto em `main` ou `develop`
- **Sempre** trabalhar em branch `feature/TASKID-descricao`
- **Sempre** referenciar `#TASKID` nos commits
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`
- Squash and Merge como padrao

### ClickUp
- **Sempre** mover status conforme progresso (doing → in review → done)
- **Sempre** preencher GitHub Branch e GitHub PR na task
- **Sempre** preencher Sprint e Fibonacci

### Pull Requests
- Base: `develop` (nunca direto para `main`)
- Titulo: `tipo: descricao #TASKID`
- CI deve passar + CodeRabbit review + 1 approval

## Variaveis de Ambiente

Carregar do `.env` na raiz:
```
CLICKUP_API_KEY=pk_...
CLICKUP_TEAM_ID=8403150
CLICKUP_SPACE_ID=55147424
CLICKUP_FOLDER_IA_ID=901312686022
```

## Custom Field IDs (referencia)

| Campo | ID |
|-------|-----|
| Fibonacci | `f3e09707-a768-4da5-ae5c-386fdc4e4a12` |
| Sprint | `86968805-f11c-4b39-af40-5881050fc994` |
| GitHub Branch | `9795bc9d-a01d-4db0-9aff-01309e3f9953` |
| GitHub PR | `b5f7989f-132d-432a-87c7-4a2b1c4a19d3` |

## ClickUp Integration Library

ClickUp helpers estao em `.claude/lib/clickup/`:
- `clickup-helpers.js` - Funcoes de API (update status, description, comments)
- `clickup-adapter.js` - Adapter padrao ClickUp (sync, pull, create stories)
- `pm-adapter.js` - Interface base para adapters PM
- `pm-adapter-factory.js` - Factory que seleciona adapter via `.pm-config.yaml`
- `local-adapter.js` - Adapter local (standalone sem PM tool externo)
- `tool-resolver.js` - Resolucao de ferramentas MCP
- `beads-clickup-sync.js` - Sync bidirecional beads <-> ClickUp (push/pull/full)

## Documentacao do Fluxo

- `fluxo-trabalho-scrum/01-guia-rapido.md` - Cheat sheet diario
- `fluxo-trabalho-scrum/02-workflow-completo.md` - Passo a passo detalhado
- `fluxo-trabalho-scrum/03-ids-configuracao.md` - IDs e config tecnica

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
├── lib/clickup/       # ClickUp integration library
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
*Vitascience Project Configuration v3.0*
