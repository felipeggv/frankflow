# Synkra AIOS - Field Manual

Guia pratico para desenvolvimento assistido por IA com o framework Synkra AIOS.

## Indice

| # | Arquivo | Conteudo |
|---|---------|----------|
| 1 | [Quick Reference](01-quick-reference.md) | Cheat sheet dos comandos mais usados |
| 2 | [Arquitetura do Framework](02-architecture.md) | Estrutura de pastas, camadas, como tudo se conecta |
| 3 | [Agentes](03-agents.md) | Os 13 agentes, seus papeis e comandos principais |
| 4 | [Greenfield do Zero](04-greenfield-workflow.md) | Passo a passo para iniciar um projeto do zero |
| 5 | [Brownfield (Projeto Existente)](05-brownfield-workflow.md) | Como evoluir, modernizar ou auditar um projeto existente |
| 6 | [Squads Customizados](06-squad-creation.md) | Como criar agentes e workflows para seu dominio |
| 7 | [Contexto e Memoria](07-context-and-memory.md) | Como o framework gerencia contexto e persiste estado entre sessoes |

## Quando usar o que

| Situacao | Acao |
|----------|------|
| Projeto novo, nao sei por onde comecar | [Greenfield do Zero](04-greenfield-workflow.md) |
| Projeto existente, quero adicionar features | [Brownfield](05-brownfield-workflow.md) |
| Projeto existente, quero auditar divida tecnica | [Brownfield - Discovery](05-brownfield-workflow.md#opcao-a-auditoria-completa-brownfield-discovery) |
| Quero saber qual agente usar | [Agentes](03-agents.md) |
| Esqueci um comando | [Quick Reference](01-quick-reference.md) |
| Preciso de agentes especializados no meu dominio | [Squads Customizados](06-squad-creation.md) |
| Preocupado com perda de contexto/estado | [Contexto e Memoria](07-context-and-memory.md) |

## TL;DR - O Minimo Absoluto

**Projeto novo:**
```
@aios-master
*workflow greenfield-fullstack
```

**Projeto existente:**
```
@aios-master
*workflow brownfield-fullstack
```

O Orion orquestra tudo. Ele te diz qual agente ativar, quando, e o que fazer.
