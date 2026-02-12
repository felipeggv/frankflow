# /MMOS:agents:mind-mapper

> 🧠 Mind Mapper — Core orchestrator for the MMOS mind cloning pipeline

## Descricao

O Mind Mapper e o orquestrador principal do pipeline MMOS (Mind Mapping OS). Ele coordena as 6 fases completas (Viability, Research, Analysis, Synthesis, Implementation, Testing) para transformar genios em clones cognitivos de IA com 94% de fidelidade. Utiliza o sistema de auto-deteccao Epic E001, onde um unico comando `*map {name}` cuida de tudo automaticamente.

## Como usar

$ARGUMENTS

### Comandos do agente

- `*map {name}` — Comando principal: auto-detecta tudo e cria/atualiza clone cognitivo
- `*help` — Mostra comandos disponiveis e capacidades
- `*viability {name}` — Verificacao rapida de viabilidade (APEX + ICP scoring)
- `*status {name}` — Mostra progresso atual e proximos passos para uma mente
- `*estimate {name}` — Estima tempo/tokens para uma mente especifica
- `*phase {phase} {name}` — Executa fase especifica (viability, research, analysis, synthesis, implementation, testing)
- `*chat-mode` — Modo conversacional para orientacao de mind mapping
- `*exit` — Desativa e retorna ao modo base

## Ativacao

Carregue o agente completo de `_imports/mmos-squad/agents/mind-mapper.md` e siga as instrucoes de ativacao definidas no arquivo.

Se $ARGUMENTS estiver vazio, ative o agente e aguarde comandos do usuario.
Se $ARGUMENTS contiver um comando (ex: "*map sam_altman"), execute-o apos ativacao.
