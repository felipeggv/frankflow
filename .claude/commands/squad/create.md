# /squad:create - Criar novo Squad de Agentes IA

## Descricao
Wizard interativo de 6 passos para criar um squad completo de agentes IA para qualquer dominio. Gera a configuracao completa (CLAUDE.md, settings.json, commands, rules, workflows, skills) em um diretorio de output pronto para uso.

## Parametro
$ARGUMENTS = nome do squad (ex: "Contabilidade XYZ", "Marketing Digital ABC") ou vazio para modo interativo

## Fluxo

O wizard segue 6 passos sequenciais. Cada passo gera artefatos que alimentam o proximo. O comando e interativo — faz perguntas ao usuario em cada etapa.

---

### Passo 1: Discovery

**Objetivo:** Entender o dominio, empresa e equipe.

1. **Coletar informacoes** (perguntar ao usuario):
   - Nome do squad
   - Dominio principal (contabilidade, juridico, marketing, saude, educacao, dados, software-dev, outro)
   - Descricao em 1-2 frases (o que o squad faz, para quem)
   - Idioma principal (pt-BR, en-US, etc.)
   - Processos principais do dia a dia (listar 3-5)
   - Ferramentas que ja usam (planilhas, sistemas, etc.)
   - Tamanho da equipe e papeis existentes
   - Dores principais (o que leva mais tempo, o que erra mais)

2. **Gerar rascunho do manifesto** (`manifest.yaml`):
   ```yaml
   squad:
     id: <kebab-case-do-nome>
     name: "<nome>"
     domain: <dominio>
     description: "<descricao>"
     language: <idioma>
   ```

3. **Exibir resumo para confirmacao** antes de prosseguir.

---

### Passo 2: Roles

**Objetivo:** Definir os papeis/agentes especializados do squad.

1. **Carregar roles do catalogo** (`squads/catalog/roles-library.yaml`):
   - Filtrar por dominio detectado no Passo 1
   - Mostrar roles predefinidos como sugestao

2. **Perguntar ao usuario**:
   ```
   Roles sugeridos para o dominio [DOMINIO]:

   1. [ROLE_1] - [descricao]
      Foco: [areas]
      Plugins: [lista]

   2. [ROLE_2] - [descricao]
      ...

   Quer usar esses roles? Quer adicionar, remover ou customizar algum?
   ```

3. **Permitir customizacao**:
   - Adicionar roles novos
   - Remover roles irrelevantes
   - Renomear roles
   - Ajustar foco e plugins

4. **Completar manifesto** com roles:
   ```yaml
   roles:
     - id: <role-id>
       name: "<nome>"
       description: "<descricao>"
       focus: [areas]
       plugins: [lista]
   ```

---

### Passo 3: Workflows

**Objetivo:** Mapear processos do dominio para comandos e regras.

1. **Baseado nos processos do Passo 1**, propor comandos:
   ```
   Processos identificados → Comandos sugeridos:

   "Apuracao mensal de impostos" → /project:apurar-impostos
   "Conciliacao bancaria" → /project:conciliar-banco
   "Fechamento do mes" → /project:fechar-mes
   ...

   Quer ajustar? Adicionar ou remover?
   ```

2. **Propor regras** do dominio:
   ```
   Regras sugeridas:

   1. fiscal-compliance.md - Prazos e obrigacoes fiscais
   2. document-standards.md - Formatacao de documentos
   3. data-privacy.md - LGPD para dados sensiveis
   ...
   ```

3. **Propor workflows** (fluxos multi-step):
   ```
   Workflows sugeridos:

   1. fechamento-mensal.md - Fluxo completo de fechamento de mes
   2. apuracao-fiscal.md - Fluxo de apuracao de impostos
   ...
   ```

4. **Completar manifesto** com commands, rules.

---

### Passo 4: Tools

**Objetivo:** Selecionar plugins e MCPs do catalogo.

1. **Carregar catalogo** (`squads/catalog/plugins.yaml` e `mcp-servers.yaml`)

2. **Filtrar plugins relevantes**:
   - Universal: sempre incluidos (compound-engineering, beads)
   - Cross-domain: sugerir se dominio esta na lista
   - Domain-specific: sugerir baseado nos roles

3. **Mostrar selecao para confirmacao**:
   ```
   Plugins selecionados:

   Universais (obrigatorios):
     - compound-engineering (brainstorm, plan, work, review)
     - beads (issue tracking)

   Relevantes para [DOMINIO]:
     - python-development (automacao e scripts)
     - comprehensive-review (revisao multi-perspectiva)
     - code-documentation (documentacao)
     ...

   Quer adicionar ou remover algum?
   ```

4. **Gerar `settings.json`** com plugins selecionados

