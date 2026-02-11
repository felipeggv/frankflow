# Guia de Criacao de Squads

## O que e um Squad?

Um Squad e uma configuracao completa de Claude Code para um dominio especifico. Inclui:
- **CLAUDE.md** - Instrucoes do agente
- **Commands** - Comandos `/project:*` especificos do dominio
- **Rules** - Regras de enforcement
- **Workflows** - Fluxos multi-step
- **Skills** - Skills especializadas
- **Settings** - Plugins habilitados

## Criando um Squad

### Metodo 1: Wizard Interativo (Recomendado)

```bash
/squad:create "Nome do Squad"
```

O wizard guia voce por 6 passos:

1. **Discovery** - Descreva o dominio, processos e equipe
2. **Roles** - Defina papeis de agentes especializados
3. **Workflows** - Mapeie processos para comandos e regras
4. **Tools** - Selecione plugins e MCPs relevantes
5. **Compose** - Gere todos os arquivos do squad
6. **Output** - Monte o diretorio final

### Metodo 2: A partir de Manifesto

Se voce ja tem um `manifest.yaml`:

```bash
/squad:generate caminho/para/manifest.yaml
```

### Metodo 3: A partir de Template

Use um template existente como base:

```bash
/squad:generate squads/templates/accounting/manifest.yaml
```

## Estrutura de um Squad

```
squads/output/<nome>/
├── .claude/
│   ├── CLAUDE.md              # Instrucoes principais
│   ├── settings.json          # Plugins habilitados
│   ├── commands/project/      # Comandos do dominio
│   ├── rules/                 # Regras de enforcement
│   ├── skills/                # Skills especializadas
│   └── workflows/             # Fluxos multi-step
├── AGENTS.md                  # Descricao dos roles
└── manifest.yaml              # Manifesto do squad
```

## Templates Disponiveis

| Template | Dominio | Roles | Commands |
|----------|---------|-------|----------|
| software-dev | Desenvolvimento de Software | 5 | 14 |
| accounting | Contabilidade | 4 | 10 |

Para ver todos: `/squad:list`

## Catalogo de Recursos

### Plugins

O catalogo (`squads/catalog/plugins.yaml`) contém todos os plugins Claude Code organizados por:
- **Universal** - Incluidos em todo squad (compound-engineering, beads)
- **Cross-domain** - Uteis em multiplos dominios (python, docs, review)
- **Domain-specific** - Especificos de um dominio (backend-dev, ui-design)

### MCP Servers

O catalogo (`squads/catalog/mcp-servers.yaml`) contém MCPs disponiveis:
- **repomix** - Exploracao de codebases
- **docs-mcp-server** - Indexacao de documentacao
- **beads** - Issue tracking

### Roles

A biblioteca (`squads/catalog/roles-library.yaml`) contém roles predefinidos para:
- Software Development (5 roles)
- Contabilidade (4 roles)
- Juridico (4 roles)
- Marketing (4 roles)
- Saude (3 roles)
- Educacao (2 roles)
- Ciencia de Dados (3 roles)

## Componentes Core vs Dominio

### Core (incluido em todo squad)
- Navegacao guiada (menus contextuais)
- Commands: iniciar, status, triage, graph
- Rules: exploration-strategy, mcp-usage
- Workflows: start-task, finish-task
- Issue tracking via beads

### Dominio (especifico de cada squad)
- Commands especializados (ex: apurar-impostos)
- Rules do dominio (ex: fiscal-compliance)
- Workflows do dominio (ex: fechamento-mensal)
- Skills correspondentes

## Usando o Squad Gerado

1. Copie `squads/output/<nome>/` para o repositorio do projeto
2. Abra o projeto no Claude Code
3. Os comandos estarao disponiveis via `/project:*`
4. Use `bd` (beads) para task tracking
5. Use `/project:triage` para ver proxima task

## Exemplos de Dominios

### Contabilidade
```
/project:apurar-impostos 01/2026
/project:conciliar-banco Itau 01/2026
/project:fechar-mes 01/2026
/project:validar-sped fiscal 01/2026
/project:gerar-relatorio dre 01/2026
```

### Juridico (futuro)
```
/project:pesquisar-jurisprudencia "tema"
/project:elaborar-peca "tipo" "caso"
/project:controlar-prazos
```

### Marketing (futuro)
```
/project:criar-conteudo "tema"
/project:planejar-campanha "nome"
/project:analisar-metricas 01/2026
```
