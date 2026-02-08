# Guia Rapido - Workflow Diario

## Setup Inicial do Projeto (uma vez)

Antes de comecar o desenvolvimento, configure o projeto no ClickUp:

```
/project:clickup-criar "Nome do Projeto"   # cria projeto (List) no ClickUp
```

Depois de gerar a documentacao (PRD, epics) via agentes AIOS:

```
/project:clickup-popular                    # cria epics + tasks no ClickUp
/project:clickup-sprint planejar            # organiza a primeira sprint
```

Para verificar progresso a qualquer momento:

```
/project:clickup-sync                       # sincroniza e mostra dashboard
```

---

## Estrutura ClickUp

```
[Area] IA
├── Backlog Dev               ← ideias soltas, sem projeto
├── [Projeto] Meu Projeto     ← List com TODAS as tasks do projeto
│   ├── task (Sprint 1, doing)
│   ├── task (Sprint 1, done)
│   ├── task (Sprint 2, backlog)
│   └── ...
└── [Projeto] Outro Projeto   ← outro projeto independente
```

**Cada List = um Projeto.** Use o campo "Sprint" para organizar sprints dentro do projeto.

---

## Branches

```
main (producao) ← develop (staging) ← feature/TASKID-nome (seu trabalho)
```

**Regras:** nunca commit direto em `main` ou `develop`. Sempre trabalhe em `feature/`.

---

## Fluxo em 6 Passos

### 1. Pegar a task
```
ClickUp → [Area] IA → [Projeto] X → sua task → mover para "doing"
```

### 2. Criar branch
```bash
git checkout develop
git pull origin develop
git checkout -b feature/TASKID-descricao-curta
```
Exemplo: `feature/abc123-api-login`

### 3. Desenvolver
Escreva o codigo ou use Claude Code:
```
/project:iniciar    # cria branch automaticamente
"Crie uma pagina de login com email e senha"
/project:testar     # roda testes
```

### 4. Commitar e enviar
```bash
git add .
git commit -m "feat: implementa login #TASKID"
git push origin feature/TASKID-descricao-curta
```
Ou com Claude Code: `/project:enviar`

### 5. Abrir PR
- GitHub → New Pull Request
- Base: `develop` ← Compare: sua branch
- Titulo: `feat: descricao #TASKID`
- Preencher template do PR
- ClickUp: mover task para "in review"

### 6. Merge
- CI passa (automatico)
- CodeRabbit revisa (automatico)
- Colega aprova
- Merge → ClickUp: mover para "done"

---

## Comandos Git Essenciais

| Comando | Quando usar |
|---------|-------------|
| `git checkout develop && git pull` | Comecar o dia |
| `git checkout -b feature/TASKID-nome` | Nova task |
| `git add . && git commit -m "feat: X #TASKID"` | Salvar trabalho |
| `git push origin feature/TASKID-nome` | Enviar pro GitHub |
| `git status` | Ver situacao |

---

## Conventional Commits

| Prefixo | Quando usar | Exemplo |
|---------|-------------|---------|
| `feat:` | Nova funcionalidade | `feat: adiciona login #abc123` |
| `fix:` | Correcao de bug | `fix: corrige validacao email #abc123` |
| `chore:` | Manutencao | `chore: atualiza dependencias` |
| `docs:` | Documentacao | `docs: atualiza README` |
| `refactor:` | Refatoracao | `refactor: simplifica API #abc123` |

---

## Status no ClickUp

```
backlog → ready → doing → in review → testing → done
```

| Status | Significado |
|--------|-------------|
| backlog | Esperando priorizacao |
| ready | Pronta para ser pega |
| doing | Alguem esta trabalhando |
| in review | PR aberto, aguardando review |
| blocked | Travada por dependencia |
| testing | Em teste/QA |
| done | Concluida e mergeada |

---

## Custom Fields no ClickUp

| Campo | O que preencher |
|-------|-----------------|
| **Fibonacci** | Estimativa de esforco (1, 2, 3, 5, 8, 13) |
| **Sprint** | Em qual sprint esta (Sprint 1, 2, 3...) |
| **GitHub Branch** | Nome da branch (feature/TASKID-nome) |
| **GitHub PR** | URL do Pull Request |

---

## Como ver apenas a Sprint atual

No Board View do projeto:
1. Clicar em **Filter**
2. Adicionar filtro: **Sprint** = "Sprint X"
3. Agora so aparecem as tasks da sprint selecionada

---

## Tags

| Tag | Cor | Quando usar |
|-----|-----|-------------|
| `feature` | Azul | Nova funcionalidade |
| `bug` | Vermelho | Correcao |
| `chore` | Cinza | Manutencao |
| `hotfix` | Laranja | Urgente em producao |
| `frontend` | Azul claro | Trabalho de front |
| `backend` | Marrom | Trabalho de back |
| `devops` | Preto | Infraestrutura |
