# Plano: Squad Creator - Criador de Squads de Agentes IA

## Contexto

O projeto `frankflow-ai-squad` hoje e um meta-framework focado em **desenvolvimento de software** (vibe coding). Todo o comportamento do Claude Code e definido por arquivos Markdown em `.claude/` (comandos, skills, regras, workflows). O objetivo e generalizar esse framework para criar "squads" de agentes IA para **qualquer dominio** (contabilidade, juridico, marketing, etc.), gerando a configuracao completa em um diretorio de output pronto para uso.

**Abordagem escolhida**: Claude-driven (sem codigo, apenas Markdown/YAML)
**Destino**: Diretorio de output local (`./squads/output/<nome-squad>/`)

---

## Arquitetura Proposta

### Visao Geral

```
frankflow-ai-squad/
├── .claude/                              # Squad ATIVO (software-dev, como hoje)
│   ├── CLAUDE.md
│   ├── settings.json
│   ├── commands/project/*.md
│   ├── commands/squad/*.md               # [NOVO] Comandos /squad:*
│   ├── rules/*.md
│   ├── skills/project-*/SKILL.md
│   └── workflows/*.md
│
├── squads/                               # [NOVO] Framework de squads
│   ├── core/                             # Componentes universais (base de todo squad)
│   │   ├── claude-base.md                # Template base do CLAUDE.md
│   │   ├── settings-base.json            # Plugins universais
│   │   ├── commands/                     # Comandos universais
│   │   │   ├── iniciar.md
│   │   │   ├── status.md
│   │   │   ├── triage.md
│   │   │   └── graph.md
│   │   ├── rules/                        # Regras universais
│   │   │   ├── exploration-strategy.md
│   │   │   └── mcp-usage.md
│   │   ├── skills/                       # Skills universais
│   │   │   ├── iniciar/SKILL.md
│   │   │   └── status/SKILL.md
│   │   └── workflows/                    # Workflows universais
│   │       ├── start-task.md
│   │       └── finish-task.md
│   │
│   ├── templates/                        # Templates de dominio
│   │   ├── software-dev/                 # Squad atual extraido como template
│   │   │   ├── manifest.yaml             # Manifesto do squad
│   │   │   ├── commands/                 # Comandos especificos do dominio
│   │   │   ├── rules/                    # Regras especificas
│   │   │   ├── skills/                   # Skills especificas
│   │   │   ├── workflows/               # Workflows especificos
│   │   │   └── devcontainer-overlay/     # Extras do devcontainer
│   │   │
│   │   └── accounting/                   # Exemplo: Contabilidade
│   │       ├── manifest.yaml
│   │       ├── commands/
│   │       ├── rules/
│   │       ├── skills/
│   │       └── workflows/
│   │
│   ├── catalog/                          # Catalogo de recursos
│   │   ├── plugins.yaml                  # Plugins por dominio
│   │   ├── mcp-servers.yaml              # MCPs por dominio
│   │   └── roles-library.yaml            # Biblioteca de roles predefinidos
│   │
│   └── output/                           # [GITIGNORED] Squads gerados
│       └── <nome-squad>/                 # Output completo pronto para uso
│           ├── .claude/
│           ├── .devcontainer/
│           ├── AGENTS.md
│           └── docs/
│
├── .devcontainer/                        # Devcontainer do template factory
└── docs/guides/
    └── squad-creation.md                 # [NOVO] Guia de criacao de squads
```

### Fluxo de Geracao

```
Usuario: /squad:create "Contabilidade XYZ"
    |
    v
[Passo 1: Discovery]
    Perguntas sobre dominio, processos, equipe
    → Gera: manifest.yaml (rascunho)
    |
    v
[Passo 2: Roles]
    Define papeis/agentes especializados
    → Completa: manifest.yaml (roles)
    |
    v
[Passo 3: Workflows]
    Mapeia processos → comandos e regras
    → Gera: commands/*.md, rules/*.md, workflows/*.md
    |
    v
[Passo 4: Tools]
    Seleciona plugins e MCPs do catalogo
    → Gera: settings.json, setup-mcp.sh
    |
    v
[Passo 5: Compose]
    Monta CLAUDE.md (core + dominio)
    → Gera: .claude/CLAUDE.md completo
    |
    v
[Passo 6: Generate]
    Copia core + dominio → output/
    Gera devcontainer, AGENTS.md
    → Squad pronto em squads/output/<nome>/
```

