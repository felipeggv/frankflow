# Vitascience - Beads + ClickUp + GitHub Integration

Voce esta trabalhando no repositorio de desenvolvimento da Vitascience, com integracao completa entre **beads** (operacional, devs/agentes), **ClickUp** (visual, PMs/stakeholders), **GitHub** (codigo), **CodeRabbit** (review) e **Claude Code** (desenvolvimento).

## Arquitetura de duas camadas

- **beads** (`bd` CLI) = camada operacional. Devs e agentes usam para criar, atualizar e fechar issues. Storage em git.
- **ClickUp** = camada visual. PMs e stakeholders acompanham progresso, sprints e estimativas.
- **`/project:beads-sync`** = sincronizacao bidirecional entre as duas camadas.

## Ferramentas Instaladas (Devcontainer)

### CLIs
| Ferramenta | Comando | O que faz |
|-----------|---------|-----------|
| beads | `bd` | Issue tracker git-backed (create, update, close, sync) |
| beads viewer | `bv --robot-*` | Triage, planning, insights via grafo de dependencias |
| beads MCP | MCP server `beads` | Acesso programatico via Claude Code |

### MCP Servers
| Server | Transporte | O que faz |
|--------|-----------|-----------|
| repomix | stdio | Exploracao eficiente de codebases (pack, grep, search) |
| docs-mcp-server | HTTP (porta 6280) | Indexador de documentacao com Web UI e busca semantica |
| beads | stdio | Issue tracker via MCP |

**docs-mcp-server** roda como servico HTTP em background:
- **Web UI**: http://localhost:6280 (gerenciar bibliotecas indexadas)
- **MCP**: Claude Code conecta automaticamente via HTTP transport
- **Embeddings**: Requer `OPENAI_API_KEY` no `.env` (opcional, melhora busca)
- **Setup**: Cada dev copia `.env.example` para `.env` e adiciona sua key

### Plugins Claude Code (29 habilitados)
| Categoria | Plugins | Destaques |
|-----------|---------|-----------|
| Oficiais | code-review, feature-dev | Review e feature dev guiado |
| Compound | compound-engineering | /brainstorm, /plan, /work, /review |
| Beads | beads | Hooks: SessionStart (bd prime) |
| Backend | backend-development, backend-api-security, api-scaffolding, api-testing-observability | Feature dev, TDD, security, API testing |
| Testing | unit-testing, tdd-workflows | Test generation, TDD cycle |
| Frontend | javascript-typescript, full-stack-orchestration | TS/JS, full-stack features |
| Python | python-development | Python best practices, packaging |
| DevOps | cicd-automation, observability-monitoring | CI/CD, monitoring |
| Quality | code-refactoring, debugging-toolkit, security-compliance, developer-essentials | Refactoring, debug, compliance |
| Database | database-design, database-migrations | Schema design, migrations |
| Docs | code-documentation, llm-application-dev | Doc generation, LLM/RAG |
| Git | git-pr-workflows, code-review-ai | Code review, PR workflows |
| UI/UX | ui-design | Design systems, accessibility, responsive |
| Review+ | comprehensive-review, performance-testing-review | Architect review, perf testing |
| Sec+ | security-scanning | Threat modeling, STRIDE, SAST |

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

**Squad Creator (criacao de squads para qualquer dominio):**

| Comando | O que faz |
|---------|-----------|
| `/squad:create "Nome"` | Wizard interativo de 6 passos para criar squad de agentes IA |
| `/squad:list` | Lista templates disponiveis e squads gerados |
| `/squad:generate manifest.yaml` | Gera squad a partir de manifesto existente |

## Desenvolvimento Guiado (Navegacao Contextual)

**REGRA CRITICA**: Ao desenvolver qualquer task, SEMPRE use o sistema de navegacao guiada para orientar o usuario.

### Principio Fundamental

O usuario tem acesso a MUITOS comandos, skills e workflows especializados. **Nao assuma** que ele sabe qual usar, quando ou por que. Em CADA etapa do desenvolvimento, mostre um **menu contextual** com opcoes disponiveis e recomendacoes.

