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

## Fluxo Completo (Com Validações Automáticas)

### 1. Começar Task
```bash
/project:iniciar TASKID
```

**O que acontece**:
- ✅ Valida que task existe no ClickUp
- ✅ Cria branch `feature/TASKID-descricao`
- ✅ Atualiza ClickUp → status "doing"
- ✅ Preenche campo "GitHub Branch"

---

### 2. Desenvolver
```bash
# Escreva o código
# Claude Code pode ajudar: "Implemente X conforme a task"
```

---

### 3. Commitar (Com Validação)
```bash
git add .
/project:commit
```

**O que acontece**:
- 🚫 Bloqueia se estiver em `main`/`develop`
- 🚫 Bloqueia se detectar arquivos `.env` ou secrets
- ✅ Valida formato Conventional Commits
- ✅ Auto-adiciona task ID se estiver faltando
- ⚠️ Avisa sobre `console.log` em produção
- ✅ Commita e atualiza ClickUp

**Formato esperado**: `tipo: descrição #TASKID`

---

### 4. Testar
```bash
/project:testar
```

**O que roda**:
- ✅ Linting
- ✅ Type checking
- ✅ Testes
- ✅ Build

---

### 5. Validar Antes de PR
```bash
/project:validar
```

**Pre-flight checks**:
- ✅ Git workflow (7 checks)
- ✅ ClickUp sync (6 checks)
- ✅ CI/CD (4 checks)
- ✅ Code quality (5 checks)
- ✅ PR readiness (4 checks)

Se tudo passar → pode criar PR!

---

### 6. Criar PR
```bash
/project:enviar
```

**O que acontece**:
- ✅ Roda `/project:validar` automaticamente
- ✅ Push para remote
- ✅ Cria PR com template
- ✅ Assign reviewers (CodeRabbit + time)
- ✅ Atualiza ClickUp → status "in review"
- ✅ Preenche campo "GitHub PR"

---

### 7. Se Houver Feedback
```bash
/project:corrigir
```

**O que faz**:
- ✅ Lê comentários do PR
- ✅ Lê sugestões do CodeRabbit
- ✅ Categoriza (crítico/importante/nice-to-have)
- ✅ Guia você através das correções
- ✅ Commita e re-request review

---

### 8. Acompanhar Status
```bash
/project:status
```

**Dashboard mostra**:
- 📊 Task atual + ClickUp status
- 📂 Git (branch, commits, changes)
- 🔗 PR (reviews, CI, checks)
- 📈 Sprint (progresso, velocity)
- ⚡ Próxima ação recomendada

---

### 9. Próxima Ação?
```bash
/project:checklist
```

**Guia inteligente**:
- Analisa estado atual (Git + ClickUp + PR)
- Recomenda próximo passo
- Mostra comando exato para executar

---

## Comandos Rápidos

### Setup (uma vez por projeto)
```bash
/project:clickup-criar "Nome"      # Criar projeto
/project:clickup-popular           # Popular com tasks
/project:clickup-sprint planejar   # Organizar sprint
```

### Desenvolvimento (diário)
```bash
/project:iniciar TASKID           # Começar task
/project:commit                   # Commit com validação
/project:testar                   # Rodar testes
/project:validar                  # Pre-flight check
/project:enviar                   # Criar PR
/project:corrigir                 # Fix feedback
/project:status                   # Dashboard
/project:checklist                # Próxima ação
```

### Sync ClickUp
```bash
/project:clickup-sync             # Sincronizar estado
```

---

## Atalhos Git (Se Preferir Manual)

| Comando | Quando usar |
|---------|-------------|
| `git checkout develop && git pull` | Começar o dia |
| `git checkout -b feature/TASKID-nome` | Nova task (ou use `/project:iniciar`) |
| `git add .` | Stagear arquivos |
| `git status` | Ver situação |
| `git push origin feature/TASKID-nome` | Enviar (ou use `/project:enviar`) |

**⚠️ Mas use os comandos `/project:*` quando possível** - eles validam e atualizam ClickUp automaticamente!

---

## Conventional Commits

