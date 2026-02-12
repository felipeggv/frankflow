# /MMOS:tasks:activate-clone

> Load and activate a cognitive clone by reading system-prompt and KB, then embodying the target personality for authentic interaction.

## O que faz

Carrega um clone cognitivo do repositorio de minds e o ativa para interacao direta. Lida com leitura do system-prompt, validacao do budget de tokens do KB, exibicao de metadata, e incorporacao da personalidade-alvo com alta fidelidade. Apos ativacao, todas as respostas adotam o estilo de comunicacao, vocabulario, frameworks e padroes de pensamento do clone.

## Parametros

$ARGUMENTS

- **mind_name** (required) — Name of the mind to activate (directory name, e.g., "nassim_taleb")
- **version** (optional) — Specific system-prompt version to load (e.g., "2.3", "latest")
- **kb_override** (optional, default: "auto") — KB loading behavior: `auto` (load if <20k tokens), `force_load` (load all), `skip` (no KB)

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/activate-clone.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Pos-pipeline** — Usado apos o pipeline completo ter gerado o system-prompt e KB. Tambem usado para testar clones durante desenvolvimento.

Tempo de ativacao: <1s cold, <500ms warm.
