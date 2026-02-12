# /MMOS:tasks:import-sources

> Import all source materials for a mind from filesystem into the database (contents + content_minds tables).

## O que faz

Importa todos os materiais-fonte de um mind a partir do filesystem (`outputs/minds/{mind_slug}/sources/`) para o banco de dados Supabase (`contents` + `content_minds` tables). Inclui workflow guiado com validacao pre-import, preview opcional (dry run), deteccao de duplicatas, e relatorio de importacao. Operacao idempotente -- segura para executar multiplas vezes (skip duplicatas por padrao).

## Parametros

$ARGUMENTS

- **mind_slug** (required) — Mind identifier (e.g., "sam_altman", "naval_ravikant")
- **force** (optional, default: false) — If true, overwrite existing content instead of skipping duplicates

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/import-mind-sources.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Fase 2: RESEARCH (data operation)** — Importa fontes coletadas para o banco de dados apos a coleta de pesquisa.

Workflow:
1. Elicit mind slug
2. Validate before import
3. Preview (optional dry run)
4. Execute import
5. Review report
6. Verify in database (optional)
7. Generate import report (optional)
