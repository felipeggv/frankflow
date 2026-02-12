# /MMOS:tasks:research

> Execute systematic source discovery and parallel collection workflow for cognitive analysis.

## O que faz

Orquestra a fase de Research (Fase 2) do pipeline MMOS: descobre fontes disponiveis em multiplos tipos de conteudo, prioriza por qualidade/relevancia, executa coleta paralela em batches, e compila o inventario `sources_master.yaml` que alimenta todas as fases subsequentes de analise. Coleta paralela reduz o tempo da fase de pesquisa em 60% comparado com coleta sequencial.

## Parametros

$ARGUMENTS

- **mind_name** (required) — Subject being mapped
- **mode** (required, default: "full") — `discovery` (identificar fontes), `collection` (coletar fontes), `master_compilation` (compilar inventario), `full` (discovery + collection + compilation)
- **prd_path** (optional, default: auto) — Path to PRD file
- **viability_report_path** (optional, default: auto) — Path to viability assessment output
- **known_sources** (optional) — User-provided high-quality sources to prioritize
- **time_constraints** (optional) — Time-boxing parameters (max_hours, priority_tiers_only)

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/research-collection.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Fase 2: RESEARCH** — Apos VIABILITY (fase 1, GO decision) e antes de ANALYSIS (fase 3).

Requisitos minimos de saida:
- 15+ fontes totais
- 5+ fontes Tier 1 (alta confianca)
- 3+ tipos de fonte diferentes
- 2+ periodos temporais cobertos

Estimativa: 4-6 horas total (~250K tokens). Discovery: 30-45min, Collection: 3-5h, Compilation: 30min.
