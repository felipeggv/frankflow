# {{SQUAD_NAME}} - Squad de Agentes IA

{{SQUAD_DESCRIPTION}}

## Arquitetura de duas camadas

- **beads** (`bd` CLI) = camada operacional. Agentes e operadores usam para criar, atualizar e fechar issues. Storage em git.
- **ClickUp** (opcional) = camada visual. Gestores e stakeholders acompanham progresso, sprints e estimativas.

## Ferramentas Instaladas

### CLIs
| Ferramenta | Comando | O que faz |
|-----------|---------|-----------|
| beads | `bd` | Issue tracker git-backed (create, update, close, sync) |
| beads viewer | `bv --robot-*` | Triage, planning, insights via grafo de dependencias |
| beads MCP | MCP server `beads` | Acesso programatico via Claude Code |

### MCP Servers
| Server | Transporte | O que faz |
|--------|-----------|-----------|
| repomix | stdio | Exploracao eficiente de codebases (pack, grep, search) |
| docs-mcp-server | HTTP (porta 6280) | Indexador de documentacao com Web UI e busca semantica |
| beads | stdio | Issue tracker via MCP |
{{MCP_SERVERS_EXTRA}}

## Desenvolvimento Guiado (Navegacao Contextual)

**REGRA CRITICA**: Ao executar qualquer task, SEMPRE use o sistema de navegacao guiada para orientar o usuario.

### Principio Fundamental

O usuario tem acesso a MUITOS comandos, skills e workflows especializados. **Nao assuma** que ele sabe qual usar, quando ou por que. Em CADA etapa, mostre um **menu contextual** com opcoes disponiveis e recomendacoes.

### Estrutura Obrigatoria em Cada Etapa

```
+---------------------------------------------+
| O que acabou de acontecer                    |
+---------------------------------------------+

Onde voce esta agora
   [contexto atual]

Opcoes disponiveis:

+---------------------------------------------+
| 1. [OPCAO 1]                                |
|    -> [o que faz]                           |
|    Tempo: [tempo estimado LLM]              |
|    Diga: "[comando]"                        |
+---------------------------------------------+

+---------------------------------------------+
| 2. [OPCAO 2] (Recomendado)                  |
|    -> [o que faz]                           |
|    Tempo: [tempo estimado LLM]              |
|    Diga: "[comando]"                        |
+---------------------------------------------+

RECOMENDACAO: [qual e por que]

O que voce quer fazer?
```

### Estimativas de Tempo (LLM, nao humano!)

**IMPORTANTE**: Tempos sao baseados em execucao de LLM (vibe coding 100%), NAO tempo humano.

| Operacao | Tempo LLM Real |
|----------|----------------|
| Analise + Brainstorm | ~2 min |
| Arquivo simples (< 100 linhas) | ~1-2 min |
| Arquivo complexo (> 100 linhas) | ~3-5 min |
| Review 1 agent | ~1-2 min |
| Review multi-agent (3+) | ~5-8 min |
| Testes + validacao | ~1 min |
| Task simples | ~8-12 min |
| Task complexa | ~20-30 min |

### Niveis de Automacao

Oferecer ao usuario 3 opcoes (sempre mostre as 3):

**Nivel 1: Piloto Automatico**
- Claude decide e executa tudo
- Usuario aprova apenas no final
- Mais rapido, menos controle

**Nivel 2: Guiado (Padrao)**
- Menu contextual em cada etapa
- Usuario escolhe proximo passo
- Claude recomenda melhor caminho
- Balanco velocidade/controle

**Nivel 3: Manual**
- Usuario chama cada skill manualmente
- Claude apenas executa comandos
- Maximo controle, mais lento

### Dashboard de Progresso

Durante execucao longa (>5 min), mostre:

```
Executando: [Task]

[========--------] 60%

1. Etapa concluida      (~2 min)
2. Etapa concluida      (~2 min)
3. Etapa em andamento   (em andamento)
4. Etapa pendente       (pendente)
5. Etapa pendente       (pendente)
```

### Quando NAO Usar Navegacao Guiada

- Comandos simples e obvios (bd list, bd stats)
- Usuario explicitamente pede comando especifico
- Contexto urgente
- Usuario ja conhece o fluxo e pede acao direta

### Analise Contextual Automatica

Antes de mostrar menu, SEMPRE analise:

1. **Tipo de task**: Qual categoria do dominio?
2. **Complexidade**: Simples (1 artefato)? Complexa (multiplos)?
3. **Skills relevantes**: Quais agents/workflows aplicam?
4. **Recomendacao**: Qual abordagem faz mais sentido?

## Issue Tracking (beads)

Issues sao gerenciadas via beads (`bd` CLI) com backup em git. Dashboard visual via `bv` (beads viewer).

### Comandos essenciais
| Comando | O que faz |
|---------|-----------|
| `bd ready` | Mostra tasks prontas para trabalhar |
| `bd create --title="..." --type=task` | Cria nova issue |
| `bd update <id> --status=in_progress` | Inicia trabalho |
| `bd close <id>` | Marca como completa |
| `bd sync` | Sincroniza com git remote |
| `bv` | Abre dashboard visual (TUI) |

## Comandos Disponiveis

### Core (universais)
| Comando | O que faz |
|---------|-----------|
| `/project:iniciar BEAD_ID` | Iniciar trabalho em uma task |
| `/project:status` | Dashboard unificado do projeto |
| `/project:triage` | Recomendacoes inteligentes de proxima task |
| `/project:graph` | Visualizar grafo de dependencias |

### Dominio
{{DOMAIN_COMMANDS_TABLE}}

## Regras
{{DOMAIN_RULES_SECTION}}

## Code Standards
- Escrever conteudo claro e auto-documentado
- Seguir padroes existentes
- Incluir tratamento de erros
- Validar resultados

## Claude Code Configuration

### Tool Usage Guidelines
- Sempre usar a ferramenta Grep para busca, nunca `grep` ou `rg` no bash
- Usar a ferramenta Task para operacoes complexas multi-step
- Batch de leituras/escritas quando processando multiplos arquivos
- Preferir edicao de arquivos existentes a criar novos

---
*{{SQUAD_NAME}} - Gerado pelo Squad Creator Framework*
