# /project:greenfield - Create Project from Scratch

Full greenfield workflow: discovery, GitHub setup, PRD, architecture, epic sharding, and ClickUp population. At the end, the project is ready for Sprint 1.

---

## Usage

```bash
/project:greenfield "Nome do Projeto"
/project:greenfield                     # modo interativo
```

---

## What It Does

### Passo 1: Discovery
- Coleta informacoes do projeto (objetivo, usuarios, escopo MVP)
- Gera `docs/project-brief.md`

### Passo 2: GitHub Setup
- Novo repo ou usar existente?
- Scaffold baseado na stack escolhida (NestJS, Next.js, etc.)
- Configura branches (main + develop), CI, PR template
- Gera `docs/architecture/github-flow.md`

### Passo 3: PRD
- Gera `docs/prd.md` completo com epics, stories, acceptance criteria
- Estimativas Fibonacci automaticas (validadas pelo usuario)

### Passo 4: Arquitetura
- Gera `docs/architecture/stack.md` (tech stack e padroes)
- Gera `docs/architecture/database.md` (schema inicial)
- Gera `docs/architecture/api.md` (endpoints)

### Passo 5: Sharding
- Fragmenta PRD em `docs/prd/epic-*.md` individuais
- Cria `docs/prd/index.md` com indice

### Passo 6: ClickUp
- Cria projeto no ClickUp (List)
- Popula com epics e tasks (com Fibonacci)
- Organiza Sprint 1

---

## Output

Ao final, o projeto tera:

```
docs/
├── project-brief.md
├── prd.md
├── prd/
│   ├── index.md
│   ├── epic-1-nome.md
│   ├── epic-2-nome.md
│   └── epic-3-nome.md
└── architecture/
    ├── github-flow.md
    ├── stack.md
    ├── database.md
    └── api.md

.github/
├── workflows/ci.yml
├── PULL_REQUEST_TEMPLATE.md
└── CODEOWNERS

.clickup/
└── project.json
```

---

## Stack Choices (Passo 2)

O comando pergunta ao usuario:

| Escolha | Opcoes |
|---------|--------|
| Backend | NestJS, Express, Fastify |
| Frontend | Next.js, React SPA, nenhum (API only) |
| Monorepo | Turborepo, Nx, repo unico |
| Banco | PostgreSQL, MySQL, MongoDB |
| ORM | Prisma, TypeORM, Drizzle |
| Auth | JWT, OAuth, Session, Clerk, Auth0 |
| Deploy | Docker, Vercel, AWS |
| Testes | Jest, Vitest |

---

## Requirements

- `gh` CLI (para criar repo e PR template)
- `git` (para branches e commits)
- `CLICKUP_API_KEY` no `.env` (opcional — passos 1-5 funcionam sem)

---

## Notes

- Cada passo e interativo: confirma com o usuario antes de prosseguir
- Se cancelar em qualquer ponto, artefatos ja gerados ficam salvos
- Funciona sem ClickUp (gera docs localmente)
- Scaffold adapta-se a stack escolhida
- Estimativas Fibonacci sao sugeridas e apresentadas para aprovacao
- Output em portugues (PT-BR)

---

**Maintained By**: Project Framework
**Version**: 1.0.0
