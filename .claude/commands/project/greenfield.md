# /project:greenfield - Criar projeto do zero (greenfield)

## Descricao
Fluxo completo para iniciar um novo projeto: discovery, setup GitHub, PRD, arquitetura, sharding em epics, criacao de beads issues e sync opcional com ClickUp. Ao final, o projeto esta pronto para a primeira sprint.

## Parametro
$ARGUMENTS = nome do projeto (ex: "VitaOS", "Atendimento IA") ou vazio para modo interativo

## Fluxo

O fluxo tem 6 passos sequenciais. Cada passo gera artefatos (docs, configs, tasks) que alimentam o proximo. O comando e interativo — faz perguntas ao usuario em cada etapa para garantir alinhamento.

---

### Passo 1: Discovery

**Objetivo:** Entender o que sera construido.

1. **Coletar informacoes do projeto** (perguntar ao usuario):
   - Nome do projeto
   - Descricao em 1-2 frases (o que faz, para quem)
   - Problema que resolve
   - Usuarios-alvo (personas)
   - Escopo inicial (MVP): o que entra e o que NAO entra
   - Restricoes conhecidas (prazo, tecnologia, integracao)
   - Tem referencia visual ou produto similar? (opcional)

2. **Gerar `docs/project-brief.md`**:
   ```markdown
   # Project Brief: [Nome do Projeto]

   ## Visao Geral
   [descricao]

   ## Problema
   [problema que resolve]

   ## Usuarios-Alvo
   - Persona 1: [descricao]
   - Persona 2: [descricao]

   ## Escopo MVP
   ### Inclui
   - [feature 1]
   - [feature 2]

   ### Nao inclui (futuro)
   - [feature futura 1]

   ## Restricoes
   - [restricao 1]

   ## Referencias
   - [links ou produtos similares]
   ```

3. **Exibir resumo e pedir confirmacao** antes de prosseguir.

---

### Passo 2: GitHub Setup

**Objetivo:** Configurar repositorio, branches e CI.

1. **Verificar contexto atual** (perguntar ao usuario):
   - **Repo novo** ou **usar diretorio/repo atual**?
   - Se novo: nome do repo, organizacao (org/nome), publico ou privado?
   - Se existente: validar que e um repo git, verificar remote

2. **Se repo novo**, criar:
   ```bash
   gh repo create ORG/NOME --private --description "DESCRICAO"
   git init && git remote add origin URL
   ```

3. **Se repo existente**, validar:
   ```bash
   git remote -v  # verificar remote
   git branch -a  # verificar branches existentes
   ```
   - Se nao tem `develop`, criar:
     ```bash
     git checkout -b develop
     git push -u origin develop
     ```

4. **Configurar branches**:
   - Garantir que `main` e `develop` existem
   - Configurar `develop` como branch default de trabalho
   ```bash
   # Criar develop se nao existe
   git checkout -b develop 2>/dev/null || git checkout develop
   git push -u origin develop
   ```

5. **Perguntar sobre stack do projeto**:
   - **Backend**: NestJS / Express / Fastify / outro?
   - **Frontend**: Next.js / React SPA / Nuxt / nenhum (API only)?
   - **Monorepo** (turborepo/nx) ou **repo unico**?
   - **Banco**: PostgreSQL / MySQL / MongoDB?
   - **ORM**: Prisma / TypeORM / Drizzle?
   - **Auth**: JWT / OAuth / Session / Clerk / Auth0?
   - **Deploy**: Docker / Vercel / AWS / outro?
   - **Testes**: Jest / Vitest?

6. **Scaffold do projeto** baseado nas respostas:

   **Se NestJS (backend):**
   ```bash
   npx @nestjs/cli new NOME --package-manager npm --skip-git
   ```

   **Se Next.js (frontend):**
   ```bash
   npx create-next-app@latest NOME --typescript --tailwind --app --src-dir
   ```

   **Se monorepo:**
   ```bash
   npx create-turbo@latest
   ```

   Adaptar conforme as escolhas. O objetivo e ter uma estrutura funcional minima.

7. **Criar/atualizar arquivos de config**:
   - `.gitignore` (adaptar para stack escolhida)
   - `.env.example` (com variaveis necessarias)
   - `tsconfig.json` (se TypeScript)
   - `docker-compose.yml` (se Docker + banco)
   - `.eslintrc.js` / `.prettierrc` (linting)

