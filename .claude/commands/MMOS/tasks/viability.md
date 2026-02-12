# /MMOS:tasks:viability

> Evaluate mind mapping candidate viability through APEX scoring (6 dimensions) and ICP (Ideal Clone Profile) matching.

## O que faz

Avalia se um candidato a mind clone vale o investimento de tempo, tokens e esforco atraves de APEX scoring sistematico (Availability, Public Persona, Expertise Depth, X-Factor, Temporal Relevance, Value Density) e ICP matching. Economiza 40% de tokens ao rejeitar candidatos de baixa viabilidade antes das fases caras de pesquisa e analise. Fornece decisao GO/NO-GO com projecoes de ROI.

## Parametros

$ARGUMENTS

- **mind_name** (required) — Subject to evaluate (e.g., "Naval Ravikant", "Seth Godin")
- **mode** (required, default: "full") — `apex` (APEX scoring only), `icp` (ICP match only), `full` (APEX + ICP + recommendation), `prd_generation` (generate PRD after GO decision)
- **initial_context** (required) — Why this mind is being considered
- **target_icp** (optional) — Specific use case or audience (e.g., "startup founders", "enterprise sales teams")
- **constraints** (optional) — Time, budget, or quality requirements (max_time_hours, max_tokens, min_quality_score)

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/viability-assessment.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Fase 1: VIABILITY** — Este e o ponto de entrada do pipeline. Determina GO/NO-GO antes de qualquer investimento significativo.

- APEX < 50: Auto-reject
- APEX 50-74: Human review
- APEX >= 75: Auto-approve

Tempo estimado: 15-30 min para full assessment (~50K tokens).