---

## Manifesto do Squad (`manifest.yaml`)

O manifesto e o documento central que define um squad. Claude le o manifesto + os templates de referencia para gerar todos os arquivos.

```yaml
squad:
  id: accounting-xyz
  name: "Contabilidade XYZ"
  domain: accounting
  description: "Squad para escritorio de contabilidade"
  language: pt-BR
  extends: null  # Pode herdar de outro squad

roles:
  - id: fiscal
    name: "Especialista Fiscal"
    description: "Apuracao de impostos, SPED, NFe, DCTF"
    focus: ["fiscal-compliance", "tax-calculation", "sped"]
    plugins: [python-development, code-documentation]

  - id: contabil
    name: "Analista Contabil"
    description: "Balancetes, DRE, conciliacao bancaria"
    focus: ["financial-statements", "reconciliation", "audit"]
    plugins: [comprehensive-review]

  - id: dp
    name: "Especialista DP"
    description: "Folha de pagamento, eSocial, ferias, rescisao"
    focus: ["payroll", "esocial", "labor-law"]
    plugins: [python-development]

plugins:
  universal:
    - compound-engineering@every-marketplace
    - beads@beads-marketplace
  domain:
    - python-development@claude-code-workflows
    - code-documentation@claude-code-workflows
    - comprehensive-review@claude-code-workflows

mcp_servers:
  universal: [repomix, docs-mcp-server, beads]
  domain: []

commands:
  core: [iniciar, status, triage, graph]
  domain:
    - apurar-impostos
    - conciliar-banco
    - gerar-balancete
    - fechar-mes
    - validar-sped
    - gerar-relatorio

rules:
  core: [exploration-strategy, mcp-usage]
  domain:
    - fiscal-compliance
    - document-standards
    - data-privacy

task_lifecycle:
  statuses: [backlog, ready, doing, review, done]
  tracking: beads
```

---

## Implementacao - 6 Fases

### Fase 1: Infraestrutura base (criar `squads/`)

**Arquivos a criar:**

1. `squads/core/claude-base.md` - Template base do CLAUDE.md extraido do atual, removendo conteudo especifico de software-dev. Mantem: sistema de navegacao guiada, tabelas de ferramentas (MCP, beads), niveis de automacao, dashboard de progresso.

2. `squads/core/settings-base.json` - Plugins universais:
   ```json
   {
     "enabledPlugins": {
       "compound-engineering@every-marketplace": true,
       "beads@beads-marketplace": true
     }
   }
   ```

3. `squads/core/commands/` - Comandos universais extraidos:
   - `iniciar.md` (adaptado - sem referencias a git/branch)
   - `status.md` (adaptado - dashboard generico)
   - `triage.md` (adaptado - usa beads/bv)
   - `graph.md` (adaptado - grafo de dependencias)

4. `squads/core/rules/` - Regras universais copiadas:
   - `exploration-strategy.md` (como esta)
   - `mcp-usage.md` (como esta)

5. `squads/core/skills/` - Skills universais extraidas

6. `squads/core/workflows/` - Workflows universais:
   - `start-task.md` (adaptado)
   - `finish-task.md` (adaptado)

**Arquivo critico a modificar:**
- `.claude/CLAUDE.md` - Analisar e separar o que e universal vs software-dev

---

### Fase 2: Extrair template software-dev

**Arquivos a criar:**

1. `squads/templates/software-dev/manifest.yaml` - Manifesto completo