| Prefixo | Quando usar | Exemplo |
|---------|-------------|---------|
| `feat:` | Nova funcionalidade | `feat: adiciona login #abc123` |
| `fix:` | Correção de bug | `fix: corrige validação email #abc123` |
| `chore:` | Manutenção | `chore: atualiza dependências #abc123` |
| `docs:` | Documentação | `docs: atualiza README #abc123` |
| `refactor:` | Refatoração | `refactor: simplifica API #abc123` |
| `test:` | Testes | `test: adiciona testes login #abc123` |
| `perf:` | Performance | `perf: otimiza query #abc123` |

**Dica**: `/project:commit` valida o formato automaticamente!

---

## Status no ClickUp

```
backlog → ready → doing → in review → testing → done
                     ↓
                  blocked
```

| Status | Significado | Atualiza Quando |
|--------|-------------|-----------------|
| backlog | Esperando priorização | Manual (planning) |
| ready | Pronta para ser pega | Manual (planning) |
| doing | Alguém está trabalhando | `/project:iniciar` |
| in review | PR aberto, aguardando review | `/project:enviar` |
| blocked | Travada por dependência | Manual |
| testing | Em teste/QA | Manual |
| done | Concluída e mergeada | Após merge do PR |

---

## Custom Fields no ClickUp

| Campo | O que preencher | Quando | Auto? |
|-------|-----------------|--------|-------|
| **Fibonacci** | Estimativa (1,2,3,5,8,13) | Planning | ❌ Manual |
| **Sprint** | Sprint 1, 2, 3... | Planning | ❌ Manual |
| **GitHub Branch** | feature/TASKID-nome | Ao iniciar task | ✅ `/project:iniciar` |
| **GitHub PR** | URL do PR | Ao criar PR | ✅ `/project:enviar` |

---

## Validações Automáticas

### 🚫 BLOQUEIAM Commit/PR

- Commit em `main` ou `develop`
- Formato de commit errado
- Commit sem task ID
- Arquivos `.env` ou secrets
- Testes falhando
- Build quebrado
- PR para `main` em vez de `develop`

### ⚠️ AVISAM (mas permitem)

- Branch desatualizada com `develop`
- `console.log` em código de produção
- Arquivos grandes (>10MB)
- Sprint não definido
- Fibonacci não definido
- Coverage baixo (<80%)

---

## Dicas

### ✅ Use os comandos `/project:*`
Eles validam tudo automaticamente e mantêm ClickUp sincronizado.

### ✅ Sempre rode `/project:validar` antes de PR
Evita surpresas e PRs rejeitados.

### ✅ Use `/project:checklist` quando estiver perdido
Ele sempre sabe o próximo passo.

### ✅ Commits pequenos e frequentes
Melhor 5 commits de 20 linhas que 1 commit de 100 linhas.

### ✅ Referencie sempre o #TASKID
Permite rastreabilidade Git ↔ ClickUp.

---

## Troubleshooting Rápido

### "Não sei o que fazer agora"
```bash
/project:checklist
```

### "Esqueci de adicionar task ID no commit"
```bash
git commit --amend -m "feat: descrição #TASKID"
```

### "CI falhou"
```bash
/project:testar      # Roda local para ver o erro
# Corrige
git add .
/project:commit "fix: corrige CI #TASKID"
git push
```

### "Commitei na branch errada"
Ver: `.claude/workflows/emergency-rollback.md`

---

## Fluxo Visual

```
┌─────────────────┐
│ /project:iniciar│ → Cria branch + atualiza ClickUp
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Desenvolver   │ → Escrever código
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ /project:commit │ → Commit com validação
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ /project:testar │ → Rodar testes
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│/project:validar │ → Pre-flight check
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ /project:enviar │ → Criar PR + atualiza ClickUp
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Aguardar review │
└────────┬────────┘
         │
    ┌────┴─────┐
    │ Feedback?│
    └────┬─────┘
         │
    ┌────┴──────┐
    │    Sim    │  Não
    │           │
    ▼           ▼
┌────────┐  ┌────────┐
│Corrigir│  │ Merge! │
│(/proj: │  │ → Done │
│corrigir│  └────────┘
└────────┘
```

---

**Próximos passos**: Ver `02-workflow-completo.md` para detalhes ou `04-comandos-claude.md` para referência de todos os comandos.
