# Guia de Autoria de Templates

## Visao Geral

Templates sao modelos reutilizaveis para criar squads. Cada template define a configuracao completa de um dominio.

## Estrutura de um Template

```
squads/templates/<dominio>/
├── manifest.yaml           # Manifesto (obrigatorio)
├── commands/               # Comandos do dominio
│   └── *.md
├── rules/                  # Regras do dominio
│   └── *.md
├── skills/                 # Skills do dominio
│   └── <nome>/SKILL.md
├── workflows/              # Workflows do dominio
│   └── *.md
├── lib/                    # Bibliotecas auxiliares (opcional)
│   └── *.js
└── devcontainer-overlay/   # Extras de devcontainer (opcional)
```

## Criando um Novo Template

### Passo 1: Manifesto

Crie `squads/templates/<dominio>/manifest.yaml`:

```yaml
squad:
  id: <dominio>
  name: "Nome do Squad"
  domain: <dominio>
  description: "Descricao breve"
  language: pt-BR

roles:
  - id: <role-id>
    name: "Nome do Role"
    description: "O que faz"
    focus: ["area1", "area2"]
    plugins: [plugin1, plugin2]

plugins:
  universal:
    - compound-engineering@every-marketplace
    - beads@beads-marketplace
  domain:
    - <plugin-id>@<marketplace>

mcp_servers:
  universal: [repomix, docs-mcp-server, beads]
  domain: []

commands:
  core: [iniciar, status, triage, graph]
  domain:
    - comando1
    - comando2

rules:
  core: [exploration-strategy, mcp-usage]
  domain:
    - regra1
    - regra2

task_lifecycle:
  statuses: [backlog, ready, doing, review, done]
  tracking: beads
```

### Passo 2: Commands

Cada comando segue o formato:

```markdown
# /project:<nome> - Descricao curta

## Descricao
O que o comando faz.

## Parametro
$ARGUMENTS = descricao dos parametros

## Fluxo

### Passo 1: ...
### Passo 2: ...

## Notas
- Observacoes importantes
```

### Passo 3: Rules

Cada regra segue o formato:

```markdown
# Nome da Regra

## Objetivo
Por que esta regra existe.

## Regras
- Regra 1
- Regra 2

## Validacoes
O que e verificado e como.

## Alertas
Quando alertar o usuario.
```

### Passo 4: Skills

Cada skill tem um diretorio com SKILL.md:

```markdown
# Skill: Nome

Descricao breve.

## Uso
```
/project:<comando> [argumentos]
```

## Fluxo
1. Passo 1
2. Passo 2
```

### Passo 5: Workflows

Cada workflow descreve um fluxo multi-step:

```markdown
# Workflow: Nome

Descricao do fluxo.

## Decision Tree
(arvore de decisao)

## Sequencia
(passos detalhados)

## Checklist
(items de verificacao)
```

## Boas Praticas

### Nomenclatura
- Commands: verbos no infinitivo (`apurar-impostos`, `conciliar-banco`)
- Rules: substantivos (`fiscal-compliance`, `data-privacy`)
- Workflows: substantivos (`fechamento-mensal`, `apuracao-fiscal`)
- Skills: mesmo nome do comando

### Conteudo
- Cada comando deve ser auto-contido (Claude consegue executar sem contexto extra)
- Regras devem ter exemplos concretos
- Workflows devem ter checklist verificavel
- Skills devem ser concisas (o detalhe esta no comando)

### Plugins
- So inclua plugins que o dominio realmente usa
- Universal (compound-engineering, beads) sao sempre incluidos
- Verifique o catalogo (`squads/catalog/plugins.yaml`) para opcoes

### Roles
- Defina roles baseados em papeis reais do dominio
- Cada role deve ter foco claro e nao sobrepor demais
- Atribua plugins especificos a cada role

## Testando o Template

1. Gere um squad: `/squad:generate squads/templates/<dominio>/manifest.yaml`
2. Verifique o output em `squads/output/<dominio>/`
3. Confirme que CLAUDE.md esta completo
4. Confirme que settings.json tem os plugins corretos
5. Confirme que todos os commands, rules e skills estao presentes
6. Teste beads integration: crie e liste tasks

## Contribuindo com Templates

1. Crie o template em `squads/templates/<dominio>/`
2. Preencha todos os arquivos obrigatorios
3. Adicione roles ao catalogo (`squads/catalog/roles-library.yaml`)
4. Teste gerando o squad
5. Documente no `squads/catalog/` se necessario
