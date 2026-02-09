# Referência Completa - Comandos Claude Code

Todos os comandos `/project:*` disponíveis no workflow.

---

## 📋 Índice

- [Setup do Projeto](#setup-do-projeto)
- [Desenvolvimento Diário](#desenvolvimento-diário)
- [Validação e Qualidade](#validação-e-qualidade)
- [Integração ClickUp](#integração-clickup)
- [Troubleshooting](#troubleshooting)

---

## Setup do Projeto

### `/project:clickup-criar "Nome do Projeto"`

**O que faz**:
Cria um novo projeto (List) no ClickUp dentro da pasta [Area] IA.

**Uso**:
```bash
/project:clickup-criar "Atendimento IA"
```

**O que acontece**:
1. Cria List no ClickUp com nome `[Projeto] Atendimento IA`
2. Herda automaticamente:
   - Status flow: backlog → ready → doing → in review → blocked → testing → done
   - Custom fields: Fibonacci, Sprint, GitHub Branch, GitHub PR
3. Salva estado em `.clickup/project.json`

**Quando usar**: Uma vez por projeto, no início.

---

### `/project:clickup-popular`

**O que faz**:
Lê a documentação do projeto (PRD, epics shardados) e cria tasks no ClickUp.

**Pré-requisitos**:
- Projeto já criado com `/project:clickup-criar`
- Documentação em `docs/prd/` e `docs/epics/`

**Uso**:
```bash
/project:clickup-popular
```

**O que acontece**:
1. Lê arquivos em `docs/prd/*.md` e `docs/epics/*.md`
2. Extrai epics e user stories
3. Cria tasks no ClickUp para cada story
4. Adiciona descrição, critérios de aceitação, checklist

**Quando usar**: Após criar PRD e epics, antes da primeira sprint.

---

### `/project:clickup-sprint planejar`

**O que faz**:
Ajuda a organizar tasks em sprints.

**Uso**:
```bash
/project:clickup-sprint planejar
```

**O que acontece**:
1. Lista tasks em "backlog" ou "ready"
2. Sugere distribuição em sprints
3. Calcula capacity (10-12 pontos/sprint recomendado)
4. Atualiza campo "Sprint" nas tasks

**Quando usar**: Durante planning, para organizar a próxima sprint.

---

### `/project:clickup-sync`

**O que faz**:
Sincroniza estado entre Git, GitHub e ClickUp.

**Uso**:
```bash
/project:clickup-sync
```

**O que mostra**:
- Tasks da sprint atual
- Status de cada task
- GitHub branches associadas
- PRs abertos
- Progresso da sprint (pontos completed/total)

**Quando usar**:
- Início do dia
- Antes de planning
- Quando quiser ver o panorama geral

---

## Desenvolvimento Diário

### `/project:iniciar TASKID`

**O que faz**:
Inicia trabalho em uma task do ClickUp.

**Uso**:
```bash
/project:iniciar abc123
```

**O que acontece**:
1. ✅ Fetcha task do ClickUp
2. ✅ Valida status (deve ser "backlog" ou "ready")
3. ✅ Verifica se está em `develop`
4. ✅ Pull latest `develop`
5. ✅ Cria branch `feature/abc123-descricao`
   - Descrição extraída do título da task
   - Formato kebab-case automático
6. ✅ Atualiza ClickUp:
   - Status → "doing"
   - Campo "GitHub Branch" → nome da branch
7. ✅ Mostra task details e checklist

**Validações**:
- 🚫 Task não existe → Erro
- 🚫 Task já em "doing" → Pergunta se quer switch para branch existente
- 🚫 Não está em develop → Orienta a fazer checkout

**Exemplo output**:
```
🔍 Fetching task from ClickUp...
✅ Task found: "Implement user login"

📊 Task Details:
   ID: abc123
   Status: ready
   Sprint: Sprint 2
   Estimation: 5 points

🌳 Creating branch...
✅ Branch created: feature/abc123-implement-user-login

📝 ClickUp Updated:
   Status: ready → doing
   GitHub Branch: feature/abc123-implement-user-login

🎯 Next Steps:
   1. Start coding
   2. Commit often: /project:commit
   3. When done: /project:enviar
```

---

### `/project:commit [mensagem]`

**O que faz**:
Commita com validações automáticas de workflow.

**Uso**:
```bash
# Modo interativo (recomendado)
git add .
/project:commit

# Com mensagem pré-escrita
/project:commit "feat: add user authentication #abc123"

# Auto-gera mensagem
/project:commit --auto
```

**Validações BLOCKING** 🚫:
1. **Protected Branch**: Bloqueia commit em `main`/`develop`
2. **Conventional Format**: Valida `tipo: descrição #TASKID`
3. **Task ID**: Garante presença de `#TASKID`
4. **Sensitive Data**: Bloqueia arquivos `.env`, keys, secrets
5. **File Size**: Bloqueia arquivos >10MB

**Validações WARNING** ⚠️:
1. **console.log**: Avisa sobre logs em produção
2. **debugger**: Avisa sobre debugger statements
3. **TODO/FIXME**: Avisa sobre novos TODOs

**Auto-Fix**:
- Reformata mensagem para Conventional Commits
- Adiciona task ID se faltando (extrai da branch)
- Corrige capitalização

**Exemplo output**:
```
📝 Files to be committed:
M  src/auth/login.ts
M  tests/auth/login.test.ts

✅ All validations passed

💡 Suggested message:
   feat: update login #abc123

Edit message or press Enter to accept:
> feat: add JWT authentication to login #abc123

✅ Commit successful: a1b2c3d
   feat: add JWT authentication to login #abc123

📊 Next steps:
   - Continue coding: make more commits
   - Ready for review: /project:enviar
```

**Exemplo BLOCKED**:
```
❌ BLOCKED: You are on a protected branch 'main'

Protected branches: main, develop

🔧 Create a feature branch first:
   git checkout -b feature/TASKID-description

Example: git checkout -b feature/abc123-add-login
```

---

### `/project:testar [tipo]`

**O que faz**:
Roda todos os checks de CI/CD localmente.

**Uso**:
```bash
# Rodar tudo
/project:testar

# Rodar específico
/project:testar lint
/project:testar test
/project:testar build

# Watch mode
/project:testar --watch
```

**O que roda** (em sequência):
1. **Linting** → `npm run lint`
2. **Type Checking** → `npm run typecheck` (se TypeScript)
3. **Tests** → `npm test`
4. **Build** → `npm run build`

**Output**:
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Running Test Suite
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1️⃣ Linting...
✅ No linting errors (0.8s)

2️⃣ Type Checking...
✅ No type errors (1.2s)

3️⃣ Unit Tests...
✅ 48 tests passed (3.4s)
   Coverage: 87%

4️⃣ Build...
✅ Build successful (5.1s)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ All checks passed!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total time: 10.5s

🎯 Next: /project:enviar (create PR)
```

**Se falhar**:
```
❌ Test failed: 3 tests failing

Failed tests:
  - src/auth/login.test.ts:45 - should validate email
  - src/auth/login.test.ts:67 - should handle errors
  - src/utils/validator.test.ts:12 - should sanitize input

Fix tests and run again.
```

---

## Validação e Qualidade

### `/project:validar [--fix]`

**O que faz**:
Pre-flight check completo antes de criar PR.

**Uso**:
```bash
# Rodar validações
/project:validar

# Verbose (mostrar todos os checks)
/project:validar --verbose

# Auto-fix issues
/project:validar --fix
```

**26 Validações em 5 Grupos**:

#### 1. Git Workflow (7 checks)
- [ ] Não está em branch protegida
- [ ] Nome de branch segue convenção
- [ ] Branch up-to-date com develop
- [ ] Todos os commits Conventional
- [ ] Todos os commits têm task ID
- [ ] Sem uncommitted changes
- [ ] Sem merge conflicts

#### 2. ClickUp Sync (6 checks)
- [ ] Task existe
- [ ] Status "doing" ou "in review"
- [ ] Campo "GitHub Branch" preenchido
- [ ] Campo "Sprint" definido
- [ ] Campo "Fibonacci" definido
- [ ] Task atribuída

#### 3. CI/CD Checks (4 checks)
- [ ] Lint passing
- [ ] Type check passing
- [ ] Tests passing
- [ ] Build succeeds

#### 4. Code Quality (5 checks)
- [ ] No console.log em produção
- [ ] No debugger statements
- [ ] No arquivos grandes (>10MB)
- [ ] Coverage adequado (>80%)
- [ ] No security vulnerabilities

#### 5. PR Readiness (4 checks)
- [ ] Tem commits
- [ ] Branch name matches task
- [ ] Atomic changes (<20 files)
- [ ] Documentation updated

**Output SUCCESS**:
```
╭─────────────────────────────────────────╮
│  ✅ Pre-Flight Validation: PASSED       │
╰─────────────────────────────────────────╯

Git Workflow       ✅ (7/7)
ClickUp Sync       ✅ (6/6)
CI/CD Checks       ✅ (4/4)
Code Quality       ✅ (5/5)
PR Readiness       ✅ (4/4)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 Ready to create PR!

Next steps:
  /project:enviar  # Create Pull Request
```

**Output WARNINGS**:
```
╭─────────────────────────────────────────╮
│  ⚠️  Pre-Flight Validation: WARNINGS     │
╰─────────────────────────────────────────╯

Git Workflow       ✅ (7/7)
ClickUp Sync       ⚠️  (5/6)
  └─ Sprint field not set
CI/CD Checks       ✅ (4/4)
Code Quality       ⚠️  (4/5)
  └─ 3 console.log in production code
PR Readiness       ✅ (4/4)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️  Can proceed but address warnings

Auto-fix available:
  /project:validar --fix

Continue to PR? [y/N]
```

**Output FAILED**:
```
╭─────────────────────────────────────────╮
│  ❌ Pre-Flight Validation: FAILED        │
╰─────────────────────────────────────────╯

Git Workflow       ❌ (5/7)
  ✗ Branch 3 commits behind develop
  ✗ 2 commits don't follow Conventional Commits
CI/CD Checks       ❌ (2/4)
  ✗ Tests failing (3 tests)
  ✗ Build failed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

❌ NOT ready for PR - fix issues first

Required actions:
  1. git pull origin develop
  2. Fix commit messages (git rebase -i)
  3. npm test (fix failing tests)
```

---

### `/project:enviar`

**O que faz**:
Cria Pull Request e atualiza ClickUp.

**Uso**:
```bash
/project:enviar
```

**O que acontece**:
1. ✅ Roda `/project:validar` automaticamente
2. ✅ Push branch para remote
3. ✅ Cria PR com template
4. ✅ Auto-assign reviewers:
   - Backend changes → @backend-team
   - Frontend changes → @frontend-team
   - Infra changes → @devops-team
   - Sempre → CodeRabbit
5. ✅ Atualiza ClickUp:
   - Status → "in review"
   - Campo "GitHub PR" → URL do PR
   - Adiciona comment com link do PR
6. ✅ Mostra próximos passos

**PR Template Auto-Gerado**:
```markdown
## Summary
[1-2 sentence summary from commits]

## Changes
- [Extracted from commit messages]
- [...]

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests passing
- [ ] Manual testing performed

## ClickUp Task
Task: #abc123 - [Task Title](https://app.clickup.com/t/abc123)

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] CI passing

🤖 Generated with Claude Code
```

**Output**:
```
🔍 Running pre-flight validations...
✅ All checks passed

📤 Pushing to remote...
✅ Pushed feature/abc123-user-login

🔗 Creating Pull Request...
✅ PR created: https://github.com/org/repo/pull/456

👥 Assigning reviewers...
✅ Reviewers assigned: @backend-team, coderabbitai

📝 Updating ClickUp...
✅ Status: doing → in review
✅ GitHub PR field updated

🎯 Next Steps:
   - Wait for reviews
   - Address feedback: /project:corrigir
   - Check status: gh pr view
```

**Se falhar validação**:
Mostra os erros do `/project:validar` e bloqueia PR.

---

### `/project:corrigir`

**O que faz**:
Lê feedback do PR e guia correções.

**Uso**:
```bash
/project:corrigir
```

**O que acontece**:
1. ✅ Fetcha review comments
2. ✅ Fetcha CodeRabbit suggestions
3. ✅ Categoriza:
   - 🔴 Critical (must fix)
   - 🟡 Important (should fix)
   - 🟢 Nice-to-have (optional)
4. ✅ Mostra cada comment com contexto
5. ✅ Aplica auto-fixes quando possível
6. ✅ Guia fixes manuais
7. ✅ Commita correções
8. ✅ Re-request reviews

**Output**:
```
🔍 Fetching PR feedback...

📝 Review Comments (3):

1. @reviewer1 (critical):
   "Add input validation for email field"
   File: src/auth/login.ts:45

   🔧 Suggested fix:
   Add: if (!isValidEmail(email)) throw new Error(...)

   Apply fix? [Y/n]

2. CodeRabbit (suggestion):
   "Extract magic number to constant"
   File: src/utils/validator.ts:12

   🔧 Auto-fix available

   Apply? [Y/n]

3. @reviewer2 (nice-to-have):
   "Consider adding JSDoc"
   File: src/auth/login.ts:23

   Fix now? [y/N]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ All critical feedback addressed

Committing fixes...
✅ Committed: fix: address PR feedback #abc123

Re-requesting reviews...
✅ Reviews re-requested

🎯 Next: Wait for re-approval
```

---

### `/project:status`

**O que faz**:
Dashboard completo de Git + ClickUp + PR + Sprint.

**Uso**:
```bash
/project:status
```

**Output**:
```
╭─────────────────────────────────────────────╮
│  📊 Project Status Dashboard                │
╰─────────────────────────────────────────────╯

🎯 Current Task
   #abc123: Implement user login
   Status: in review
   Sprint: Sprint 2 (5 points)
   Assigned to: @developer

📂 Git Context
   Branch: feature/abc123-user-login
   Commits: 5 ahead of develop, 0 behind
   Changes: 12 files (+456/-123 lines)
   Uncommitted: None (clean ✓)

🔗 GitHub PR
   PR: #456 (in review)
   Created: 2 hours ago
   Updated: 30 minutes ago

   Checks:
   ✅ Lint
   ✅ Tests (98% coverage)
   ✅ Build
   ✅ CodeRabbit approved

   Reviews:
   ✅ @reviewer1 approved
   ⏳ @reviewer2 pending

   Status: Ready to merge ✓

📈 Sprint 2 Progress
   Duration: Feb 1-14 (Day 8/14)
   Completed: 12/20 points (60%)
   Remaining: 4 tasks
   Velocity: 1.5 pts/day
   Projected: On track ✓

📋 Team Activity (today)
   - 3 PRs merged
   - 2 PRs in review
   - 5 tasks in progress

⚡ Next Action
   → Merge PR (all checks passed)
   → gh pr merge --squash --delete-branch
```

---

### `/project:checklist`

**O que faz**:
Guia inteligente que mostra a próxima ação recomendada.

**Uso**:
```bash
/project:checklist
```

**Analisa**:
- Git state (branch, commits, changes)
- ClickUp task status
- PR state (se existe)
- CI checks
- Reviews

**Output Examples**:

**Caso 1: Nenhuma task ativa**
```
📋 Workflow Checklist

Current Status: No active task

Next Action: Start a task
  /project:iniciar TASKID

Available tasks in Sprint 2:
  1. #abc123 - Implement user login (5 pts)
  2. #def456 - Add CSV export (3 pts)
  3. #ghi789 - Fix validation bug (2 pts)
```

**Caso 2: Trabalhando em task**
```
📋 Workflow Checklist

Current Task: #abc123 - Implement user login
Branch: feature/abc123-user-login
Status: doing

Progress:
  ✅ Branch created
  ✅ 3 commits made
  ⏳ No PR yet

Next Action: Continue coding or create PR
  - Keep working: /project:commit
  - Ready for review: /project:enviar
```

**Caso 3: PR open**
```
📋 Workflow Checklist

Current Task: #abc123 - Implement user login
PR: #456 (in review)
Status: in review

PR Checks:
  ✅ CI passed
  ✅ CodeRabbit approved
  ⏳ Awaiting 1 approval

Next Action: Wait for review or address feedback
  - Check PR: gh pr view
  - Address feedback: /project:corrigir
```

**Caso 4: Ready to merge**
```
📋 Workflow Checklist

Current Task: #abc123 - Implement user login
PR: #456 (approved ✅)
Status: in review

All checks passed! ✅
  ✅ 1 approval
  ✅ CI passed
  ✅ CodeRabbit approved

Next Action: Merge PR
  gh pr merge --squash --delete-branch

After merge:
  /project:status  # Pick next task
```

---

## Integração ClickUp

Veja seção [Setup do Projeto](#setup-do-projeto) acima.

---

## Troubleshooting

### Comandos Git de Emergência

Ver: `.claude/workflows/emergency-rollback.md`

Casos cobertos:
- Commit na branch errada
- Commit com mensagem errada
- Committed sensitive data
- Need to undo commit
- Merge conflict disaster
- Deleted branch accidentally
- Force-pushed by mistake
- PR merged but breaks production
- Lost uncommitted work
- Accidentally deleted files

---

## Referência Rápida

### Fluxo Típico

```bash
/project:iniciar abc123     # Começar
# ... código ...
git add .
/project:commit             # Commit com validação
/project:testar             # Testar
/project:validar            # Pre-flight
/project:enviar             # PR
# ... review ...
/project:corrigir           # Se houver feedback
```

### Comandos de Informação

```bash
/project:status             # Dashboard
/project:checklist          # Próxima ação
/project:clickup-sync       # Sync ClickUp
```

### Comandos de Setup

```bash
/project:clickup-criar "Nome"
/project:clickup-popular
/project:clickup-sprint planejar
```

---

## Configuração

### Variáveis de Ambiente

Arquivo `.env` na raiz:

```bash
# ClickUp API
CLICKUP_API_KEY=pk_...
CLICKUP_TEAM_ID=8403150
CLICKUP_SPACE_ID=55147424
CLICKUP_FOLDER_IA_ID=901312686022

# GitHub (opcional, se não usar gh CLI)
GITHUB_TOKEN=ghp_...
```

### Custom Field IDs

Ver: `fluxo-trabalho-scrum/03-ids-configuracao.md`

---

## Arquitetura de Enforcement

### Rules (`.claude/rules/`)
- `git-workflow.md` - Validações Git
- `clickup-workflow.md` - Sync ClickUp
- `pr-workflow.md` - PR requirements
- `commit-workflow.md` - Commit standards
- `branch-workflow.md` - Branch naming

### Skills (`.claude/skills/`)
Cada comando `/project:*` é implementado como skill.

### Workflows (`.claude/workflows/`)
Decision trees para fluxos complexos:
- `start-task.md`
- `finish-task.md`
- `create-pr.md`
- `fix-review.md`
- `emergency-rollback.md`

---

**Última Atualização**: 2026-02-08
**Versão**: 2.0 (com Workflow Enforcement System)
