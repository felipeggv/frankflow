# Contexto e Memoria

Como o framework evita overflow de contexto e lembra o estado do projeto entre sessoes.

## Problema 1: Contexto grande demais

### Como resolve

**Funil de contexto** - cada fase filtra o que a proxima precisa:

```
PRD completo (~500 linhas)
    ↓ sharding (@po)
Epic especifico (~80 linhas)
    ↓ story creation (@sm)
Story (~40 linhas)
    ↓ development (@dev)
Subtask (~10 linhas) + 3 arquivos resumidos (~500 linhas)
```

### Mecanismos automaticos

| Mecanismo | Como funciona |
|-----------|---------------|
| **devLoadAlwaysFiles** | @dev carrega so 3 arquivos (coding-standards, tech-stack, source-tree) |
| **DevContextLoader** | Reduz ~2.300 linhas → ~500 (extrai headers + preview) |
| **Token Budget** | Hard limit de 4.000 tokens por injecao de contexto |
| **Lazy Loading** | Secoes pesadas carregam so quando pedidas |
| **Sharding** | PRD monolitico → epics independentes |

### Se precisar do arquivo completo

```
*load-full docs/framework/coding-standards.md
```

### Se o cache estiver desatualizado

```
*clear-cache
```

---

## Problema 2: Memoria entre sessoes

### 6 camadas de persistencia

Tudo salva em **arquivos no disco**, nao depende da memoria do chat.

#### Camada 1: Project Status (automatico)

**Arquivo:** `.aios/project-status.yaml`
**Cache:** 60 segundos
**Carrega:** automaticamente no greeting de qualquer agente

```yaml
gitBranch: feature/epic-2
modifiedFiles: [src/api/dashboard.ts]
currentStory: story-2.1
storyStatus: "In Progress"
recentCommits:
  - "feat: add chart component [Story 2.1]"
```

Quando voce abre um novo chat e ativa um agente, ele mostra:

```
Story: story-2.1 (In Progress)
Branch: feature/epic-2
Suggested: *develop story-2.1
```

#### Camada 2: Workflow State (automatico)

**Arquivo:** `.aios/workflow-state/{workflow-id}.json`

```json
{
  "workflowId": "greenfield-fullstack",
  "status": "in_progress",
  "currentPhase": 2,
  "phases": {
    "0": { "completedAt": "...", "output": "..." },
    "1": { "completedAt": "...", "output": "..." }
  }
}
```

Se parar no meio de um workflow e voltar amanha, retoma de onde parou.

#### Camada 3: Stories (fonte de verdade)

**Local:** `docs/stories/story-X.X.md`

Checkboxes marcados persistem:

```markdown
- [x] Task 1: Setup project structure
- [x] Task 2: Create database schema
- [ ] Task 3: Implement API endpoints    ← retoma aqui
```

`@dev → *develop story-X.X` le o arquivo e continua da primeira task `[ ]`.

#### Camada 4: Snapshots (recuperacao de interrupcao)

**Local:** `.aios/snapshots/`
**Limite:** 50 snapshots, 7 dias
**Contem:** story, subtask, agente, arquivos modificados, estado do git

Se o chat cair no meio de uma implementacao, o snapshot tem tudo para retomar.

#### Camada 5: Decision Logs (permanente)

**Local:** `.ai/decision-log-{story-id}.md`

```markdown
## Decision: Escolha de ORM
- Tipo: library-choice
- Decisao: Prisma over TypeORM
- Razao: Better type safety
- Alternativas: TypeORM, Knex, Drizzle
- Commit antes: abc123 (rollback point)
```

Registra **por que** cada decisao autonoma foi tomada. Nunca expira.

#### Camada 6: Session Insights (manual)

**Local:** `docs/stories/{id}/insights/session-{timestamp}.json`
**Comando:** `*capture-insights` (rode antes de fechar a sessao)

```json
{
  "gotchasFound": [
    { "wrong": "fetch() em server component", "right": "server action", "severity": "HIGH" }
  ],
  "patternsLearned": [
    { "name": "API Route Pattern", "description": "Sempre usar zod no input" }
  ]
}
```

---

## Deteccao de sessao (automatico)

Quando voce ativa um agente, o `greeting-builder.js` detecta:

| Tipo | Significado | O que mostra |
|------|-------------|--------------|
| `new` | Sessao nova, sem contexto | Greeting completo + todos os comandos |
| `existing` | Sessao em andamento | Contexto resumido + comandos rapidos |
| `workflow` | Workflow ativo | Estado do workflow + proximo passo |

Deteccao hibrida:
1. Analisa historico de conversa (preferido)
2. Fallback: le `.aios/session-state.json`
3. Reconhece padroes de workflow

### Sugestoes inteligentes

O greeting sugere o proximo comando baseado no contexto:

| Transicao | Sugestao |
|-----------|----------|
| `@dev` → `@qa` | `*review story-X.X` |
| `@qa` → `@dev` | `*apply-qa-fixes` |
| `@po` → `@dev` | `*develop-yolo` |
| `@sm` → `@dev` | `*develop story-X.X` |

---

## Resumo: o que e automatico vs manual

| O que | Automatico? | Acao necessaria |
|-------|-------------|-----------------|
| Status do projeto no greeting | Sim | Nenhuma |
| Retomar workflow | Sim | Nenhuma |
| Retomar story (checkboxes) | Sim | Nenhuma |
| Recovery de crash (snapshots) | Sim | Nenhuma |
| Decision logs | Sim | Nenhuma |
| Capturar aprendizados | **Nao** | `*capture-insights` ao final da sessao |
| Limpar cache | **Nao** | `*clear-cache` se necessario |
