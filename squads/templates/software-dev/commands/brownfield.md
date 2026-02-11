# /project:brownfield - Organizar projeto existente (brownfield)

## Descricao
Fluxo completo para pegar um projeto existente e organiza-lo: analisa o codebase, valida GitHub/CI, gera documentacao reversa, define roadmap de evolucao e configura ClickUp. Ao final, o projeto esta estruturado e pronto para sprints.

## Parametro
$ARGUMENTS = (opcional) caminho do projeto se diferente do diretorio atual, ou "audit-only" para rodar apenas a analise

## Fluxo

O fluxo tem 5 passos sequenciais. Diferente do greenfield, aqui o ponto de partida e codigo que JA EXISTE. O comando analisa, documenta e complementa o que falta.

---

### Passo 1: Analise do Codebase

**Objetivo:** Entender o que ja existe antes de qualquer mudanca.

1. **Detectar tech stack automaticamente**:

   Verificar presenca de arquivos-chave:
   ```
   package.json        → Node.js (extrair dependencias)
   tsconfig.json       → TypeScript
   nest-cli.json       → NestJS
   next.config.*       → Next.js
   nuxt.config.*       → Nuxt
   prisma/schema.prisma → Prisma ORM
   docker-compose.yml  → Docker
   .github/workflows/  → CI/CD existente
   Dockerfile          → Container
   .env.example        → Variaveis de ambiente
   ```

   Para cada encontrado, extrair versoes e configuracoes relevantes.

2. **Mapear estrutura do projeto**:
   - Arvore de diretorios (top-level + 2 niveis)
   - Contar arquivos por tipo (.ts, .js, .tsx, .css, etc.)
   - Identificar modulos/features principais
   - Tamanho do codebase (linhas de codigo)

3. **Analisar dependencias**:
   - Ler `package.json` (dependencies + devDependencies)
   - Identificar frameworks (NestJS, Express, Next.js, React, etc.)
   - Identificar ORMs (Prisma, TypeORM, Drizzle, Sequelize)
   - Identificar libs de teste (Jest, Vitest, Mocha)
   - Identificar libs de auth (Passport, jwt, bcrypt)
   - Verificar dependencias desatualizadas (major versions)

4. **Detectar padroes e qualidade**:
   - Tem testes? Onde? (`__tests__/`, `*.spec.ts`, `*.test.ts`)
   - Tem linting? (`.eslintrc*`, `.prettierrc*`)
   - Tem CI? (`.github/workflows/`)
   - Tem Docker? (`Dockerfile`, `docker-compose.yml`)
   - Tem documentacao? (`docs/`, `README.md`)
   - Tem variaveis de ambiente? (`.env.example`)
   - Tem migrations? (`prisma/migrations/`, `migrations/`)

5. **Identificar divida tecnica** (warnings, nao bloqueios):
   - Dependencias com major version atrasada
   - Sem testes ou cobertura baixa
   - Sem CI/CD
   - Sem linting configurado
   - TODO/FIXME/HACK no codigo (contar)
   - Arquivos muito grandes (>500 linhas)
   - `console.log` em codigo de producao

