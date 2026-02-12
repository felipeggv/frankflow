# /MMOS:tasks:execute-pipeline

> Orchestrate complete end-to-end MMOS pipeline from viability assessment through production-ready system prompt generation.

## O que faz

Coordena todas as 6 fases do pipeline MMOS (Viability, Research, Analysis, Synthesis, Implementation, Testing) com human checkpoints em pontos criticos de decisao e branching inteligente para operacoes greenfield vs brownfield. Suporta execucao completa ou parcial a partir de qualquer fase, com modo preview para avaliacao rapida de viabilidade.

## Parametros

$ARGUMENTS

- **mind_name** (required) — Name of the mind subject (e.g., "naval_ravikant")
- **workflow_mode** (required, default: "greenfield") — `greenfield` (novo clone) ou `brownfield` (atualizar existente)
- **start_phase** (optional, default: "viability") — Fase inicial: `viability`, `research`, `analysis`, `synthesis`, `implementation`, `testing`
- **initial_context** (required) — Contexto sobre por que este mind esta sendo criado/atualizado

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/execute-mmos-pipeline.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

Este comando **e o pipeline inteiro**. Executa todas as 6 fases em sequencia:

1. **VIABILITY** — APEX + ICP scoring, GO/NO-GO decision
2. **RESEARCH** — Source discovery, parallel collection, sources_master.yaml
3. **ANALYSIS** — DNA Mental 8-layer cognitive analysis (Layers 1-8) com human checkpoints em Layers 6, 7, 8
4. **SYNTHESIS** — Framework extraction, KB chunking, specialist recommendations
5. **PROMPT** — Identity core, meta axioms, system prompt compilation + human review
6. **TESTING** — Validation tests, fidelity scoring, production approval

Estimativa: 8-12h greenfield (2-3M tokens), 2-4h brownfield (500K-1M tokens), 30min preview (50K tokens).
