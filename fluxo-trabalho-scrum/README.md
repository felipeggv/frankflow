# Fluxo de Trabalho Scrum - Vitascience [Area] IA

Workflow integrado: **beads** (operacional) + **ClickUp** (visual) + **GitHub** + **Claude Code** + **CodeRabbit**

## Arquitetura de Duas Camadas

```
Devs/Agentes  -->  beads (bd CLI)  <--sync-->  ClickUp  <--  PMs/Stakeholders
                       |                           |
                   git-backed                visual dashboard
                  (operacional)             (sprints, estimativas)
```

- **beads** (`bd`) = camada operacional. Devs e agentes usam para criar, atualizar e fechar issues.
- **ClickUp** = camada visual. PMs e stakeholders acompanham progresso, sprints e estimativas.
- **`/project:beads-sync`** = sincronizacao bidirecional entre as duas camadas.

## Estrutura no ClickUp

```
[Area] IA (folder)
├── Backlog Dev               <- ideias e tasks sem projeto definido
├── [Projeto] Nome Projeto A  <- tudo do projeto A (tasks + sprints via campo)
├── [Projeto] Nome Projeto B  <- tudo do projeto B
└── ...
```

**Cada List = um Projeto.** Dentro do projeto, as Sprints sao controladas pelo campo "Sprint" nas tasks. O Board View agrupa por status; filtre por Sprint para ver a sprint atual.

## Documentos

| # | Arquivo | Conteudo |
|---|---------|----------|
| 1 | [Guia Rapido](01-guia-rapido.md) | Cheat sheet do dia a dia |
| 2 | [Workflow Completo](02-workflow-completo.md) | Passo a passo detalhado |
| 3 | [IDs e Configuracao](03-ids-configuracao.md) | IDs do ClickUp, campos, tags |
| 4 | [Comandos Claude](04-comandos-claude.md) | Referencia de comandos Claude Code |

## TL;DR - O Minimo Absoluto

### Com Claude Code (recomendado)

```
1. Ver tasks disponiveis     → /project:status ou bd ready
2. Pegar task                → /project:iniciar BEAD_ID
3. Desenvolver               → Claude guia com menus contextuais
4. Testar                    → /project:testar
5. Enviar PR                 → /project:enviar
6. Corrigir review           → /project:corrigir (se necessario)
7. Merge                     → Squash and Merge no GitHub
```

### Sem Claude Code (manual)

```
1. Pegar task no ClickUp (dentro do projeto) → mover para "doing"
2. Criar branch: feature/TASKID-descricao
3. Desenvolver
4. Abrir PR para develop com #TASKID no titulo
5. CodeRabbit revisa automaticamente
6. Merge → ClickUp mover para "done"
```

## Criar Novo Projeto

Para criar um novo projeto no ClickUp:
1. Folder [Area] IA → + New List
2. Nome: "[Projeto] Nome do Projeto"
3. Herda os status do folder (backlog → ready → doing → in review → testing → done)
4. Herda os custom fields (Fibonacci, Sprint, GitHub Branch, GitHub PR)
5. Criar as tasks do projeto dentro dessa list
6. Preencher campo "Sprint" em cada task para organizar por sprint

Ou via Claude Code:
```bash
/project:clickup-criar "Nome do Projeto"
/project:clickup-popular                    # Cria epics + tasks a partir de docs
/project:clickup-sprint planejar            # Organiza tasks em sprints
```

## Comandos Rapidos

| Comando | O que faz |
|---------|-----------|
| `bd ready` | Tasks prontas para trabalhar |
| `bd stats` | Estatisticas do projeto |
| `/project:status` | Dashboard unificado |
| `/project:triage` | Recomendacoes inteligentes |
| `/project:beads-sync` | Sync beads <-> ClickUp |

---

*Ultima atualizacao: 2026-02-11*