6. **Gerar `docs/audit/codebase-analysis.md`**:
   ```markdown
   # Analise do Codebase - [Nome do Projeto]

   **Data:** [data]
   **Analisado por:** Claude Code (brownfield scan)

   ## Resumo
   | Metrica | Valor |
   |---------|-------|
   | Linguagem principal | TypeScript |
   | Framework backend | NestJS 10.x |
   | Framework frontend | Next.js 14.x |
   | Banco de dados | PostgreSQL (via Prisma) |
   | Linhas de codigo | ~12.500 |
   | Arquivos | 180 |
   | Dependencias | 45 (prod) + 22 (dev) |

   ## Stack Detectada
   | Camada | Tecnologia | Versao |
   |--------|-----------|--------|
   | Runtime | Node.js | 20.x |
   | Backend | NestJS | 10.3.0 |
   | Frontend | Next.js | 14.1.0 |
   | ORM | Prisma | 5.8.0 |
   | Auth | @nestjs/jwt | 10.2.0 |
   | Testes | Jest | 29.7.0 |

   ## Estrutura
   [arvore de diretorios]

   ## Modulos/Features Existentes
   - Auth (login, registro, JWT)
   - Users (CRUD, perfil)
   - [outros modulos encontrados]

   ## Qualidade
   | Check | Status |
   |-------|--------|
   | Testes | ⚠️ 23 arquivos de teste (cobertura parcial) |
   | Linting | ✅ ESLint + Prettier configurados |
   | CI/CD | ❌ Nenhum workflow encontrado |
   | Docker | ✅ docker-compose.yml presente |
   | Docs | ⚠️ README basico, sem docs de arquitetura |
   | Env | ✅ .env.example presente |

   ## Divida Tecnica
   - [ ] 3 dependencias com major version atrasada
   - [ ] CI/CD nao configurado
   - [ ] 12 TODOs encontrados no codigo
   - [ ] 5 arquivos com >500 linhas
   - [ ] Sem documentacao de API

   ## Endpoints Encontrados (se API)
   [lista de endpoints detectados via decorators/routes]

   ## Entidades/Modelos (se ORM)
   [lista de entidades detectadas no schema]
   ```

7. **Exibir resumo visual e pedir confirmacao**:
   ```
   === Analise do Codebase ===

   Stack: NestJS + Next.js + Prisma + PostgreSQL
   Tamanho: ~12.500 linhas em 180 arquivos
   Modulos: Auth, Users, Products, Orders (4 encontrados)

   Saude:
     ✅ Linting, Docker, Env
     ⚠️ Testes parciais, Docs incompletos
     ❌ CI/CD ausente

   Divida tecnica: 5 itens identificados

   Continuar para GitHub Compliance? (sim/nao)
   ```

---

### Passo 2: GitHub Compliance

**Objetivo:** Garantir que o repo esta configurado corretamente para o workflow.

1. **Verificar estado atual do Git**:
   ```bash
   git remote -v          # tem remote?
   git branch -a          # quais branches existem?
   git log --oneline -5   # tem historico?
   ```

2. **Checklist de compliance** (verificar e corrigir):

   | Item | Verificar | Se falta |
   |------|-----------|----------|
   | Remote origin | `git remote -v` | Perguntar URL ou criar via `gh repo create` |
   | Branch `main` | `git branch -a` | Criar se nao existe |
   | Branch `develop` | `git branch -a` | Criar a partir de `main` |
   | `.github/workflows/ci.yml` | Arquivo existe? | Criar adaptado a stack detectada |
   | `.github/PULL_REQUEST_TEMPLATE.md` | Arquivo existe? | Criar template padrao |
   | `.github/CODEOWNERS` | Arquivo existe? | Perguntar se quer criar |
   | `.gitignore` | Arquivo existe e completo? | Complementar para stack |
   | `.env.example` | Arquivo existe? | Gerar baseado em `.env` se existir |

3. **Criar CI workflow** adaptado a stack detectada no Passo 1:

   Exemplo para NestJS + Prisma:
   ```yaml
   name: CI
   on:
     pull_request:
       branches: [develop, main]
   jobs:
     check:
       runs-on: ubuntu-latest
       services:
         postgres:
           image: postgres:16
           env:
             POSTGRES_DB: test
             POSTGRES_USER: test
             POSTGRES_PASSWORD: test
           ports:
             - 5432:5432
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npx prisma generate
         - run: npm run lint
         - run: npm test
         - run: npm run build
   ```

4. **Configurar branches** (se necessario):
   ```bash
   # Criar develop se nao existe
   git checkout -b develop 2>/dev/null
   git push -u origin develop
   ```

5. **Gerar `docs/architecture/github-flow.md`** (mesmo formato do greenfield):
   - Documentar repo, branches, estrategia, CI
   - Adaptar para o que ja existe vs o que foi criado

