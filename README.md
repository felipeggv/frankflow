# Vitascience AI Squad Template

[![Beads Dashboard](https://img.shields.io/badge/dashboard-beads%20viewer-blue?logo=github)](https://moiraphill.github.io/frankflow-ai-squad/)
[![Deploy Dashboard](https://github.com/moiraphill/frankflow-ai-squad/actions/workflows/deploy-dashboard.yml/badge.svg)](https://github.com/moiraphill/frankflow-ai-squad/actions/workflows/deploy-dashboard.yml)

Template de desenvolvimento para equipes de IA da Vitascience, com integracao completa entre **ClickUp**, **GitHub**, **CodeRabbit** e **Claude Code**.

## Quick Start

```bash
# 1. Crie um repo a partir deste template (ou clone)
gh repo create meu-projeto --template moiraphill/frankflow-ai-squad

# 2. Abra no Codespace/devcontainer (recomendado)
# Ou clone local e configure manualmente

# 3. Configure o .env
cp .env.example .env
# Preencha CLICKUP_API_KEY com seu token (Settings > Apps > API Token)

# 4. Pronto! Use os comandos /project: no Claude Code
```

## Comandos do Dia a Dia

| Comando | O que faz |
|---------|-----------|
| `/project:iniciar TASK_ID` | Cria branch, move task para "doing" no ClickUp |
| `/project:enviar` | Push + cria PR + move task para "in review" |
| `/project:corrigir` | Le feedback do PR (CodeRabbit/CI/reviewer) e aplica correcoes |
| `/project:testar` | Roda lint, testes e build |
| `/project:status` | Dashboard: git + ClickUp + PR + sprint |

### Fluxo em 6 passos

```
1. Pegar task       → /project:iniciar TASK_ID
2. Desenvolver      → Escrever codigo
3. Testar           → /project:testar
4. Enviar PR        → /project:enviar
5. Corrigir review  → /project:corrigir (se necessario)
6. Merge            → Aprovado? Squash and Merge no GitHub
```

## Setup ClickUp

| Comando | O que faz |
|---------|-----------|
| `/project:clickup-criar "Nome"` | Cria projeto (List) no ClickUp |
| `/project:clickup-popular` | Le docs shardados e cria epics + tasks |
| `/project:clickup-sprint planejar` | Organiza tasks em sprints |
| `/project:clickup-sync` | Sincroniza estado ClickUp <-> local |

## Estrutura do Projeto

```
.
├── .claude/
│   ├── CLAUDE.md                  # Regras do projeto para o Claude Code
│   ├── commands/project/          # Comandos /project: (fluxo simplificado)
│   ├── lib/clickup/               # Integracao ClickUp (adapters, helpers)
│   ├── rules/                     # Regras de enforcement (git, PR, commit, branch, ClickUp)
│   ├── skills/project-*/          # Skills do projeto
│   └── workflows/                 # Workflows multi-step
├── .devcontainer/                 # Docker dev environment
├── .github/
│   ├── workflows/ci.yml               # CI: lint + test + build
│   ├── workflows/deploy-dashboard.yml # Deploy beads dashboard to Pages
│   └── PULL_REQUEST_TEMPLATE.md       # Template de PR
├── fluxo-trabalho-scrum/          # Documentacao do workflow
│   ├── 01-guia-rapido.md          # Cheat sheet
│   ├── 02-workflow-completo.md    # Passo a passo detalhado
│   └── 03-ids-configuracao.md     # IDs e config tecnica
├── .coderabbit.yaml               # Review automatico (PT-BR)
├── .env.example                   # Template de variaveis
└── .gitignore
```

## Estrutura no ClickUp

```
Workspace Vitascience (8403150)
└── Space VITASCIENCE (55147424)
    └── [Area] IA (folder 901312686022)
        ├── Backlog Dev (list 901325201581)    ← intake geral
        ├── [Projeto] App X                     ← tudo do projeto X
        └── [Projeto] App Y                     ← tudo do projeto Y
```

**Cada List = um Projeto.** Tasks usam o campo Sprint para organizacao.

### Status flow

```
backlog → ready → doing → in review → blocked → testing → done
```

### Custom Fields

| Campo | Uso |
|-------|-----|
| **Fibonacci** | Estimativa de complexidade (1, 2, 3, 5, 8, 13) |
| **Sprint** | Sprint atual (Sprint 1-5) |
| **GitHub Branch** | Nome da branch (preenchido automaticamente) |
| **GitHub PR** | URL do PR (preenchido automaticamente) |

## Git

### Branches

```
main (producao)
  ↑ merge
develop (staging)
  ↑ squash merge
feature/TASKID-descricao (trabalho)
```

### Commits

Formato: [Conventional Commits](https://www.conventionalcommits.org/)

```bash
feat: adiciona endpoint de login #abc123
fix: corrige validacao de email #abc456
chore: atualiza dependencias
docs: documenta API de usuarios
refactor: simplifica middleware de auth
```

### Pull Requests

- Base: **`develop`** (nunca direto para `main`)
- Titulo: `tipo: descricao #TASKID`
- Merge: **Squash and Merge**
- Requisitos: CI verde + CodeRabbit + 1 approval

## Variaveis de Ambiente

```bash
# .env (nao committar!)
CLICKUP_API_KEY=pk_...          # Token da API ClickUp
CLICKUP_API_TOKEN=pk_...        # Alias (mesmo valor)
CLICKUP_TEAM_ID=8403150
CLICKUP_SPACE_ID=55147424
CLICKUP_FOLDER_IA_ID=901312686022
CLICKUP_DEFAULT_LIST_ID=901325201581
```

## Tecnologias

| Ferramenta | Uso |
|-----------|-----|
| **ClickUp** | Gestao de projetos e tarefas |
| **GitHub** | Codigo, PRs, CI/CD |
| **CodeRabbit** | Review automatico de codigo (PT-BR) |
| **Claude Code** | IDE com agentes IA |
| **GitHub Actions** | CI (lint + test + build) + Dashboard deploy |
| **Beads + bv** | Issue tracking local + dashboard visual |
| **Docker/Codespaces** | Ambiente de dev reproduzivel |

## Documentacao

| Documento | Conteudo |
|-----------|---------|
| [`fluxo-trabalho-scrum/01-guia-rapido.md`](fluxo-trabalho-scrum/01-guia-rapido.md) | Cheat sheet para o dia a dia |
| [`fluxo-trabalho-scrum/02-workflow-completo.md`](fluxo-trabalho-scrum/02-workflow-completo.md) | Workflow detalhado passo a passo |
| [`fluxo-trabalho-scrum/03-ids-configuracao.md`](fluxo-trabalho-scrum/03-ids-configuracao.md) | IDs, API, configuracao tecnica |

## Regras

1. **Nunca** commit direto em `main` ou `develop`
2. **Sempre** branch `feature/TASKID-descricao`
3. **Sempre** `#TASKID` nos commits
4. **Sempre** mover status no ClickUp conforme progresso
5. **Sempre** preencher Sprint e Fibonacci nas tasks
6. PRs precisam: CI verde + CodeRabbit + 1 approval humano
