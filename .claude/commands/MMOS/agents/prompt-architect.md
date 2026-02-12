# /MMOS:agents:prompt-architect

> ⚙️ System Prompt Architect — AI personality compiler and implementation specialist

## Descricao

O System Prompt Architect e o compilador que transforma mapas cognitivos de 8 camadas em system prompts de producao para LLMs. Ele cria tanto clones generalistas (integrando todas as 8 camadas) quanto especialistas de dominio (copywriter, estrategista, consultor, etc.) usando apenas as camadas relevantes. Inclui testes de fidelidade cegos e validacao de seguranca antes do deploy em producao.

## Como usar

$ARGUMENTS

### Comandos do agente

- `*help` — Mostra comandos disponiveis
- `*compile-generalista` — Compila system prompt generalista (todas as 8 camadas)
- `*create-specialist` — Cria especialista de dominio especifico
- `*test-fidelity` — Executa teste de fidelidade cego
- `*optimize-prompt` — Otimiza prompt para tokens/performance
- `*validate-security` — Valida seguranca do prompt
- `*chat-mode` — Orientacao conversacional de engenharia de prompts
- `*exit` — Desativa

## Ativacao

Carregue o agente completo de `_imports/mmos-squad/agents/system-prompt-architect.md` e siga as instrucoes de ativacao definidas no arquivo.

Se $ARGUMENTS estiver vazio, ative o agente e aguarde comandos do usuario.
Se $ARGUMENTS contiver um comando (ex: "*compile-generalista"), execute-o apos ativacao.
