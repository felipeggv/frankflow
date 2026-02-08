# Workflow Completo - Scrum + ClickUp + GitHub

## Visao Geral

```
ClickUp (gestao)  →  GitHub (codigo)  →  CodeRabbit (review)  →  Vercel (deploy)
   Projetos           Branches + PRs       Review automatico       Staging/Prod
   Sprints (campo)    CI/CD                Em portugues            Automatico
   Dashboard          Branch protection    Qualidade
```

---

## Estrutura ClickUp: Projeto = List

```
[Area] IA (folder)
│
├── Backlog Dev                    ← intake geral
│   └── tasks sem projeto definido
│
├── [Projeto] Atendimento IA       ← TUDO do projeto dentro
│   ├── task: Criar API chatbot        (Sprint 1, Fibonacci 5, doing)
│   ├── task: Integrar WhatsApp        (Sprint 1, Fibonacci 8, ready)
│   ├── task: Dashboard metricas       (Sprint 2, Fibonacci 3, backlog)
│   └── ...
│
└── [Projeto] NutrIA               ← outro projeto
    ├── task: Setup banco de dados     (Sprint 1, Fibonacci 3, done)
    └── ...
```

**Regra:** cada novo projeto vira uma List nova dentro de [Area] IA.
**Sprints** sao organizadas pelo campo "Sprint" em cada task.
**Board View** mostra o kanban; use **Filter > Sprint = X** para ver uma sprint.

---

## Criar Novo Projeto

### Via Claude Code (recomendado)

```
/project:clickup-criar "Nome do Projeto"
```

Isso cria a List no ClickUp automaticamente e salva o estado em `.clickup/project.json`.

Depois, para popular com epics e tasks a partir da documentacao:

```
/project:clickup-popular
```

E para organizar a primeira sprint:

```
/project:clickup-sprint planejar
```

### Via ClickUp UI (manual)

1. Folder [Area] IA → **+ New List**
2. Nome: `[Projeto] Nome do Projeto`
3. A list herda automaticamente:
   - Status: backlog → ready → doing → in review → blocked → testing → done
   - Custom fields: Fibonacci, Sprint, GitHub Branch, GitHub PR
4. Criar tasks dentro dessa list
5. Preencher **Sprint** e **Fibonacci** em cada task
6. Configurar Board View: **+ Add View → Board → Group by Status**

---

## Ciclo Semanal

### Segunda-feira: Planning (~40 min)

**No ClickUp:**

1. **Revisar Backlog do Projeto**
   - Abrir list do projeto em [Area] IA
   - Filtrar tasks com status "backlog"
   - Ordenar por prioridade

2. **Estimar com Fibonacci**
   - Cada pessoa diz um numero: 1, 2, 3, 5, 8 ou 13
   - Se divergir, discutir e chegar num consenso
   - Preencher o campo "Fibonacci" na task

3. **Selecionar para Sprint**
   - Capacidade sugerida: 10-12 pontos por sprint (time de 2-3)
   - Preencher campo "Sprint" com o numero da sprint atual
   - Mover status para "ready"

4. **Atribuir**
   - Definir assignee em cada task

**Dica:** Se tiver tasks gerais no Backlog Dev, mova-as para a List do projeto primeiro.

---

### Terca a Quinta: Desenvolvimento

**Passo 1: Pegar task**
```
ClickUp: [Projeto] X → task → status "doing" (timer inicia automaticamente)
Anotar o ID da task (ex: #abc123)
```