6. **Exibir resumo do que foi corrigido**:
   ```
   GitHub Compliance:
     ✅ Remote: origin → github.com/org/repo
     ✅ Branch main: existia
     🔧 Branch develop: CRIADA
     🔧 CI workflow: CRIADO (.github/workflows/ci.yml)
     🔧 PR template: CRIADO
     ✅ .gitignore: completo
     ⚠️ CODEOWNERS: nao criado (usuario optou por pular)
   ```

---

### Passo 3: Documentacao Reversa

**Objetivo:** Documentar o que o codigo JA FAZ (reverse engineering).

1. **Ler a analise do Passo 1** como base.

2. **Gerar `docs/architecture/stack.md`**:
   - Stack detectada (com versoes reais)
   - Estrutura de pastas existente (com explicacao)
   - Padroes identificados (Repository, Service, Controller, etc.)
   - Integrações externas encontradas

3. **Gerar `docs/architecture/database.md`** (se ORM detectado):
   - Ler schema do Prisma / entidades do TypeORM / etc.
   - Documentar todas as tabelas/entidades existentes
   - Relacionamentos
   - Indices conhecidos

4. **Gerar `docs/architecture/api.md`** (se API detectada):
   - Ler controllers/routes do NestJS/Express
   - Documentar todos os endpoints existentes
   - Methods (GET, POST, PUT, DELETE)
   - Parametros e DTOs (se encontrados)
   - Auth requerida (decorators como @UseGuards)

5. **Gerar `docs/prd-atual.md`** (PRD reverso):
   ```markdown
   # PRD Atual - [Nome do Projeto]

   **Nota:** Este documento foi gerado por analise reversa do codigo existente.
   Representa o estado ATUAL do produto, nao o estado desejado.

   ## Funcionalidades Existentes

   ### Modulo: Autenticacao
   - Login com email/senha (JWT)
   - Registro de usuario
   - Refresh token
   - Recuperacao de senha (parcial - TODO encontrado)

   ### Modulo: Usuarios
   - CRUD de usuarios
   - Upload de avatar
   - Perfil publico

   ### Modulo: [outros]
   ...

   ## Funcionalidades Incompletas
   - Recuperacao de senha (TODO no codigo)
   - [outros TODOs encontrados]

   ## Gaps Identificados
   - Sem rate limiting
   - Sem logging estruturado
   - Sem documentacao de API (Swagger)
   ```

6. **Exibir resumo e pedir confirmacao**.

---

### Passo 4: Roadmap de Evolucao

**Objetivo:** Definir o que construir EM CIMA do que ja existe.

1. **Perguntar ao usuario**:
   - O que quer construir de novo? (features futuras)
   - O que precisa melhorar? (refactoring, performance, seguranca)
   - Tem prazo ou release planejado?
   - Prioridades: features novas vs divida tecnica vs ambos?

2. **Gerar epics considerando**:

   **Epic de Divida Tecnica** (se usuario quiser):
   - Tasks para cada item de divida tecnica do Passo 1
   - Estimativas Fibonacci baseadas na complexidade

   **Epics de Features Novas** (do input do usuario):
   - Mesmo formato do greenfield
   - Stories com acceptance criteria e estimativas

   **Epic de Infraestrutura** (se gaps no Passo 2):
   - CI/CD, Docker, monitoring, etc.

3. **Gerar `docs/prd.md`** (roadmap completo):
   ```markdown
   # PRD - Evolucao de [Nome do Projeto]

   ## Estado Atual
   [resumo do que ja existe - ref docs/prd-atual.md]

   ## Roadmap

   ### Epic 0: Divida Tecnica (se aplicavel)
   #### Story 0.1: Configurar CI/CD
   ...
   #### Story 0.2: Aumentar cobertura de testes
   ...

   ### Epic 1: [Feature Nova]
   #### Story 1.1: [descricao]
   ...

   ### Epic 2: [Feature Nova]
   ...
   ```

4. **Exibir resumo de estimativas** para aprovacao:
   ```
   Roadmap gerado:
     Epic 0: Divida Tecnica (3 stories, 8 pts)
     Epic 1: Agentes IA (5 stories, 21 pts)
     Epic 2: Dashboard Analytics (4 stories, 13 pts)
     Epic 3: Integracao Slack (2 stories, 5 pts)

     Total: 14 stories, 47 pontos

   Quer ajustar algo?
   ```

