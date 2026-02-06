# Brownfield (Projeto Existente)

Como evoluir, modernizar ou auditar um projeto que ja existe.

## Principio central

> Brownfield = "Tudo que ja funciona continua funcionando + nova feature"

Toda story, PRD e arquitetura em brownfield foca em **integracao com o existente**, nao em construcao do zero.

---

## Qual workflow escolher

| Situacao | Workflow | Tempo |
|----------|----------|-------|
| Auditoria completa de divida tecnica | `brownfield-discovery` | 4-6h |
| Feature grande em app full-stack | `brownfield-fullstack` | 2-4h + dev |
| Feature grande so no backend/API | `brownfield-service` | 1.5-3h + dev |
| Feature grande so no frontend | `brownfield-ui` | 1.5-3h + dev |
| Feature media (1-3 stories) | `@pm → *create-epic` | 30-60 min |
| Feature pequena (1 story, < 4h) | `@pm → *create-story` | 15-30 min |

### Regra pratica

```
Mudanca pequena e isolada?     → @pm *brownfield-create-story
Mudanca media, 1-3 stories?    → @pm *brownfield-create-epic
Mudanca grande, precisa PRD?   → *workflow brownfield-fullstack
Nao sei o estado do projeto?   → *workflow brownfield-discovery
```

---

## Opcao A: Auditoria completa (brownfield-discovery)

Para quando voce herda um projeto, migra de Lovable/v0, ou precisa mapear divida tecnica.

```
@aios-master
*workflow brownfield-discovery
```

### As 10 fases

```
Fase 1:  @architect          → *document-project
         Analisa: stack, estrutura, dependencias, padroes, configs
         Output: docs/architecture/system-architecture.md

Fase 2:  @data-engineer      → *db-schema-audit + *security-audit
         Analisa: schema, indexes, RLS, views, performance
         Output: supabase/docs/SCHEMA.md + DB-AUDIT.md
         (Pula se nao tem banco)

Fase 3:  @ux-design-expert   → *create-front-end-spec
         Analisa: componentes, design system, a11y, responsividade
         Output: docs/frontend/frontend-spec.md

Fase 4:  @architect          → consolida DRAFT de divida tecnica
         Junta achados das fases 1-3, marca secoes para revisao
         Output: docs/prd/technical-debt-DRAFT.md

Fase 5:  @data-engineer      → revisao especialista DB
         Valida debitos de banco, estima horas, prioriza
         Output: docs/reviews/db-specialist-review.md

Fase 6:  @ux-design-expert   → revisao especialista UX
         Valida debitos de UI, estima horas, sugere solucoes
         Output: docs/reviews/ux-specialist-review.md

Fase 7:  @qa                 → revisao geral de qualidade
         Identifica gaps, avalia riscos cruzados, sugere testes
         Quality Gate: APPROVED ou NEEDS WORK
         Output: docs/reviews/qa-review.md

Fase 8:  @architect          → consolida assessment FINAL
         Incorpora todos os inputs, recalcula prioridades
         Output: docs/prd/technical-debt-assessment.md

Fase 9:  @analyst            → relatorio executivo
         Custo de resolver vs custo de NAO resolver
         Impacto no negocio, timeline, ROI
         Output: docs/reports/TECHNICAL-DEBT-REPORT.md  ← artefato-chave

Fase 10: @pm                 → cria epic + stories
         Cada story mapeia para um item de divida priorizado
         Output: docs/stories/epic-technical-debt.md + stories
```

### O que voce recebe no final

- Inventario de divida tecnica com severidade e estimativa de horas
- Relatorio executivo para stakeholders (custo, impacto, ROI)
- Stories prontas para desenvolvimento com acceptance criteria

---

## Opcao B: Feature grande (brownfield-fullstack)

Para quando voce sabe o que quer construir e o projeto e full-stack.

```
@aios-master
*workflow brownfield-fullstack
```

### As 4 fases

```
Fase 1: Classificacao e roteamento
        @analyst classifica o tamanho da mudanca
        ┌─ < 4h, 1 story → atalho: @pm *brownfield-create-story
        ├─ 1-3 stories   → atalho: @pm *brownfield-create-epic
        └─ Major          → continua para Fase 2

Fase 2: Planning & Documentacao
        @analyst verifica se docs existentes sao adequados
        SE inadequados: @architect → *document-project
        @pm → *create-prd (usa brownfield-prd-tmpl)
        SE necessario: @architect cria arquitetura (brownfield-architecture-tmpl)
        @po → *validate-artifacts (valida tudo)

Fase 3: Sharding
        @po → *shard-doc (quebra PRD em epics)

Fase 4: Ciclo de desenvolvimento
        @sm → *draft (cria stories)
        @dev → *develop story-X.X
        @qa → *review-story
        Repete por story
```

