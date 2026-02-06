# Fluxo de Trabalho Scrum - Vitascience [Area] IA

Workflow integrado: **ClickUp + GitHub + Claude Code + CodeRabbit**

## Estrutura no ClickUp

```
[Area] IA (folder)
├── Backlog Dev               ← ideias e tasks sem projeto definido
├── [Projeto] Nome Projeto A  ← tudo do projeto A (tasks + sprints via campo)
├── [Projeto] Nome Projeto B  ← tudo do projeto B
└── ...
```

**Cada List = um Projeto.** Dentro do projeto, as Sprints sao controladas pelo campo "Sprint" nas tasks. O Board View agrupa por status; filtre por Sprint para ver a sprint atual.

## Documentos

| # | Arquivo | Conteudo |
|---|---------|----------|
| 1 | [Guia Rapido](01-guia-rapido.md) | Cheat sheet do dia a dia |
| 2 | [Workflow Completo](02-workflow-completo.md) | Passo a passo detalhado |
| 3 | [IDs e Configuracao](03-ids-configuracao.md) | IDs do ClickUp, campos, tags |

## TL;DR - O Minimo Absoluto

```
1. Pegar task no ClickUp (dentro do projeto) → mover para "doing"
2. Criar branch: feature/TASKID-descricao
3. Desenvolver (ou usar Claude Code)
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