2. `squads/templates/software-dev/commands/` - Mover:
   - `greenfield.md`, `brownfield.md`, `testar.md`, `corrigir.md`, `enviar.md`
   - `clickup-criar.md`, `clickup-popular.md`, `clickup-sprint.md`, `clickup-sync.md`, `beads-sync.md`

3. `squads/templates/software-dev/rules/` - Mover:
   - `git-workflow.md`, `commit-workflow.md`, `pr-workflow.md`
   - `branch-workflow.md`, `clickup-workflow.md`

4. `squads/templates/software-dev/skills/` - Mover todos os `project-*/SKILL.md`

5. `squads/templates/software-dev/workflows/` - Mover:
   - `create-pr.md`, `fix-review.md`, `emergency-rollback.md`

6. `squads/templates/software-dev/lib/` - Mover `clickup/`

**IMPORTANTE**: O `.claude/` atual NAO e modificado nesta fase. Os arquivos sao COPIADOS para `squads/templates/`, nao movidos. O squad de software-dev continua funcionando como antes.

---

### Fase 3: Catalogo de plugins e recursos

**Arquivos a criar:**

1. `squads/catalog/plugins.yaml` - Catalogo de todos os 29+ plugins com tags de dominio:
   ```yaml
   plugins:
     - id: backend-development
       marketplace: claude-code-workflows
       domains: [software-development, data-engineering]
       category: domain-specific
       description: "Backend feature development with TDD"

     - id: python-development
       marketplace: claude-code-workflows
       domains: [software-development, accounting, data-science, research]
       category: cross-domain
       description: "Python scripting and data processing"

     - id: comprehensive-review
       marketplace: claude-code-workflows
       domains: ["*"]  # Qualquer dominio (review e universal)
       category: cross-domain
       description: "Multi-perspective review (adaptable)"
   ```

2. `squads/catalog/mcp-servers.yaml` - MCPs disponiveis:
   ```yaml
   servers:
     - id: repomix
       category: universal
       description: "File exploration"
     - id: docs-mcp-server
       category: universal
       description: "Documentation indexing"
     - id: beads
       category: universal
       description: "Task tracking"
   ```

3. `squads/catalog/roles-library.yaml` - Biblioteca de roles predefinidos por dominio

---

### Fase 4: Comando `/squad:create`

**Arquivos a criar:**

1. `.claude/commands/squad/create.md` - Comando principal (wizard interativo de 6 passos)

O wizard segue o padrao do `/project:greenfield` (6 passos interativos com confirmacao):

**Passo 1: Discovery** - Perguntas sobre dominio, empresa, equipe
**Passo 2: Roles** - Definir papeis de agentes especializados
**Passo 3: Workflows** - Mapear processos do dominio para comandos
**Passo 4: Tools** - Selecionar plugins e MCPs do catalogo
**Passo 5: Compose** - Gerar CLAUDE.md e demais arquivos
**Passo 6: Output** - Montar diretorio final pronto

2. `.claude/commands/squad/list.md` - Listar squads e templates disponiveis
3. `.claude/commands/squad/generate.md` - Gerar squad a partir de manifest.yaml existente
4. `.claude/skills/squad-create/SKILL.md` - Skill correspondente

---

### Fase 5: Template de prova de conceito (Contabilidade)

**Arquivos a criar:**

1. `squads/templates/accounting/manifest.yaml` - Manifesto completo

2. `squads/templates/accounting/commands/` - Comandos de contabilidade:
   - `apurar-impostos.md` - Apuracao fiscal de um periodo
   - `conciliar-banco.md` - Conciliacao bancaria
   - `gerar-balancete.md` - Gerar balancete mensal
   - `fechar-mes.md` - Procedimento de fechamento
   - `validar-sped.md` - Validar arquivos SPED
   - `gerar-relatorio.md` - Gerar relatorio financeiro

3. `squads/templates/accounting/rules/` - Regras de contabilidade:
   - `fiscal-compliance.md` - Prazos e obrigacoes fiscais
   - `document-standards.md` - Formatacao de documentos contabeis
   - `data-privacy.md` - LGPD para dados financeiros