8. **Criar `.github/`**:

   **`.github/workflows/ci.yml`** (adaptar para stack):
   ```yaml
   name: CI
   on:
     pull_request:
       branches: [develop, main]
   jobs:
     check:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run lint
         - run: npm test
         - run: npm run build
   ```

   **`.github/PULL_REQUEST_TEMPLATE.md`**:
   ```markdown
   ## Summary
   <!-- O que esse PR faz -->

   ## Changes
   -

   ## Testing
   - [ ] Testes unitarios adicionados/atualizados
   - [ ] Testado localmente

   ## ClickUp Task
   <!-- Link da task -->
   ```

   **`.github/CODEOWNERS`** (se org):
   ```
   * @org/dev-team
   ```

9. **Gerar `docs/architecture/github-flow.md`**:
   ```markdown
   # GitHub Flow - [Nome do Projeto]

   ## Repositorio
   - URL: https://github.com/ORG/NOME
   - Visibilidade: privado
   - Branch default: develop

   ## Estrategia de Branches
   main        ← producao (protegida, apenas via PR de release/)
   develop     ← integracao (protegida, apenas via PR de feature/)
   feature/    ← desenvolvimento (TASKID-descricao)
   bugfix/     ← correcoes (TASKID-descricao)
   hotfix/     ← producao urgente (TASKID-descricao)
   release/    ← preparacao de release (vX.Y.Z)

   ## Fluxo de Desenvolvimento
   1. /project:iniciar TASK_ID (cria branch de develop)
   2. Desenvolver + commitar (conventional commits)
   3. /project:testar (lint + test + build)
   4. /project:enviar (push + PR para develop)
   5. Review + CI + merge (squash and merge)
   6. Task move para "done" automaticamente

   ## CI/CD
   - Lint: npm run lint
   - Tests: npm test
   - Build: npm run build
   - Trigger: PRs para develop e main

   ## Stack
   - Backend: [escolha]
   - Frontend: [escolha]
   - Banco: [escolha]
   - ORM: [escolha]
   - Auth: [escolha]
   - Deploy: [escolha]
   ```

10. **Commit inicial**:
    ```bash
    git add -A
    git commit -m "chore: initial project setup #greenfield"
    git push -u origin develop
    ```

11. **Exibir resumo e pedir confirmacao**.

---

### Passo 3: PRD (Product Requirements Document)

**Objetivo:** Definir O QUE sera construido.

1. **Ler `docs/project-brief.md`** como base.

2. **Gerar `docs/prd.md`** com estrutura completa:
   ```markdown
   # PRD: [Nome do Projeto]

   ## 1. Visao Geral
   [do brief]

   ## 2. Objetivos
   - Objetivo 1 (mensuravel)
   - Objetivo 2 (mensuravel)

   ## 3. Personas
   ### Persona 1: [Nome]
   - Papel: [descricao]
   - Necessidades: [lista]
   - Dores: [lista]

   ## 4. Epics e Stories

   ### Epic 1: [Nome do Epic]
   Descricao do epic...

   #### Story 1.1: [Nome da Story]
   **Como** [persona] **quero** [acao] **para** [beneficio]

   **Acceptance Criteria:**
   - [ ] Criterio 1
   - [ ] Criterio 2

   **Estimativa:** X pontos

   #### Story 1.2: [Nome da Story]
   ...

   ### Epic 2: [Nome do Epic]
   ...

   ## 5. Requisitos Nao-Funcionais
   - Performance: [meta]
   - Seguranca: [requisitos]
   - Escalabilidade: [meta]
   - Acessibilidade: [nivel]

   ## 6. Fora de Escopo (MVP)
   - [item 1]
   - [item 2]

   ## 7. Metricas de Sucesso
   - KPI 1: [descricao e meta]
   - KPI 2: [descricao e meta]
   ```

3. **Exibir resumo dos epics** para o usuario validar:
   ```
   PRD gerado com:
     Epic 1: Autenticacao (4 stories, ~18 pts)
     Epic 2: Dashboard (5 stories, ~21 pts)
     Epic 3: API Core (3 stories, ~13 pts)
     ...
     Total: X stories, ~Y pontos

   Quer ajustar algo antes de continuar?
   ```