### Estrutura Obrigatoria em Cada Etapa

```
╭─────────────────────────────────────────────╮
│ ✅ O que acabou de acontecer                │
╰─────────────────────────────────────────────╯

🎯 Onde voce esta agora
   [contexto atual]

📋 Opcoes disponiveis:

┌─────────────────────────────────────────────┐
│ 1️⃣  [OPCAO 1]                               │
│    → [o que faz]                            │
│    ⏱️  [tempo estimado LLM]                  │
│    💬 Diga: "[comando]"                     │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ 2️⃣  [OPCAO 2] (⭐ Recomendado)              │
│    → [o que faz]                            │
│    ⏱️  [tempo estimado LLM]                  │
│    💬 Diga: "[comando]"                     │
└─────────────────────────────────────────────┘

⭐ RECOMENDACAO: [qual e por que]

💬 O que voce quer fazer?
```

### Estimativas de Tempo (LLM, nao humano!)

**IMPORTANTE**: Tempos sao baseados em execucao de LLM (vibe coding 100%), NAO tempo humano.

| Operacao | Tempo LLM Real |
|----------|----------------|
| Analise + Brainstorm | ~2 min |
| Arquivo simples (< 100 linhas) | ~1-2 min |
| Arquivo complexo (> 100 linhas) | ~3-5 min |
| Review 1 agent | ~1-2 min |
| Review multi-agent (3+) | ~5-8 min |
| Testes + typecheck | ~1 min |
| Commit + push | ~30s |
| **Task API simples** | **~8-12 min** |
| **Task UI complexa** | **~20-30 min** |

### Niveis de Automacao

Oferecer ao usuario 3 opcoes (sempre mostre as 3):

**Nivel 1: Piloto Automatico 🤖**
```
- Claude decide e executa tudo
- Usuario aprova apenas no final
- Mais rapido, menos controle
```

**Nivel 2: Guiado 🧭 (⭐ Padrao)**
```
- Menu contextual em cada etapa
- Usuario escolhe proximo passo
- Claude recomenda melhor caminho
- Balanco velocidade/controle
```

**Nivel 3: Manual 🎮**
```
- Usuario chama cada skill manualmente
- Claude apenas executa comandos
- Maximo controle, mais lento
```

### Skills e Workflows Disponiveis (por Etapa)

Ao sugerir opcoes, considere os skills organizados por etapa do desenvolvimento:

> Referencia completa: `docs/guides/tools-reference.md`

| Etapa | Skills/Comandos | Fonte |
|-------|----------------|-------|
| **Planejamento** | `compound-engineering:workflows:brainstorm`, `compound-engineering:workflows:plan` | compound |
| **Issue Tracking** | `bd create`, `bd ready`, `bd update`, `bv --robot-triage` | beads/bv |
| **Implementacao** | `backend-development:feature-development`, `full-stack-orchestration:full-stack-feature`, `api-scaffolding` | wshobson |
| **Qualidade** | `compound-engineering:workflows:work`, `code-refactoring` | compound+wshobson |
| **Review** | `compound-engineering:workflows:review`, `code-review-ai:ai-review`, `git-pr-workflows:code-reviewer`, `comprehensive-review` | compound+wshobson |
| **Testes** | `unit-testing:test-automator`, `tdd-workflows:tdd-cycle` | wshobson |
| **Debug** | `debugging-toolkit:debugger`, `debugging-toolkit:smart-debug` | wshobson |
| **DevOps** | `cicd-automation:workflow-automate`, `observability-monitoring:monitor-setup` | wshobson |
| **Seguranca** | `security-compliance:compliance-check`, `backend-api-security:backend-security-coder`, `security-scanning` | wshobson |
| **UI/UX** | `ui-design:design-review`, `ui-design:accessibility-audit`, `ui-design:create-component` | wshobson |
| **Perf** | `performance-testing-review:ai-review`, `performance-testing-review:multi-agent-review` | wshobson |
| **Docs** | `code-documentation`, `llm-application-dev` | wshobson |