5. **Selecionar MCPs** (universal sempre, domain-specific conforme necessidade)

---

### Passo 5: Compose

**Objetivo:** Gerar todos os arquivos do squad.

1. **Gerar CLAUDE.md** combinando:
   - `squads/core/claude-base.md` (template base)
   - Conteudo especifico do dominio (roles, commands, rules)
   - Substituir placeholders: `{{SQUAD_NAME}}`, `{{SQUAD_DESCRIPTION}}`, `{{DOMAIN_COMMANDS_TABLE}}`, `{{DOMAIN_RULES_SECTION}}`, etc.

2. **Gerar commands/**:
   - Copiar comandos universais de `squads/core/commands/`
   - Gerar comandos de dominio baseados no Passo 3
   - Cada comando segue o formato padrao (descricao, parametro, fluxo, notas)

3. **Gerar rules/**:
   - Copiar regras universais de `squads/core/rules/`
   - Gerar regras de dominio baseadas no Passo 3

4. **Gerar workflows/**:
   - Copiar workflows universais de `squads/core/workflows/`
   - Gerar workflows de dominio baseados no Passo 3

5. **Gerar skills/**:
   - Para cada comando de dominio, gerar skill correspondente com SKILL.md

6. **Gerar settings.json** com plugins do Passo 4

---

### Passo 6: Output

**Objetivo:** Montar diretorio final pronto para uso.

1. **Definir diretorio de output**:
   ```
   squads/output/<squad-id>/
   ```

2. **Copiar estrutura completa**:
   ```
   squads/output/<squad-id>/
   ├── .claude/
   │   ├── CLAUDE.md
   │   ├── settings.json
   │   ├── commands/project/
   │   │   ├── iniciar.md (core)
   │   │   ├── status.md (core)
   │   │   ├── triage.md (core)
   │   │   ├── graph.md (core)
   │   │   └── <domain-commands>.md
   │   ├── rules/
   │   │   ├── exploration-strategy.md (core)
   │   │   ├── mcp-usage.md (core)
   │   │   └── <domain-rules>.md
   │   ├── skills/
   │   │   └── <skill-dirs>/SKILL.md
   │   └── workflows/
   │       ├── start-task.md (core)
   │       ├── finish-task.md (core)
   │       └── <domain-workflows>.md
   ├── AGENTS.md
   └── manifest.yaml
   ```

3. **Gerar AGENTS.md** com descricao dos roles:
   ```markdown
   # Agents - <Squad Name>

   ## Roles

   ### <Role 1>
   - **Descricao**: ...
   - **Foco**: ...
   - **Plugins**: ...

   ### <Role 2>
   ...
   ```

4. **Salvar manifesto final** (`manifest.yaml`)

5. **Exibir dashboard de conclusao**:
   ```
   === Squad Criado! ===

   Nome: <squad-name>
   Dominio: <domain>
   Output: squads/output/<squad-id>/

   Conteudo gerado:
     CLAUDE.md (XXX linhas)
     settings.json (N plugins)
     commands/ (N universais + M dominio)
     rules/ (N universais + M dominio)
     workflows/ (N universais + M dominio)
     skills/ (N skills)
     AGENTS.md (N roles)

   Para usar:
     1. Copie squads/output/<squad-id>/ para o repo do projeto
     2. Abra o projeto no Claude Code
     3. Os comandos estarao disponiveis via /project:*

   Para editar:
     - Edite os arquivos em squads/output/<squad-id>/.claude/
     - Ou modifique o manifest.yaml e re-gere com /squad:generate
   ```

---

## Exemplos de Dominios

### Contabilidade
```
Processos: apuracao fiscal, conciliacao bancaria, fechamento mensal, eSocial, SPED
Roles: fiscal, contabil, dp, controller
Commands: apurar-impostos, conciliar-banco, fechar-mes, validar-sped
```

### Juridico
```
Processos: pesquisa jurisprudencial, elaboracao de pecas, controle de prazos, compliance
Roles: advogado-civil, advogado-trab, compliance, paralegal
Commands: pesquisar-jurisprudencia, elaborar-peca, controlar-prazos
```

### Marketing
```
Processos: criacao de conteudo, gestao de redes sociais, analytics, campanhas
Roles: content-creator, social-media, analyst, designer
Commands: criar-conteudo, planejar-campanha, analisar-metricas
```

## Notas
- O wizard e interativo — faz perguntas em cada passo e espera confirmacao
- Cada passo pode ser ajustado antes de prosseguir
- Se o usuario cancelar, os artefatos ja gerados ficam salvos no output
- O manifesto final pode ser re-usado com `/squad:generate` para regenerar o squad
- Templates existentes em `squads/templates/` servem como referencia de qualidade
- O output NAO modifica o `.claude/` do projeto atual
