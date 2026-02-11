# /project:status - Mostrar status do projeto

## Descricao
Exibe dashboard unificado: beads triage, grafo de dependencias e metricas do projeto.

## Parametro
$ARGUMENTS = (opcional):
- (vazio) → dashboard completo
- `triage` → focar em recomendacoes do bv
- `graph` → focar em metricas do grafo

## Fluxo

### Passo 1: Beads Triage (fonte primaria)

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
- `quick_wins` → vitorias rapidas
- `blockers_to_clear` → blockers criticos

### Passo 2: Beads Insights (metricas do grafo)

```bash
bv --robot-insights --format json
```

Extrair metricas-chave:
- Total de nodes e edges
- Critical path length
- Ciclos detectados (se houver)
- Issues com maior PageRank (mais influentes)

### Passo 3: Task atual (se houver in_progress)

```bash
bd list --status=in_progress --json
```

Mostrar detalhes da task atual:
- Titulo, status, prioridade
- Dependencias (bloqueando / dependem desta)
- Labels

### Passo 4: Exibir dashboard

```
=== Project Status Dashboard ===

Beads:
  Open: 17 | In Progress: 4 | Blocked: 12 | Done: 2
  Ready to work: 7

Current Task:
  $BEAD_ID: $TITLE
  Status: in_progress | Priority: P1

Top Recommendations (bv triage):
  1. [0.85] $BEAD_1 - $TITLE_1 (in progress)
  2. [0.72] $BEAD_2 - $TITLE_2
  3. [0.65] $BEAD_3 - $TITLE_3

Quick Wins:
  - $BEAD_QW: $TITLE_QW (low complexity)

Blockers to Clear:
  (nenhum)

Graph Health:
  Nodes: 18 | Edges: 22 | Critical Path: 5
  Cycles: 0

Next Action:
  → Continuar trabalhando em $CURRENT_TASK
```

## Notas
- Beads e a fonte primaria de dados
- Se `bv` nao estiver instalado, fallback para `bd list` + `bd stats`
- O dashboard deve ser rapido (<2s total)
- Usar cores/formatacao markdown para destaque