**Review Specialists** (escolher por stack):
- `compound-engineering:review:typescript-pro` - TypeScript
- `compound-engineering:review:kieran-rails-reviewer` - Rails
- `backend-api-security:backend-security-coder` - Seguranca de APIs

### Exemplo de Implementacao

Ao iniciar task:

```
╭─────────────────────────────────────────────╮
│ 📋 Task Iniciada: todolist-abc123           │
│ 2.1: API - Listar Tarefas                   │
╰─────────────────────────────────────────────╯

✅ Feito:
   • Branch: feature/todolist-abc123-api-listar
   • Status: in_progress

🎯 Proximos Passos:

┌─────────────────────────────────────────────┐
│ 1️⃣  RAPIDO: Implementacao Direta            │
│    → Implemento sem workflow formal         │
│    ⏱️  ~8-10 min (LLM)                       │
│    💬 Diga: "implementa direto"             │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ 2️⃣  GUIADO: Workflow Completo (⭐ Recomendo)│
│    → Brainstorm→Plan→Work→Review            │
│    → Skills: backend-development + reviews  │
│    ⏱️  ~12-15 min (LLM)                      │
│    💬 Diga: "workflow guiado"               │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ 3️⃣  MANUAL: Voce comanda                    │
│    → Voce escolhe cada skill                │
│    💬 Ver: /help skills                     │
└─────────────────────────────────────────────┘

⭐ RECOMENDACAO: Guiado (opcao 2)
   Primeira task de API - vale estabelecer padroes

💬 Responda: 1, 2, 3 ou descreva o que quer
```

Apos cada etapa concluida, SEMPRE mostre proximo menu contextual.

### Dashboard de Progresso

Durante execucao longa (>5 min), mostre:

```
╭─────────────────────────────────────────────╮
│ 🔄 Executando: [Task]                       │
╰─────────────────────────────────────────────╯

[████████████──────────] 60%

✅ 1. Brainstorm              (~2 min)
✅ 2. Estrutura base           (~2 min)
🔄 3. Implementando endpoint   (em andamento)
⏳ 4. Review                   (pendente)
⏳ 5. Testar                   (pendente)
```

### Quando NAO Usar Navegacao Guiada

- Comandos simples e obvios (bd list, bd stats)
- Usuario explicitamente pede comando especifico
- Contexto de debug urgente
- Usuario ja conhece o fluxo e pede acao direta

### Analise Contextual Automatica

Antes de mostrar menu, SEMPRE analise:

1. **Tipo de task**: API? UI? Refactoring? Bug?
2. **Complexidade**: Simples (1 arquivo)? Complexa (multiplos)?
3. **Stack**: Backend? Frontend? Fullstack?
4. **Skills relevantes**: Quais agents/workflows aplicam?
5. **Recomendacao**: Qual abordagem faz mais sentido?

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
- `.claude/commands/squad/` - Definicoes dos comandos /squad:* (Squad Creator)
- `.claude/workflows/` - Workflows multi-step (start-task, create-pr, etc.)
- `.claude/rules/` - Regras de enforcement (git, PR, commit, branch, ClickUp)
- `.claude/lib/clickup/` - Integracao ClickUp (adapters, helpers, sync)
- `squads/core/` - Componentes universais do framework de squads
- `squads/templates/` - Templates de dominio (software-dev, accounting, etc.)
- `squads/catalog/` - Catalogo de plugins, MCPs e roles
- `squads/output/` - Squads gerados (gitignored)
- `docs/guides/` - Guias (squad-creation, template-authoring, tools-reference)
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
├── commands/squad/    # /squad:* command definitions (Squad Creator)
├── lib/clickup/       # ClickUp integration library (sync opcional)
├── rules/             # Enforcement rules (git, PR, commit, branch, ClickUp)
├── skills/            # Skill definitions (project-*, squad-create)
└── workflows/         # Multi-step workflow definitions

squads/
├── core/              # Universal squad components (base CLAUDE.md, commands, rules)
├── templates/         # Domain templates (software-dev, accounting)
├── catalog/           # Plugin, MCP and roles catalog (YAML)
└── output/            # Generated squads (gitignored)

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
