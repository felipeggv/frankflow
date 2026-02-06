# Agentes

## Visao geral

13 agentes especializados. Cada um tem persona, comandos e autoridade limitada.

| Agente | Nome | Papel | Ativacao |
|--------|------|-------|----------|
| Master | Orion | Orquestrador geral, cria componentes do framework | `@aios-master` |
| Developer | Dex | Dev full-stack, implementa stories | `@dev` |
| QA | Quinn | Reviews, quality gates, testes | `@qa` |
| PM | Morgan | PRDs, epics, estrategia de produto | `@pm` |
| PO | Pax | Validacao, backlog, sharding de docs | `@po` |
| Scrum Master | River | Criacao de stories, sprint planning | `@sm` |
| Analyst | Atlas | Pesquisa, brainstorm, project brief | `@analyst` |
| Architect | Aria | Decisoes tecnicas, stack, arquitetura | `@architect` |
| DevOps | Gage | Git push (EXCLUSIVO), PRs, CI/CD, MCPs | `@devops` |
| Data Engineer | Dara | Schema de banco, queries, dados | `@data-engineer` |
| UX Designer | Uma | Frontend, design system, specs de UI | `@ux-design-expert` |
| Squad Creator | Craft | Cria squads customizados | `@squad-creator` |

---

## Regras de autoridade

### Git (mais importante)

| Operacao | Quem pode |
|----------|-----------|
| `git add`, `commit`, `status`, `diff`, `log` | Todos |
| `git push` | **Somente @devops** |
| `gh pr create` / `gh pr merge` | **Somente @devops** |

### Story files

| Secao | Quem pode editar |
|-------|------------------|
| Checkboxes de tasks `[ ]` → `[x]` | `@dev` |
| Dev Agent Record, Debug Log, File List | `@dev` |
| Status (para "Ready for Review") | `@dev` |
| QA Results | `@qa` |
| Descricao, Acceptance Criteria, Dev Notes | **Ninguem** (so @sm/@po na criacao) |

### MCPs

Toda gestao de MCP e **exclusiva** do `@devops`.

---

## Quem faz o que no greenfield

```
Fase 0:  @devops     → Bootstrap do ambiente
Fase 1:  @analyst    → Project brief (brainstorm → documento)
         @pm         → PRD (requisitos do produto)
         @ux         → Spec de UI/UX
         @architect  → Arquitetura do sistema
         @po         → Valida todos os artefatos
Fase 2:  @po         → Sharding (PRD → epics separados)
Fase 3:  @sm         → Cria stories (repete por epic)
         @dev        → Implementa (repete por story)
         @qa         → Review (repete por story)
         @devops     → Push + PR
```

---

## Delegacoes entre agentes

| De | Para | Quando |
|----|------|--------|
| `@dev` | `@devops` | Precisa fazer git push ou PR |
| `@dev` | `@qa` | Story pronta para review |
| `@qa` | `@dev` | QA encontrou issues para corrigir |
| `@sm` | `@po` | Story criada, precisa validacao |
| `@po` | qualquer | Validacao encontrou issues |
| `@aios-master` | todos | Orquestra workflows completos |

---

## Colaboracao tipica

```
@sm cria story
    ↓
@po valida (aprova ou devolve para @sm)
    ↓
@dev implementa
    ↓
@dev marca "Ready for Review"
    ↓
@qa faz review (aprova ou devolve para @dev)
    ↓
@devops faz push + PR
```

---

## Quando usar qual agente

| Preciso... | Use |
|------------|-----|
| Comecar um projeto do zero | `@analyst` (brainstorm) ou `@aios-master` (workflow) |
| Criar PRD / requisitos | `@pm` |
| Definir arquitetura / tech stack | `@architect` |
| Criar / validar stories | `@sm` (criar) / `@po` (validar) |
| Implementar codigo | `@dev` |
| Review de qualidade | `@qa` |
| Push / PR / CI/CD | `@devops` |
| Banco de dados / schema | `@data-engineer` |
| UI/UX / frontend spec | `@ux-design-expert` |
| Pesquisa / analise de mercado | `@analyst` |
| Criar agentes customizados | `@squad-creator` |
| Nao sei qual usar | `@aios-master` (ele sabe delegar) |
