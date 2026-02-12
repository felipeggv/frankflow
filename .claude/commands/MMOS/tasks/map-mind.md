# /MMOS:tasks:map-mind

> Ultra-simple command for creating or updating mind clones with full auto-detection.

## O que faz

The `map-mind` command is the **single entry point** for all mind clone operations. It auto-detects whether to create (greenfield) or update (brownfield) a clone, auto-detects the source type (public vs no-public), and routes to the correct workflow with the correct mode. The user does not need to know about greenfield vs brownfield, public vs no-public modes, or which workflow file to use.

## Parametros

$ARGUMENTS

- **person_name** (required) — Name of the person to clone (e.g., "daniel_kahneman", "pedro_valerio")
- **force_mode** (optional) — Override auto-detection. Valid modes: `public`, `no-public-interviews`, `no-public-materials`, `public-update`, `no-public-incremental`, `no-public-migration`
- **materials_path** (optional) — Path to source materials directory. Forces mode to `no-public-materials`

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/map-mind.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

Este comando orquestra o **pipeline completo** de 6 fases, delegando automaticamente para cada fase:

**VIABILITY** (auto se greenfield) > **RESEARCH** > **ANALYSIS** > **SYNTHESIS** > **PROMPT** > **TESTING**

O comando detecta automaticamente em qual fase iniciar baseado no estado atual do mind clone.
