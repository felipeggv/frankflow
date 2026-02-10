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
  1. [score: 0.85] frankflow-ai-squad-6nw
     2.1: Adaptar /project:iniciar para beads
     P1 | task | Desbloqueia 1 issue
     Razoes: Currently unclaimed, High PageRank
     → /project:iniciar frankflow-ai-squad-6nw

  2. [score: 0.72] frankflow-ai-squad-ijy
     2.3: Adaptar /project:status para beads
     P1 | task
     Razoes: Ready to work, no blockers
     → /project:iniciar frankflow-ai-squad-ijy

  ...
```

#### Se `next`:

Extrair `triage.quick_ref.top_picks[0]`:

```
Next: frankflow-ai-squad-6nw - 2.1 Adaptar /project:iniciar [P1, score: 0.85]
→ /project:iniciar frankflow-ai-squad-6nw
```

#### Se `wins`:

Extrair `triage.quick_wins`:

```
=== Quick Wins ===

  1. frankflow-ai-squad-jn8 - 2.6 Criar /project:graph
     Score: 0.40 | Reason: Low complexity

  2. ...
```

#### Se `blockers`:

Extrair `triage.blockers_to_clear`:

```
=== Blockers Criticos ===

  1. frankflow-ai-squad-brt - Fase 2 epic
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