**Passo 2: Criar branch**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/abc123-nome-da-task
```

**Passo 3: Registrar branch no ClickUp**
```
Task → campo "GitHub Branch" → preencher: feature/abc123-nome-da-task
```

**Passo 4: Desenvolver**
```bash
# Commits sempre referenciam o ID da task
git commit -m "feat(auth): implementa login social #abc123"
```

Ou com Claude Code:
```
/project:iniciar          # cria branch
"Implemente X conforme descrito na task"
/project:testar           # valida
/project:enviar           # cria PR automaticamente
```

**Passo 5: Push**
```bash
git push origin feature/abc123-nome-da-task
```

**Passo 6: Abrir Pull Request**
```
GitHub → New Pull Request
- Base: develop
- Compare: feature/abc123-nome-da-task
- Titulo: feat(auth): implementa login social #abc123
- Preencher template (link ClickUp, o que fez, como testar)
```

**Passo 7: Atualizar ClickUp**
```
Task → campo "GitHub PR" → colar URL do PR
Task → status "in review"
```

**Passo 8: Review**
```
- CodeRabbit revisa automaticamente (em portugues)
- CI roda: lint, testes, build
- Se CodeRabbit pedir mudancas: corrigir e push
  (ou /project:corrigir no Claude Code)
- Colega aprova o PR
```

**Passo 9: Merge**
```
GitHub: Squash and Merge → Delete branch
ClickUp: task → status "done"
Deploy automatico em staging (Vercel)
```

---

### Sexta-feira: Fechamento (~30 min)

**Review (10 min)**
- No projeto, filtrar: Sprint = atual, Status = done
- Cada pessoa demonstra o que fez (em staging)

**Retrospectiva (10 min)**
- O que funcionou?
- O que travou?
- Criar tasks de melhoria no Backlog do projeto se necessario

**Velocidade (10 min)**
- Somar Fibonacci das tasks "done" da sprint
- Anotar nos comentarios da list ou em uma task de controle
- Comparar com sprints anteriores

---

## Daily Assincrona

Nao precisa de call. Postar no ClickUp Chat ou nos comments da task:

```
Ontem: [o que fiz]
Hoje: [o que vou fazer]
Travou: [algum bloqueio? se nao, "nada"]
```

---

## Visualizacoes Uteis no Board View

### Ver Sprint atual
Filter → Sprint = "Sprint 2" → Agora so ve tasks da sprint 2

### Ver todas as tasks de um assignee
Filter → Assignee = "Fulano"

### Ver tasks bloqueadas
Filter → Status = "blocked"

### Agrupar por Sprint (visao geral)
Group by → Sprint → Ve todas as sprints lado a lado

---

## O Que Acontece Automaticamente

| Evento | Automacao |
|--------|-----------|
| Task → "doing" | Time tracking inicia |
| Task → "in review" | Time tracking pausa |
| Task → "done" | Time tracking para |
| PR aberto com #TASKID | Linkado na task do ClickUp |
| PR aberto | CI roda (lint, testes, build) |
| PR aberto | CodeRabbit faz review |
| PR mergeado em develop | Vercel faz deploy staging |
| develop mergeado em main | Vercel faz deploy producao |

---

## Resolucao de Problemas

### "CI falhou no PR"
```bash
git add . && git commit -m "fix: corrige lint #abc123" && git push
```
Ou: `/project:testar` no Claude Code

### "CodeRabbit pediu mudancas"
```
/project:corrigir
```
Ou leia os comentarios, corrija manualmente, e faca push.

### "Meu PR tem conflitos"
```bash
git checkout develop
git pull origin develop
git checkout feature/abc123-nome
git merge develop
# resolver conflitos
git add . && git commit -m "merge: resolve conflitos com develop"
git push
```

### "Nao sei em que branch estou"
```bash
git branch        # mostra branch atual
git status        # mostra estado dos arquivos
```
Ou: `/project:status` no Claude Code

### "Quero desfazer o ultimo commit"
```bash
git reset --soft HEAD~1   # desfaz commit, mantém arquivos
```

---

## Regras do Time

1. **Nunca** commit direto em `main` ou `develop`
2. **Sempre** trabalhar em branch `feature/`
3. **Sempre** referenciar #TASKID nos commits e PRs
4. **Sempre** preencher os campos GitHub Branch e GitHub PR no ClickUp
5. **Sempre** mover o status da task conforme progresso
6. **Sempre** preencher Sprint e Fibonacci nas tasks
7. PRs precisam de CI verde + review aprovado para merge
8. Squash and Merge como padrao (historico limpo)
