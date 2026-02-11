# /project:brownfield - Organize Existing Project

Analyze an existing codebase, fix GitHub compliance, generate reverse-engineered docs, define evolution roadmap, and set up ClickUp for sprint planning.

---

## Usage

```bash
/project:brownfield              # fluxo completo interativo
/project:brownfield audit-only   # apenas analise, sem mudancas
```

---

## What It Does

### Passo 1: Analise do Codebase
- Detecta stack automaticamente (package.json, tsconfig, prisma, etc.)
- Mapeia estrutura, modulos, dependencias
- Identifica divida tecnica (TODOs, deps desatualizadas, gaps)
- Gera `docs/audit/codebase-analysis.md`

### Passo 2: GitHub Compliance
- Verifica repo, branches, CI, PR template, CODEOWNERS
- Cria o que falta (develop, CI workflow, PR template)
- NAO altera codigo existente
- Gera `docs/architecture/github-flow.md`

### Passo 3: Documentacao Reversa
- Reverse-engineer do codigo para documentacao
- Gera `docs/prd-atual.md` (o que o projeto JA faz)
- Gera `docs/architecture/stack.md`, `database.md`, `api.md`

### Passo 4: Roadmap de Evolucao
- Pergunta: o que quer construir de novo?
- Gera epics de features novas + divida tecnica
- Gera `docs/prd.md` (roadmap futuro)

### Passo 5: Sharding + ClickUp
- Fragmenta PRD em `docs/prd/epic-*.md`
- Cria projeto no ClickUp, popula tasks, organiza Sprint 1

---

## Output

```
docs/
├── audit/
│   └── codebase-analysis.md     ← analise completa do codebase
├── prd-atual.md                 ← PRD reverso (o que ja existe)
├── prd.md                       ← roadmap de evolucao
├── prd/
│   ├── index.md
│   ├── epic-0-divida-tecnica.md ← tech debt (opcional)
│   ├── epic-1-nome.md
│   └── epic-2-nome.md
└── architecture/
    ├── github-flow.md
    ├── stack.md
    ├── database.md
    └── api.md
```

---

## Greenfield vs Brownfield

| | Greenfield | Brownfield |
|---|-----------|------------|
| Partida | Do zero | Codigo existente |
| Analise | Perguntas ao usuario | Scan automatico |
| GitHub | Cria tudo | Verifica e complementa |
| PRD | Escreve do zero | Reverse-engineer + roadmap |
| Scaffold | Cria projeto | Nao altera codigo |
| Tech debt | N/A | Epic 0 (opcional) |

---

## Requirements

- Git repo (local ou remote)
- `gh` CLI (para compliance check)
- `CLICKUP_API_KEY` no `.env` (opcional)

---

## Notes

- NAO altera codigo existente — apenas analisa e documenta
- Modo `audit-only` roda apenas Passo 1 (analise)
- Interativo: confirma cada passo antes de prosseguir
- Funciona sem ClickUp
- Output em portugues (PT-BR)

---

**Maintained By**: Project Framework
**Version**: 1.0.0
