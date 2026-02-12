# Namespace Standard — FrankFlow Command Convention

**Version**: 1.0.0
**Status**: ACTIVE

## Formato

```
/{FRAMEWORK}:{entidade}:{nome}
```

### Componentes

| Componente | Descricao | Exemplos |
|---|---|---|
| **FRAMEWORK** | Sistema/produto (CAPS) | `FF`, `MMOS`, `AUTOMEDIA` |
| **entidade** | Tipo do recurso (lowercase) | `commands`, `agents`, `tasks`, `skills`, `minds` |
| **nome** | Identificador (kebab-case) | `iniciar`, `mind-mapper`, `test-fidelity` |

### Regex

```regex
^/[A-Z][A-Z0-9]*:[a-z]+:[a-z0-9-]+$
```

## Frameworks Registrados

| Sigla | Nome Completo | Dominio | Entidades |
|---|---|---|---|
| **FF** | FrankFlow | Workflow de producao (dev, deploy, PM) | commands, tasks, skills |
| **MMOS** | Mind Mapping OS | Clonagem cognitiva e minds | agents, tasks, minds |

### Como registrar novo framework

1. Escolha sigla de 2-5 letras (CAPS)
2. Crie diretorio em `.claude/commands/{SIGLA}/`
3. Adicione subdiretorios por entidade
4. Atualize esta tabela

## Entidades

| Entidade | O que e | Quando usar |
|---|---|---|
| `commands` | Acoes de workflow (iniciar, enviar, testar) | Comandos de dia-a-dia do dev |
| `tasks` | Operacoes complexas (create-squad, execute-pipeline) | Tasks multi-step |
| `agents` | Agentes IA especializados | Ativar um agente com persona |
| `skills` | Capabilities reutilizaveis | Skills do Claude Code |
| `minds` | Clones cognitivos (MMOS-only) | Ativar/consultar uma mind |

## Mapeamento Completo

### FF (FrankFlow)

#### /FF:commands:*

| Comando | O que faz | Alias de |
|---|---|---|
| `/FF:commands:iniciar` | Iniciar trabalho em task | `/project:iniciar` |
| `/FF:commands:enviar` | Criar PR e atualizar status | `/project:enviar` |
| `/FF:commands:testar` | Rodar testes e validacoes | `/project:testar` |
| `/FF:commands:corrigir` | Corrigir issues do review | `/project:corrigir` |
| `/FF:commands:status` | Status do projeto | `/project:status` |
| `/FF:commands:triage` | Triage inteligente | `/project:triage` |
| `/FF:commands:graph` | Grafo de dependencias | `/project:graph` |
| `/FF:commands:greenfield` | Criar projeto do zero | `/project:greenfield` |
| `/FF:commands:brownfield` | Organizar projeto existente | `/project:brownfield` |
| `/FF:commands:beads-sync` | Sync beads <-> ClickUp | `/project:beads-sync` |
| `/FF:commands:clickup-criar` | Criar projeto no ClickUp | `/project:clickup-criar` |
| `/FF:commands:clickup-popular` | Popular ClickUp | `/project:clickup-popular` |
| `/FF:commands:clickup-sprint` | Organizar sprints | `/project:clickup-sprint` |
| `/FF:commands:clickup-sync` | Sync ClickUp <-> local | `/project:clickup-sync` |

#### /FF:tasks:*

| Comando | O que faz | Alias de |
|---|---|---|
| `/FF:tasks:create-squad` | Criar squad de agentes | `/squad:create` |
| `/FF:tasks:generate-squad` | Gerar squad de manifesto | `/squad:generate` |
| `/FF:tasks:list-squads` | Listar squads e templates | `/squad:list` |

### MMOS (Mind Mapping OS)

#### /MMOS:agents:*

| Comando | Agente | O que faz |
|---|---|---|
| `/MMOS:agents:mind-mapper` | Mind Mapper | Orquestrador principal, `*map {nome}` |
| `/MMOS:agents:cognitive-analyst` | Cognitive Analyst | Analise DNA Mental 8 layers |
| `/MMOS:agents:identity-analyst` | Identity Analyst | Valores, obsessoes, paradoxos (L6-L8) |
| `/MMOS:agents:synthesis-expert` | Charlie Synthesis | Sintese de frameworks e KB |
| `/MMOS:agents:research-specialist` | Research Specialist | Descoberta e coleta de sources |
| `/MMOS:agents:prompt-architect` | System Prompt Architect | Compilador de personalidade IA |
| `/MMOS:agents:mind-pm` | Mind PM | Gerente do pipeline |
| `/MMOS:agents:debate` | Debate Engine | Debate entre clones e fidelidade |
| `/MMOS:agents:emulator` | Emulator | Ativacao de clone |
| `/MMOS:agents:data-importer` | Data Importer | Import de conteudo |

#### /MMOS:tasks:*

| Comando | O que faz | Fase |
|---|---|---|
| `/MMOS:tasks:map-mind` | Mapeamento completo de mind | Full pipeline |
| `/MMOS:tasks:execute-pipeline` | Pipeline 6 fases end-to-end | Full pipeline |
| `/MMOS:tasks:viability` | Assessment APEX + ICP | Phase 1 |
| `/MMOS:tasks:research` | Coleta de sources | Phase 2 |
| `/MMOS:tasks:cognitive-analysis` | Analise 8 layers | Phase 3 |
| `/MMOS:tasks:core-essence` | Extracao de identidade core | Phase 3 |
| `/MMOS:tasks:values-analysis` | Hierarquia de valores | Phase 3 |
| `/MMOS:tasks:activate-clone` | Ativar clone | Post-pipeline |
| `/MMOS:tasks:test-fidelity` | Testar fidelidade | Phase 6 |
| `/MMOS:tasks:brownfield-update` | Atualizar clone existente | Brownfield |
| `/MMOS:tasks:import-sources` | Importar sources | Phase 2 |

## Backward Compatibility

Os comandos antigos (`/project:*`, `/squad:*`) continuam funcionando.
Os novos (`/FF:*`, `/MMOS:*`) sao aliases que redirecionam pros originais.

Migracao gradual: novos comandos usam o padrao novo, antigos sao mantidos.

## Estrutura de Diretorios

```
.claude/commands/
├── project/           ← legacy (mantido)
│   ├── iniciar.md
│   ├── enviar.md
│   └── ...
├── squad/             ← legacy (mantido)
│   ├── create.md
│   └── ...
├── FF/                ← novo namespace
│   ├── commands/
│   │   ├── iniciar.md
│   │   ├── enviar.md
│   │   └── ...
│   └── tasks/
│       ├── create-squad.md
│       └── ...
└── MMOS/              ← novo namespace
    ├── agents/
    │   ├── mind-mapper.md
    │   ├── emulator.md
    │   └── ...
    └── tasks/
        ├── map-mind.md
        ├── viability.md
        └── ...
```

---

*FrankFlow Namespace Standard v1.0.0*
