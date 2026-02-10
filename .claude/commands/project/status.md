# /project:status - Mostrar status do projeto e task atual

## Descricao
Exibe dashboard unificado: beads triage, grafo de dependencias, status git, PR, e opcionalmente sprint ClickUp.

## Parametro
$ARGUMENTS = (opcional):
- (vazio) → dashboard completo
- `triage` → focar em recomendacoes do bv
- `graph` → focar em metricas do grafo
- `sprint` → focar em progresso da sprint (requer ClickUp)

## Fluxo

### Passo 1: Status Git local

```bash
BRANCH=$(git branch --show-current)
git status --short
git log --oneline -3
```

### Passo 2: Beads Triage (fonte primaria)

Rodar triage do beads viewer:
```bash
bv --robot-triage --format json
```

Extrair do JSON:
- `quick_ref.open_count` → total aberto
- `quick_ref.actionable_count` → prontas para trabalhar
- `quick_ref.blocked_count` → bloqueadas
- `quick_ref.in_progress_count` → em andamento
- `quick_ref.top_picks` → top 3 recomendacoes com scores
- `recommendations` → lista completa com breakdown
- `quick_wins` → vitrinhas rapidas
- `blockers_to_clear` → blockers criticos

### Passo 3: Beads Insights (metricas do grafo)

```bash
bv --robot-insights --format json
```

Extrair metricas-chave:
- Total de nodes e edges
- Critical path length
- Ciclos detectados (se houver)
- Issues com maior PageRank (mais influentes)

### Passo 4: Task atual (se em branch feature/)

Se estiver em branch `feature/<id>-...`:
```bash
# Extrair short ID da branch
SHORT_ID=$(echo $BRANCH | sed -E 's/feature\/([a-z0-9]+)-.*/\1/')
bd search "$SHORT_ID" --json
```

Mostrar detalhes da task atual:
- Titulo, status, prioridade
- Dependencias (bloqueando / dependem desta)
- Labels

### Passo 5: GitHub PR (se existir)

```bash
gh pr view $BRANCH --json number,title,url,state,reviewDecision,statusCheckRollup 2>/dev/null
```

- Status do PR (open/merged/closed)
- CI checks (pass/fail/pending)
- Review decision (approved/changes_requested/pending)

### Passo 6: Exibir dashboard

```
=== Project Status Dashboard ===

Git:
  Branch: feature/6nw-adaptar-project-iniciar
  Changes: 3 files modified
  Last commit: feat: adapt iniciar command

Beads:
  Open: 17 | In Progress: 4 | Blocked: 12 | Done: 2
  Ready to work: 7

Current Task:
  frankflow-ai-squad-6nw: 2.1 Adaptar /project:iniciar
  Status: in_progress | Priority: P1
  Blocks: frankflow-ai-squad-m27 (2.2 enviar)

Top Recommendations (bv triage):
  1. [0.85] frankflow-ai-squad-6nw - 2.1 Adaptar iniciar (in progress)
  2. [0.72] frankflow-ai-squad-ijy - 2.3 Adaptar status
  3. [0.65] frankflow-ai-squad-w7q - 2.5 Criar triage

Quick Wins:
  - frankflow-ai-squad-jn8: 2.6 Criar /project:graph (low complexity)

Blockers to Clear:
  (nenhum)

GitHub PR:
  Nenhum PR aberto para esta branch

Graph Health:
  Nodes: 18 | Edges: 22 | Critical Path: 5
  Cycles: 0

Next Action:
  → Continuar trabalhando em frankflow-ai-squad-6nw
```

### Passo 7: ClickUp Sprint (opcional)

Se `CLICKUP_API_KEY` configurado:
```bash
curl -s -H "Authorization: $CLICKUP_API_KEY" \
  "https://api.clickup.com/api/v2/list/$LIST_ID/task"
```

Se nao configurado → pular silenciosamente.

## Notas
- Beads e a fonte primaria de dados; ClickUp e complementar (sync opcional)
- Se `bv` nao estiver instalado, fallback para `bd list` + `bd stats`
- O dashboard deve ser rapido (<2s total)
- Usar cores/formatacao markdown para destaque