4. **Aplicar ajustes** se o usuario pedir, e salvar versao final.

---

### Passo 4: Arquitetura

**Objetivo:** Definir COMO sera construido.

1. **Ler** `docs/project-brief.md`, `docs/prd.md`, e `docs/architecture/github-flow.md`.

2. **Gerar `docs/architecture/stack.md`**:
   ```markdown
   # Arquitetura - [Nome do Projeto]

   ## Stack Tecnologico
   | Camada | Tecnologia | Justificativa |
   |--------|-----------|---------------|
   | Backend | NestJS | [motivo] |
   | Frontend | Next.js | [motivo] |
   | Banco | PostgreSQL | [motivo] |
   | ORM | Prisma | [motivo] |
   | Auth | JWT + Refresh | [motivo] |
   | Cache | Redis | [motivo] |
   | Queue | BullMQ | [motivo] |

   ## Estrutura de Pastas
   [arvore de diretorios com explicacao]

   ## Modulos Principais
   [diagrama de modulos e dependencias]

   ## Padroes
   - Repository Pattern
   - CQRS (se aplicavel)
   - Event-driven (se aplicavel)
   - Clean Architecture layers

   ## Integrações Externas
   - [servico 1]: [proposito]
   - [servico 2]: [proposito]
   ```

3. **Gerar `docs/architecture/database.md`**:
   ```markdown
   # Database Schema - [Nome do Projeto]

   ## Entidades Principais
   [diagrama ER em mermaid ou texto]

   ## Tabelas
   ### users
   | Coluna | Tipo | Descricao |
   |--------|------|-----------|
   | id | uuid | PK |
   | email | varchar(255) | Unique |
   ...

   ## Indices
   ## Migrations Strategy
   ## Seeds (dados iniciais)
   ```

4. **Gerar `docs/architecture/api.md`** (endpoints principais):
   ```markdown
   # API Design - [Nome do Projeto]

   ## Base URL
   `https://api.projeto.com/v1`

   ## Autenticacao
   Bearer token (JWT)

   ## Endpoints

   ### Auth
   POST /auth/login
   POST /auth/register
   POST /auth/refresh

   ### Users
   GET  /users/me
   PUT  /users/me
   ...
   ```

5. **Exibir resumo e pedir confirmacao**.

---

### Passo 5: Sharding (PRD → Epics + Beads)

**Objetivo:** Fragmentar o PRD em arquivos individuais por epic e criar beads issues.

1. **Ler `docs/prd.md`** e extrair cada epic.

2. **Para cada epic, criar `docs/prd/epic-N-nome.md`**:
   ```markdown
   # Epic N: [Nome do Epic]

   [Descricao geral do epic]

   ## Story N.1: [Nome da Story]

   **Como** [persona] **quero** [acao] **para** [beneficio]

   ### Acceptance Criteria
   - [ ] Criterio 1
   - [ ] Criterio 2
   - [ ] Criterio 3

   ### Estimativa: X pontos

   ### Notas tecnicas
   - [detalhe de implementacao relevante]

   ---

   ## Story N.2: [Nome da Story]
   ...
   ```

3. **Criar `docs/prd/index.md`** (indice):
   ```markdown
   # PRD - Indice de Epics

   | # | Epic | Stories | Pontos |
   |---|------|---------|--------|
   | 1 | [Autenticacao](epic-1-autenticacao.md) | 4 | 18 |
   | 2 | [Dashboard](epic-2-dashboard.md) | 5 | 21 |
   ...

   **Total:** X stories, Y pontos
   ```

4. **Validar estimativas Fibonacci** de cada story:
   - Toda story DEVE ter estimativa
   - Valores validos: 1, 2, 3, 5, 8, 13, 21
   - Se alguma story tem 21: sugerir dividir em stories menores

5. **Criar beads issues para cada epic e story**:

   Para cada epic:
   ```bash
   bd create --title="Epic N: Nome" --type=feature --priority=1 \
     --description="[descricao do epic]"
   ```

   Para cada story dentro do epic:
   ```bash
   bd create --title="N.M: Nome da Story" --type=task --priority=PRIORIDADE \
     --description="[acceptance criteria e notas]"
   ```

   Configurar dependencias entre stories:
   ```bash
   bd dep add $STORY_ID $EPIC_ID  # Story depende do epic
   bd dep add $STORY_B $STORY_A   # Story B depende de Story A (se sequencial)
   ```

   **Mapeamento de prioridade:**
   - Estimativa 1-2 → P3 (Low)
   - Estimativa 3-5 → P2 (Medium)
   - Estimativa 8 → P1 (High)
   - Estimativa 13-21 → P0 (Critical, considerar dividir)

6. **Exibir resumo**:
   ```
   Sharding concluido:
     docs/prd/epic-1-autenticacao.md (4 stories, 18 pts)
     docs/prd/epic-2-dashboard.md (5 stories, 21 pts)
     docs/prd/epic-3-api-core.md (3 stories, 13 pts)
     docs/prd/index.md (indice)

   Beads issues criados:
     3 epics + 12 stories = 15 issues
     Dependencias configuradas: 18 edges

   Total: 12 stories, 52 pontos
   ```

---

### Passo 6: Beads + ClickUp Setup

**Objetivo:** Verificar beads issues criados no Passo 5, gerar grafo de dependencias, e opcionalmente sync com ClickUp.

1. **Verificar beads issues** criados no Passo 5:
   ```bash
   bd stats
   bd list --json
   ```

2. **Gerar grafo de dependencias**:
   ```bash
   bv --export-graph .bv/project-graph.html
   bv --export-md .bv/project-report.md
   ```

3. **Rodar triage para validar** o planejamento:
   ```bash
   bv --robot-triage --format json
   bv --robot-plan --format json
   ```
   - Verificar que o critical path faz sentido
   - Verificar que nao ha ciclos
   - Confirmar top picks para sprint 1

4. **Sync com ClickUp** (opcional):

   Se `CLICKUP_API_KEY` configurado em `.env`:
   ```
   Executar logica do /project:beads-sync push
   ```
   - Cria tasks no ClickUp baseado nos beads
   - Mapeia IDs em `.beads/clickup-mapping.json`
   - Preenche Fibonacci e Sprint no ClickUp

   Se ClickUp nao configurado → pular silenciosamente. Beads e autossuficiente.

---

### Finalizacao

Ao completar todos os 6 passos, exibir dashboard final:

```
=== Projeto Greenfield Criado! ===

