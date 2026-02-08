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
