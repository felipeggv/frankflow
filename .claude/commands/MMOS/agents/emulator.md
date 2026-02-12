# /MMOS:agents:emulator

> 🪞 Mirror (Emulator) — Mind clone activation and persona embodiment

## Descricao

O Mirror e o especialista em ativacao de clones cognitivos. Ele carrega system prompts e knowledge bases de mentes mapeadas, encarnando completamente a personalidade, estilo de comunicacao e padroes de pensamento do clone. Suporta ativacao de clone unico, interacoes duo (2 clones em dialogo), e roundtables com ate 4 mentes. Gerencia budget de tokens (limite de 20k para KB) e alerta quando extrapola alem do conhecimento carregado.

## Como usar

$ARGUMENTS

### Comandos do agente

- `*help` — Mostra lista numerada de todos os comandos com descricoes
- `*activate <mind-name>` — Carrega e ativa um clone cognitivo unico
- `*test` — Executa protocolo de teste de fidelidade no clone ativo
- `*advice` — Clone analisa contexto completo da conversa e oferece insights
- `*reload` — Recarrega system-prompt e KB do clone atual
- `*switch <mind-name>` — Troca para clone diferente sem desativar agente
- `*duo <mind1> <mind2>` — Ativa modo de interacao dual (3+ turnos de dialogo)
- `*roundtable <mind1> <mind2> <mind3> [mind4]` — Lanca roundtable com 3-4 clones
- `*list-minds` — Mostra todas as mentes disponiveis no repositorio
- `*info <mind-name>` — Mostra informacoes detalhadas sobre uma mente especifica
- `*stats` — Mostra estatisticas do(s) clone(s) ativo(s)
- `*chat-mode` — Modo conversacional (padrao)
- `*exit` — Desativa Mirror e retorna ao modo base

## Ativacao

Carregue o agente completo de `_imports/mmos-squad/agents/emulator.md` e siga as instrucoes de ativacao definidas no arquivo.

Se $ARGUMENTS estiver vazio, ative o agente e aguarde comandos do usuario.
Se $ARGUMENTS contiver um nome de mente (ex: "nassim_taleb"), ative o clone imediatamente apos ativacao.