4. `squads/templates/accounting/workflows/` - Workflows:
   - `fechamento-mensal.md` - Fluxo de fechamento de mes
   - `apuracao-fiscal.md` - Fluxo de apuracao de impostos

5. `squads/templates/accounting/skills/` - Skills correspondentes

---

### Fase 6: Documentacao e .gitignore

**Arquivos a criar/modificar:**

1. `docs/guides/squad-creation.md` - Guia completo de criacao de squads
2. `docs/guides/template-authoring.md` - Como criar novos templates
3. `.gitignore` - Adicionar `squads/output/` ao gitignore
4. Atualizar `CLAUDE.md` com referencia aos comandos `/squad:*`

---

## Como o `/squad:create` Gera os Arquivos

Claude le os seguintes recursos e combina:

1. **Core base** (`squads/core/`) - Componentes universais (copiar)
2. **Template de referencia** (ex: `squads/templates/software-dev/`) - Como exemplo de estrutura
3. **Catalogo** (`squads/catalog/`) - Para selecionar plugins/MCPs
4. **Input do usuario** (wizard interativo) - Dominio, roles, processos
5. **Manifesto gerado** (`manifest.yaml`) - Produto do wizard

Claude entao:
- Copia arquivos do `squads/core/` para `squads/output/<nome>/`
- Gera arquivos de dominio inspirados no template de referencia, mas adaptados ao novo dominio
- Monta `CLAUDE.md` final combinando base + conteudo especifico
- Gera `settings.json` com plugins selecionados
- Gera `devcontainer.json` e scripts de setup
- Gera `AGENTS.md` com roles definidos

O output e um diretorio completo que pode ser copiado para qualquer repo.

---

## Arquivos Criticos Existentes (Referencia)

| Arquivo | Papel na implementacao |
|---------|----------------------|
| `.claude/CLAUDE.md` | Decomposer em core + domain overlay |
| `.claude/settings.json` | Modelo para gerar settings por squad |
| `.claude/commands/project/greenfield.md` | Modelo para o wizard /squad:create |
| `.claude/lib/clickup/pm-adapter-factory.js` | Padrao adapter para extensibilidade |
| `.devcontainer/setup-beads-plugins.sh` | Modelo para setup de plugins por squad |
| `.devcontainer/setup-mcp.sh` | Modelo para setup de MCPs por squad |
| `.devcontainer/devcontainer.json` | Base para gerar devcontainer por squad |

---

## Verificacao

Para validar que o sistema funciona:

1. **Round-trip test**: Gerar squad `software-dev` a partir do template e comparar com `.claude/` atual
2. **Novo dominio**: Gerar squad `accounting` via `/squad:create` e verificar que o output e funcional
3. **Beads integration**: Verificar que `bd` funciona no squad gerado (criar, listar, atualizar tasks)
4. **Plugin activation**: Verificar que `settings.json` gerado ativa apenas plugins relevantes
5. **Guided navigation**: Verificar que menus contextuais funcionam com comandos do dominio

---

## Estimativa de Esforco (LLM time)

| Fase | Tempo estimado |
|------|---------------|
| 1. Infraestrutura core | ~15-20 min |
| 2. Extrair software-dev | ~10-15 min |
| 3. Catalogo | ~10 min |
| 4. Comando /squad:create | ~20-30 min |
| 5. Template accounting | ~15-20 min |
| 6. Documentacao | ~10 min |
| **Total** | **~80-115 min** |

---

## Riscos e Mitigacoes

| Risco | Mitigacao |
|-------|----------|
| CLAUDE.md gerado muito grande (context window) | Manter focado; usar skills/rules para detalhes |
| Inconsistencia entre squads gerados | Templates de referencia + catalogo padronizado |
| Plugins dev-only nao util em outros dominios | Catalogo com tags de dominio; sugerir apenas relevantes |
| Quebrar squad atual durante migracao | NAO modificar `.claude/` existente; apenas copiar para `squads/templates/` |