Repositorio:
   URL: https://github.com/org/nome
   Branch: develop (default)
   CI: GitHub Actions configurado

Documentacao Gerada:
   docs/project-brief.md
   docs/prd.md
   docs/prd/epic-1-autenticacao.md
   docs/prd/epic-2-dashboard.md
   docs/prd/epic-3-api-core.md
   docs/prd/index.md
   docs/architecture/github-flow.md
   docs/architecture/stack.md
   docs/architecture/database.md
   docs/architecture/api.md

Beads (task tracking):
   Issues: N epics + M stories = Total
   Dependencias: X edges
   Critical Path: Y steps
   Grafo: .bv/project-graph.html

ClickUp (se configurado):
   Synced: N tasks
   Mapping: .beads/clickup-mapping.json

Proximos Passos:
   1. Revisar docs gerados e ajustar se necessario
   2. /project:triage              (ver recomendacoes)
   3. /project:iniciar BEAD_ID     (comecar primeira task)
   4. Desenvolver → /project:testar → /project:enviar
   5. /project:graph               (visualizar dependencias)
```

---

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp (opcional - funciona sem)
- `CLICKUP_FOLDER_IA_ID` - Folder [Area] IA (padrao: 901312686022)
- `CLICKUP_TEAM_ID` - Workspace ID (padrao: 8403150)

## Notas
- O comando e interativo: faz perguntas em cada passo e espera confirmacao
- Cada passo pode ser ajustado antes de prosseguir
- Se o usuario cancelar em qualquer ponto, os artefatos ja gerados ficam salvos
- Requer `bd` (beads) e `bv` (beads viewer) instalados
- Beads e a fonte primaria de task tracking; ClickUp e opcional (sync via `/project:beads-sync`)
- O scaffold do projeto (Passo 2) adapta-se a stack escolhida pelo usuario
- Estimativas Fibonacci sao geradas automaticamente mas apresentadas para aprovacao
- Todo o output e em portugues (PT-BR)
