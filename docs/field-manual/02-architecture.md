# Arquitetura do Framework

## Duas camadas

### `.claude/` - Interface do usuario (o que voce ve)

```
.claude/
├── CLAUDE.md                          # Regras globais do framework
├── commands/AIOS/agents/              # 13 agentes (ativados com @nome)
│   ├── aios-master.md                 # Orion - orquestrador master
│   ├── dev.md                         # Dex - developer
│   ├── qa.md                          # Quinn - quality assurance
│   ├── pm.md                          # Morgan - product manager
│   ├── po.md                          # Pax - product owner
│   ├── sm.md                          # River - scrum master
│   ├── analyst.md                     # Atlas - analista
│   ├── architect.md                   # Aria - arquiteta
│   ├── devops.md                      # Gage - devops
│   ├── data-engineer.md               # Dara - dados
│   ├── ux-design-expert.md            # Uma - UX/UI
│   └── squad-creator.md               # Craft - cria squads
└── rules/
    └── mcp-usage.md                   # Regras de MCPs
```

Cada agente e um **arquivo Markdown self-contained** com YAML embutido. Contem persona, comandos e dependencias. Nao precisa de arquivo externo para ativar.

### `.aios-core/` - Motor do framework (~800 arquivos)

```
.aios-core/
├── core/                              # Runtime
│   ├── config/                        # Config loader, cache
│   ├── session/                       # Context detector, session loader
│   ├── execution/                     # Context injector (token budget)
│   ├── memory/                        # Snapshots de contexto
│   └── orchestration/                 # Workflow state manager
├── development/                       # Assets de desenvolvimento
│   ├── agents/                        # Definicoes base dos agentes
│   ├── tasks/          (115+)         # Workflows executaveis
│   ├── workflows/      (13)           # Orquestracoes multi-agente
│   ├── scripts/        (27+)          # Utilitarios JS
│   ├── templates/                     # Templates de docs e codigo
│   └── checklists/                    # Listas de validacao
├── product/                           # Checklists e presets de produto
├── infrastructure/                    # CI/CD, adapters (Jira, ClickUp)
├── cli/                               # Interface de linha de comando
├── data/                              # Knowledge base, padroes
└── core-config.yaml                   # Configuracao central
```

## Como as pecas se conectam

```
Voce digita: @dev
    ↓
Claude le: .claude/commands/AIOS/agents/dev.md
    ↓
Agente carrega config: .aios-core/core-config.yaml
    ↓
Carrega context: devLoadAlwaysFiles (3 arquivos resumidos)
    ↓
Mostra greeting com project status
    ↓
Voce digita: *develop story-1.1
    ↓
Agente resolve dependencia: dev-develop-story.md
    ↓
Carrega task: .aios-core/development/tasks/dev-develop-story.md
    ↓
Executa workflow passo a passo
```

## core-config.yaml - Configuracoes-chave

```yaml
project:
  type: greenfield                     # ou brownfield

ide:
  selected: [claude-code]

devLoadAlwaysFiles:                    # Arquivos que @dev sempre carrega
  - docs/framework/coding-standards.md
  - docs/framework/tech-stack.md
  - docs/framework/source-tree.md

devStoryLocation: docs/stories         # Onde ficam as stories

lazyLoading:
  enabled: true                        # Carregamento sob demanda

decisionLogging:
  enabled: true                        # Log de decisoes autonomas

projectStatus:
  autoLoadOnAgentActivation: true      # Status no greeting
  cacheTimeSeconds: 60
```

## Hierarquia de documentos (gerados durante greenfield)

```
docs/
├── project-brief.md                   # @analyst cria
├── prd.md                             # @pm cria (monolitico)
├── front-end-spec.md                  # @ux-design-expert cria
├── fullstack-architecture.md          # @architect cria
├── prd/                               # @po faz sharding
│   ├── index.md
│   ├── epic-1-*.md
│   ├── epic-2-*.md
│   └── ...
├── architecture/                      # @po faz sharding
├── framework/
│   ├── coding-standards.md
│   ├── tech-stack.md
│   └── source-tree.md
├── stories/                           # @sm cria
│   ├── story-1.1.md
│   ├── story-1.2.md
│   └── ...
└── qa/                                # @qa gera reports
```

## Filosofia: funil de contexto

```
PRD completo (~500 linhas)
    ↓ sharding (@po)
Epic especifico (~80 linhas)
    ↓ story creation (@sm)
Story (~40 linhas)
    ↓ development (@dev)
Subtask (~10 linhas) + 3 arquivos de padrao (~500 linhas resumidas)
```

Cada fase filtra e foca. Nenhum agente carrega mais do que precisa.
