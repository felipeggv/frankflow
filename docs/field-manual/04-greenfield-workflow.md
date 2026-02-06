# Greenfield do Zero

Como iniciar um projeto sem ter absolutamente nada pronto - sem PRD, sem docs, sem codigo.

## Caminho rapido (orquestrado)

```
@aios-master
*workflow greenfield-fullstack
```

Orion gerencia tudo. Ele indica qual agente ativar e quando. Escolha o modo:

| Modo | Quando usar |
|------|-------------|
| `--mode=guided` | Primeira vez, quer entender o fluxo |
| `--mode=engine` | Ja conhece, quer velocidade |

## Caminho manual (passo a passo)

### Fase 0: Bootstrap do ambiente

```
@devops
*environment-bootstrap
```

- Verifica/instala CLIs (git, gh, node)
- Autentica servicos (GitHub, Supabase, Railway)
- Cria repo Git + GitHub remote
- Scaffolda estrutura AIOS

**Pule se:** ambiente ja esta configurado.

---

### Fase 1: Discovery & Planning

#### 1.1 Project Brief

```
@analyst
*brainstorm minha-ideia            # (opcional) brainstorm livre
*create-project-brief              # documento estruturado
```

Interativo: menus 1-9 para cada secao (problema, solucao, usuarios, MVP, riscos...).

**Output:** `docs/project-brief.md`

#### 1.2 PRD

```
@pm
*create-prd
```

Pega o project brief como input. Cria requisitos completos com epics e acceptance criteria.

**Output:** `docs/prd.md`

#### 1.3 Spec de UI/UX

```
@ux-design-expert
*create-frontend-spec
```

Pega o PRD como input. Cria spec de componentes, layouts, interacoes.

**Bonus opcional:**
```
*generate-ai-frontend-prompt       # Gera prompt para v0/Lovable
```

**Output:** `docs/front-end-spec.md`

#### 1.4 Arquitetura

```
@architect
*create-full-stack-architecture
```

Pega PRD + UI Spec. Define tech stack, schemas, APIs, deploy.

**Output:** `docs/fullstack-architecture.md`

#### 1.5 Validacao cruzada

```
@po
*validate-artifacts
```

Valida consistencia entre todos os docs. Se encontrar problemas, delega correcoes.

---

### Fase 2: Sharding

```
@po
*shard-doc docs/prd.md
```

Transforma PRD monolitico em pedacos prontos para desenvolvimento:

```
docs/prd/
├── index.md
├── epic-1-autenticacao.md
├── epic-2-dashboard.md
└── ...

docs/framework/
├── coding-standards.md
├── tech-stack.md
└── source-tree.md
```

---

### Fase 3: Ciclo de desenvolvimento (repete por story)

#### 3a. Criar story

```
@sm
*draft
```

Cria proxima story a partir do epic shardado. Status: "Draft".

#### 3b. Validar story

```
@po
*validate
```

10 checks. Se aprovar: Status → "Ready".

#### 3c. Implementar

```
@dev
*develop story-X.X
```

Implementa tarefa por tarefa, marca checkboxes, roda testes. Status → "In Review".

#### 3d. QA Review

```
@qa
*review-story
```

Quality gate. Se aprovar: Status → "Done". Se rejeitar: volta para `@dev`.

#### 3e. Push

```
@devops
*push
```

Git push + cria PR.

**Voltar para 3a** ate terminar todas as stories do epic.

---

## Variantes

| Tipo de projeto | Workflow |
|-----------------|----------|
| Full-stack (front + back) | `greenfield-fullstack` |
| So backend/API | `greenfield-service` (pula UI spec) |
| So frontend | `greenfield-ui` (pula DB/backend arch) |
| Projeto existente | `brownfield-fullstack` |

---

## Modos de velocidade

Cada passo aceita modo de execucao:

| Modo | Prompts | Quando |
|------|---------|--------|
| `interactive` | 5-10 (padrao) | Projetos reais |
| `yolo` | 0-1 | POCs, prototipos |
| `preflight` | 10-15 | Enterprise, criticos |

Exemplo: `*create-prd --mode yolo`

---

## Tempo estimado

| Fase | Interactive | Yolo |
|------|-------------|------|
| Bootstrap | 15-30 min | 15-30 min |
| Discovery (4 agentes) | 2.5-5h | 30-60 min |
| Sharding | 15-30 min | 10-15 min |
| Primeira story | 15-30 min | 10-15 min |
| **Total ate primeira story** | **~3.5-6.5h** | **~1-2h** |