5. **Aplicar ajustes** e salvar versao final.

---

### Passo 5: Sharding + ClickUp

**Objetivo:** Fragmentar em epics e popular o ClickUp.

1. **Fragmentar PRD em `docs/prd/epic-*.md`**:
   - Mesmo formato do greenfield
   - Cada epic em arquivo separado
   - Criar `docs/prd/index.md` com indice

2. **Setup ClickUp** (se configurado):

   a. **Criar projeto:**
   ```
   Executar logica do /project:clickup-criar "$NOME_PROJETO"
   ```

   b. **Popular com epics e tasks:**
   ```
   Executar logica do /project:clickup-popular
   ```

   c. **Organizar sprint 1:**
   ```
   Executar logica do /project:clickup-sprint planejar
   ```
   - Sugerir priorizar divida tecnica critica na Sprint 1
   - Misturar com features de alto valor

3. **Se ClickUp nao configurado**: salvar tudo localmente.

---

### Finalizacao

Exibir dashboard final:

```
╭─────────────────────────────────────────────────╮
│  📦 Projeto Brownfield Organizado!              │
╰─────────────────────────────────────────────────╯

🔍 Analise
   Stack: NestJS + Next.js + Prisma + PostgreSQL
   Tamanho: ~12.500 linhas, 180 arquivos, 4 modulos
   Saude: 3/6 checks OK, 5 itens de divida tecnica

🔧 GitHub Compliance
   Branch develop: criada
   CI workflow: criado
   PR template: criado
   2 itens corrigidos, 1 pulado

📄 Documentacao Gerada
   docs/audit/codebase-analysis.md    (analise completa)
   docs/prd-atual.md                  (PRD reverso)
   docs/prd.md                        (roadmap de evolucao)
   docs/prd/epic-0-divida-tecnica.md
   docs/prd/epic-1-agentes-ia.md
   docs/prd/epic-2-dashboard.md
   docs/prd/index.md
   docs/architecture/github-flow.md
   docs/architecture/stack.md
   docs/architecture/database.md
   docs/architecture/api.md

📋 ClickUp
   Projeto: [Projeto] Nome
   Epics: 3 (1 tech debt + 2 features)
   Stories: 14
   Total: 47 pontos
   Sprint 1: 5 stories (13 pts)

⚡ Proximos Passos
   1. Revisar docs/audit/codebase-analysis.md
   2. Revisar docs de arquitetura gerados
   3. /project:iniciar TASK_ID  (comecar primeira task)
```

---

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp (opcional - funciona sem)
- `CLICKUP_FOLDER_IA_ID` - Folder [Area] IA (padrao: 901312686022)
- `CLICKUP_TEAM_ID` - Workspace ID (padrao: 8403150)

## Diferencas do Greenfield

| Aspecto | Greenfield | Brownfield |
|---------|-----------|------------|
| Ponto de partida | Do zero | Codigo existente |
| Passo 1 | Discovery (perguntas) | Analise automatica do codebase |
| Passo 2 | Criar tudo no GitHub | Verificar e complementar |
| Passo 3 | Escrever PRD | Reverse-engineer PRD do codigo |
| Passo 4 | Definir arquitetura | Documentar arquitetura existente + roadmap |
| Scaffold | Cria projeto | Nao altera codigo existente |
| Epic 0 | Nao tem | Divida tecnica (opcional) |

## Notas
- O comando NAO altera codigo existente — apenas analisa e documenta
- Mudancas no repo sao apenas: novos docs, CI, PR template, branches
- O audit pode ser rodado isolado com `$ARGUMENTS = "audit-only"`
- Cada passo e interativo: confirma com o usuario antes de prosseguir
- Se cancelar em qualquer ponto, artefatos ja gerados ficam salvos
- Funciona sem ClickUp (gera docs localmente)
- Todo o output e em portugues (PT-BR)