### Variantes (mesma estrutura, escopo diferente)

| Workflow | Diferenca |
|----------|-----------|
| `brownfield-service` | Pula UX spec. Foco em API, banco, integracao |
| `brownfield-ui` | Adiciona UX spec. Foco em componentes, design system |

---

## Opcao C: Mudanca media (1-3 stories)

Nao precisa de workflow completo. O PM cria direto:

```
@pm
*brownfield-create-epic
```

O que o PM faz:
1. Analisa o projeto existente
2. Define escopo da mudanca
3. Cria epic com 1-3 stories
4. Prediz agentes especializados necessarios:
   - Mudancas no banco → @data-engineer para review
   - Mudancas na API → @architect para review
   - Mudancas no frontend → @ux-design-expert para review
5. Valida com checklist

**Output:** Epic + stories prontas para `@dev → *develop`

---

## Opcao D: Mudanca pequena (1 story, < 4h)

A mais rapida:

```
@pm
*brownfield-create-story
```

Cria uma unica story com:
- Titulo e user story
- Contexto do projeto existente
- Acceptance criteria
- Check de risco e compatibilidade

**Output:** Story pronta para `@dev → *develop`

---

## Templates especificos de brownfield

O framework usa templates diferentes dos de greenfield, focados em integracao:

| Template | Foco |
|----------|------|
| `brownfield-prd-tmpl.yaml` | Compatibilidade com APIs/DB/UI existentes, constraints da stack atual |
| `brownfield-architecture-tmpl.yaml` | Integracao com componentes existentes, rollback strategy, migration plan |

### O que o PRD brownfield exige a mais

- Analise do estado atual do projeto
- Requisitos de compatibilidade (API, DB, UI)
- Estrategia de integracao (como o novo se encaixa no existente)
- Avaliacao de risco (o que pode quebrar)
- Cada story deve verificar que funcionalidade existente nao quebrou

### O que a arquitetura brownfield exige a mais

- Alinhamento com tech stack existente (nao trocar framework por capricho)
- Schema de dados: como novos modelos se relacionam com os existentes
- Source tree: respeitar organizacao de pastas existente
- Estrategia de rollback e deploy incremental
- Testes de regressao

---

## Brownfield vs Greenfield - Diferencas praticas

| Aspecto | Greenfield | Brownfield |
|---------|-----------|-----------|
| Primeiro passo | Brainstorm / project brief | Documentar o que existe |
| PRD template | `prd-tmpl.yaml` | `brownfield-prd-tmpl.yaml` |
| Arch template | `fullstack-architecture-tmpl.yaml` | `brownfield-architecture-tmpl.yaml` |
| Risco principal | Decisoes tecnicas erradas | Quebrar o que ja funciona |
| Foco de testes | Unitarios + integracao | Regressao + integracao |
| Stories incluem | "Construa X" | "Construa X sem quebrar Y" |
| Pode pular planning? | Nao | Sim (para mudancas pequenas) |

---

## Fluxo de decisao rapido

```
Tenho um projeto existente
    │
    ├─ Nao sei o estado dele / heranca / auditoria
    │   └─ *workflow brownfield-discovery
    │
    ├─ Sei o que quero, mudanca grande
    │   ├─ Full-stack → *workflow brownfield-fullstack
    │   ├─ So backend → *workflow brownfield-service
    │   └─ So frontend → *workflow brownfield-ui
    │
    ├─ Mudanca media (1-3 stories)
    │   └─ @pm → *brownfield-create-epic
    │
    └─ Mudanca pequena (< 4h)
        └─ @pm → *brownfield-create-story
```

---

## Comandos-chave para brownfield

| Comando | Agente | Quando |
|---------|--------|--------|
| `*document-project` | @architect | Documentar projeto existente |
| `*db-schema-audit` | @data-engineer | Auditar banco de dados |
| `*security-audit` | @data-engineer | Auditar seguranca do banco |
| `*create-front-end-spec` | @ux-design-expert | Mapear frontend existente |
| `*create-prd` | @pm | PRD para enhancement grande |
| `*brownfield-create-epic` | @pm | Epic para 1-3 stories |
| `*brownfield-create-story` | @pm | Story unica, rapida |
| `*validate-artifacts` | @po | Validar todos os docs |
