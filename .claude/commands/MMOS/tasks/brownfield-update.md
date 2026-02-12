# /MMOS:tasks:brownfield-update

> Execute safe incremental updates to existing production minds without full reprocessing (60-75% resource savings).

## O que faz

Executa atualizacoes incrementais em clones MMOS existentes sem reprocessamento completo do pipeline. Lida com integracao de novas fontes, re-analise direcionada de camadas especificas, versionamento de prompts, testes de regressao, e seguranca de rollback. Alcanca 60-75% de economia de recursos vs greenfield completo, mantendo fidelidade e estabilidade de producao.

## Parametros

$ARGUMENTS

- **mind_name** (required) — Existing mind being updated
- **update_type** (required) — `new_sources` (integrar novas fontes), `layer_update` (re-analisar camadas especificas), `framework_refinement` (refinar frameworks), `contradiction_resolution` (resolver contradicoes), `full` (brownfield completo)
- **rollback_enabled** (required, default: true) — Habilitar backup e rollback automatico

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/brownfield-update.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Alternativa ao pipeline greenfield completo** — Usado quando o mind ja existe em producao.

Workflow brownfield:
1. Backup current state
2. Integrate new sources (if any)
3. Differential analysis on affected layers
4. Update affected artifacts
5. Iterate system prompt (if warranted)
6. Human review + regression testing
7. Deploy or rollback

Estimativa: 2-4 horas (500K-1M tokens) vs 8-12h greenfield.
