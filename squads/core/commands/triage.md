# /project:triage - Triage inteligente de tasks

## Descricao
Mostra recomendacoes inteligentes de qual task trabalhar a seguir, baseado em analise de grafo (PageRank, betweenness, critical path) via beads viewer.

## Parametro
$ARGUMENTS = (opcional):
- (vazio) → top 5 recomendacoes
- `next` → apenas o top 1 (para agentes)
- `wins` → quick wins (baixa complexidade, alto impacto)
- `blockers` → blockers criticos para desbloquear

## Fluxo

### Passo 1: Rodar triage

```bash
bv --robot-triage --format json
```

### Passo 2: Processar e formatar output

#### Se argumento vazio (top 5):

Extrair `triage.recommendations` (primeiros 5) e formatar:

```
=== Triage: Recomendacoes ===

Resumo: X abertas | Y prontas | Z bloqueadas | W em andamento

Top 5 Recomendacoes:
  1. [score: 0.85] $BEAD_1
     $TITLE_1
     P1 | task | Desbloqueia 1 issue
     Razoes: Currently unclaimed, High PageRank
     → /project:iniciar $BEAD_1

  2. [score: 0.72] $BEAD_2
     $TITLE_2
     P1 | task
     Razoes: Ready to work, no blockers
     → /project:iniciar $BEAD_2

  ...
```

#### Se `next`:

Extrair `triage.quick_ref.top_picks[0]`:

```
Next: $BEAD_ID - $TITLE [P1, score: 0.85]
→ /project:iniciar $BEAD_ID
```

#### Se `wins`:

Extrair `triage.quick_wins`:

```
=== Quick Wins ===

  1. $BEAD_1 - $TITLE_1
     Score: 0.40 | Reason: Low complexity

  2. ...
```

#### Se `blockers`:

Extrair `triage.blockers_to_clear`:

```
=== Blockers Criticos ===

  1. $BEAD_1 - $TITLE_1
     Bloqueia: 7 issues
     Acao: Fechar para desbloquear subtasks

  (ou: Nenhum blocker critico encontrado)
```

### Passo 3: Sugerir proxima acao

Sempre terminar com sugestao concreta:
```
Proxima acao sugerida:
  /project:iniciar $TOP_PICK_ID
```

## Notas
- Requer `bv` instalado (beads viewer)
- Se `bv` nao disponivel, fallback para `bd ready`
- Output formatado para leitura humana (nao JSON)
- Para output JSON raw, usar diretamente: `bv --robot-triage --format json`
