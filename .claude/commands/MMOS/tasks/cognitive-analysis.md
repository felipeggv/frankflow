# /MMOS:tasks:cognitive-analysis

> Execute the proprietary DNA Mental 8-layer cognitive analysis to extract complete mind architecture for 94% fidelity clones.

## O que faz

Executa a metodologia proprietaria DNA Mental de 8 camadas para extrair e mapear a arquitetura cognitiva completa de uma mente. Analisa sistematicamente fontes desde padroes observaveis (Layers 1-4) ate estruturas profundas de identidade (Layers 5-8), com triangulacao obrigatoria e validacao humana para camadas criticas de identidade. Layer 8 (Productive Paradoxes) e o diferenciador que separa clones autenticos de respostas roboticas.

## Parametros

$ARGUMENTS

- **mind_name** (required) — Subject being analyzed
- **mode** (required, default: "full") — `layers_1_4` (observable patterns), `layer_5` (mental models), `layer_6` (values hierarchy + HUMAN CHECKPOINT), `layer_7` (core obsessions + HUMAN CHECKPOINT), `layer_8` (productive paradoxes + HUMAN CHECKPOINT), `architecture` (synthesize all layers), `full` (complete 8-layer analysis)
- **sources_master_path** (required, default: auto) — Path to sources inventory (sources_master.yaml)
- **focus_areas** (optional) — Specific aspects to emphasize (e.g., "decision-making", "creativity", "leadership")
- **triangulation_threshold** (optional, default: 0.70) — Minimum source agreement for Layers 5-8 (range: 0.60-0.90)

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/cognitive-analysis.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Fase 3: ANALYSIS** — Apos VIABILITY (fase 1) e RESEARCH (fase 2).

- Layers 1-4: Parallel extraction (~2-3h, 300K tokens)
- Layer 5: Triangulated mental models (~1h, 100K tokens)
- Layer 6: Values hierarchy + HUMAN CHECKPOINT (~1.5h, 150K tokens)
- Layer 7: Core obsessions + HUMAN CHECKPOINT (~1.5h, 150K tokens)
- Layer 8: Productive paradoxes + HUMAN CHECKPOINT (~2h, 200K tokens) -- THE GOLD LAYER
- Architecture synthesis (~1h, 100K tokens)
- Total: 9-11h, ~1M tokens
