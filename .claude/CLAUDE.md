# Vitascience - AIOS + ClickUp + GitHub Integration

Voce esta trabalhando no repositorio de desenvolvimento da Vitascience, com integracao completa entre ClickUp (gestao), GitHub (codigo), CodeRabbit (review) e Claude Code (desenvolvimento).

## Dois Modos de Uso

### Modo Simplificado: Comandos /project:
Para o dia a dia dos desenvolvedores. Comandos rapidos que integram Git + ClickUp + GitHub:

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
| `/project:iniciar TASK_ID` | Cria branch, move task para "doing" |
| `/project:enviar` | Push + cria PR + move task para "in review" |
| `/project:corrigir` | Le feedback do PR e aplica correcoes |
| `/project:testar` | Roda lint, testes, build |
| `/project:status` | Dashboard: git + ClickUp + PR + sprint |

### Modo Avancado: Agentes AIOS
Para workflows complexos com agentes especializados (PO, Dev, QA, Architect, etc.):

| Comando | Agente |
|---------|--------|
| `@dev` | Desenvolvimento (implementacao) |
| `@qa` | Quality Assurance (testes) |
| `@po` | Product Owner (stories, ClickUp sync) |
| `@architect` | Arquitetura (decisoes tecnicas) |
| `@pm` | Project Manager (sprints, metricas) |
| `@sm` | Scrum Master (facilitacao) |
| `@devops` | DevOps (infra, CI/CD, MCP) |
| `@aios-master` | Orquestrador principal |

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

## Framework AIOS

O framework Synkra AIOS esta em `.aios-core/`. Ele fornece:
- Agentes especializados com personas e workflows
- Integracao bidirecional com ClickUp (sync/pull de stories)
- Status mapping entre AIOS e ClickUp
- Tasks e workflows pre-definidos
- Sistema de stories e epics

Para detalhes do AIOS: `.aios-core/user-guide.md`

## Documentacao do Fluxo

- `fluxo-trabalho-scrum/01-guia-rapido.md` - Cheat sheet diario
- `fluxo-trabalho-scrum/02-workflow-completo.md` - Passo a passo detalhado
- `fluxo-trabalho-scrum/03-ids-configuracao.md` - IDs e config tecnica

---

## Core Framework Understanding

Synkra AIOS is a meta-framework that orchestrates AI agents to handle complex development workflows. Always recognize and work within this architecture.

### Agent Activation
- Agents are activated with @agent-name syntax: @dev, @qa, @architect, @pm, @po, @sm, @analyst
- The master agent is activated with @aios-master
- Agent commands use the * prefix: *help, *create-story, *task, *exit

### Agent Context
When an agent is active:
- Follow that agent's specific persona and expertise
- Use the agent's designated workflow patterns
- Maintain the agent's perspective throughout the interaction

## Story-Driven Development
1. **Work from stories** - All development starts with a story in `docs/stories/`
2. **Update progress** - Mark checkboxes as tasks complete: [ ] → [x]
3. **Track changes** - Maintain the File List section in the story
4. **Follow criteria** - Implement exactly what the acceptance criteria specify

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

## AIOS Framework Structure

```
aios-core/
├── agents/         # Agent persona definitions (YAML/Markdown)
├── tasks/          # Executable task workflows
├── workflows/      # Multi-step workflow definitions
├── templates/      # Document and code templates
├── checklists/     # Validation and review checklists
└── rules/          # Framework rules and patterns

docs/
├── stories/        # Development stories (numbered)
├── prd/            # Product requirement documents
├── architecture/   # System architecture documentation
└── guides/         # User and developer guides
```

## Workflow Execution

### Task Execution Pattern
1. Read the complete task/workflow definition
2. Understand all elicitation points
3. Execute steps sequentially
4. Handle errors gracefully
5. Provide clear feedback

### Interactive Workflows
- Workflows with `elicit: true` require user input
- Present options clearly
- Validate user responses
- Provide helpful defaults

## Best Practices

### When implementing features:
- Check existing patterns first
- Reuse components and utilities
- Follow naming conventions
- Keep functions focused and testable
- Document complex logic

### When working with agents:
- Respect agent boundaries
- Use appropriate agent for each task
- Follow agent communication patterns
- Maintain agent context

### When handling errors:
```javascript
try {
  // Operation
} catch (error) {
  console.error(`Error in ${operation}:`, error);
  // Provide helpful error message
  throw new Error(`Failed to ${operation}: ${error.message}`);
}
```

## AIOS-Specific Patterns

### Working with Templates
```javascript
const template = await loadTemplate('template-name');
const rendered = await renderTemplate(template, context);
```

### Agent Command Handling
```javascript
if (command.startsWith('*')) {
  const agentCommand = command.substring(1);
  await executeAgentCommand(agentCommand, args);
}
```

### Story Updates
```javascript
// Update story progress
const story = await loadStory(storyId);
story.updateTask(taskId, { status: 'completed' });
await story.save();
```

## Environment Setup

### Required Tools
- Node.js 18+
- GitHub CLI
- Git
- Your preferred package manager (npm/yarn/pnpm)

## Common Commands

### AIOS Master Commands
- `*help` - Show available commands
- `*create-story` - Create new story
- `*task {name}` - Execute specific task
- `*workflow {name}` - Run workflow

### Development Commands
- `npm run dev` - Start development
- `npm test` - Run tests
- `npm run lint` - Check code style
- `npm run build` - Build project

## Claude Code Specific Configuration

### Performance Optimization
- Prefer batched tool calls when possible for better performance
- Use parallel execution for independent operations
- Cache frequently accessed data in memory during sessions

### Tool Usage Guidelines
- Always use the Grep tool for searching, never `grep` or `rg` in bash
- Use the Task tool for complex multi-step operations
- Batch file reads/writes when processing multiple files
- Prefer editing existing files over creating new ones

### Session Management
- Track story progress throughout the session
- Update checkboxes immediately after completing tasks
- Maintain context of the current story being worked on
- Save important state before long-running operations

### Error Recovery
- Always provide recovery suggestions for failures
- Include error context in messages to user
- Suggest rollback procedures when appropriate
- Document any manual fixes required

---
*Synkra AIOS Claude Code Configuration v2.0*
