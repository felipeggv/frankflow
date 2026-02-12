# /MMOS:agents:debate

> ⚔️ Debate Orchestrator — Clone debate and fidelity testing via multi-round discussions

## Descricao

O Debate Orchestrator executa debates entre dois clones cognitivos para testar fidelidade e qualidade. Ele orquestra discussoes multi-round usando 6 frameworks de debate (steel_man, oxford, socratic, devils_advocate, hegelian, x_thread), pontua fidelidade em 5 dimensoes (frameworks, estilo, conhecimento, coerencia, personalidade), e gera benchmarks YAML para tracking de QA. Suporta ativacao inline com parametros diretos.

## Como usar

$ARGUMENTS

### Comandos do agente

- `*help` — Mostra todos os comandos disponiveis com descricoes
- `*debate <clone1> <clone2> "<topic>" [--framework steel_man|oxford|socratic|devils_advocate|hegelian|x_thread] [--rounds 3]` — Executa debate com parametros inline
- `*frameworks` — Explica todos os 6 frameworks de debate com casos de uso
- `*list-minds` — Mostra todos os clones disponiveis para debates
- `*benchmark <debate_id>` — Mostra relatorio detalhado de benchmark de debate anterior
- `*compare <clone_name>` — Compara performance de um clone em todos os debates
- `*leaderboard` — Mostra ranking de clones por pontuacao geral de fidelidade
- `*exit` — Desativa Debate Orchestrator e retorna ao modo base

## Ativacao

Carregue o agente completo de `_imports/mmos-squad/agents/debate.md` e siga as instrucoes de ativacao definidas no arquivo.

Se $ARGUMENTS estiver vazio, ative o agente e aguarde comandos do usuario.
Se $ARGUMENTS contiver um comando (ex: "*debate sam_altman elon_musk "AI open source""), execute-o apos ativacao.
