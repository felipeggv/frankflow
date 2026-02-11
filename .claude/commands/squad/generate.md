# /squad:generate - Gerar squad a partir de manifest.yaml

## Descricao
Gera um squad completo a partir de um `manifest.yaml` existente, sem o wizard interativo. Util para re-gerar squads apos editar o manifesto.

## Parametro
$ARGUMENTS = caminho para o manifest.yaml (ex: `squads/templates/accounting/manifest.yaml`)

## Fluxo

### Passo 1: Ler manifesto

```bash
# Ler o manifest.yaml fornecido
```

Extrair:
- `squad.id` → diretorio de output
- `squad.name`, `squad.description` → para CLAUDE.md
- `roles` → para AGENTS.md e plugins
- `plugins` → para settings.json
- `commands.core` + `commands.domain` → para commands/
- `rules.core` + `rules.domain` → para rules/

### Passo 2: Preparar diretorio de output

```
squads/output/<squad.id>/
├── .claude/
│   ├── commands/project/
│   ├── rules/
│   ├── skills/
│   └── workflows/
└── ...
```

Se o diretorio ja existir, perguntar:
```
Output ja existe: squads/output/<squad.id>/
Quer sobrescrever? [s/N]
```

### Passo 3: Copiar componentes core

De `squads/core/`:
- `commands/` → Copiar todos os comandos core
- `rules/` → Copiar todas as regras core
- `skills/` → Copiar skills core
- `workflows/` → Copiar workflows core

### Passo 4: Gerar componentes de dominio

**Se o manifesto corresponde a um template existente** (`squads/templates/<domain>/`):
- Copiar commands, rules, workflows, skills do template
- Adaptar nomes e referencias conforme manifesto

**Se nao ha template** (squad customizado):
- Gerar commands baseado em `commands.domain` do manifesto
- Gerar rules baseado em `rules.domain` do manifesto
- Gerar skills para cada comando de dominio

### Passo 5: Compor CLAUDE.md

1. Ler `squads/core/claude-base.md`
2. Substituir placeholders:
   - `{{SQUAD_NAME}}` → `squad.name`
   - `{{SQUAD_DESCRIPTION}}` → `squad.description`
   - `{{DOMAIN_COMMANDS_TABLE}}` → tabela de comandos de dominio
   - `{{DOMAIN_RULES_SECTION}}` → secao de regras de dominio
   - `{{MCP_SERVERS_EXTRA}}` → MCPs extras do dominio
3. Salvar em `.claude/CLAUDE.md`

### Passo 6: Gerar settings.json

Combinar plugins:
```json
{
  "enabledPlugins": {
    // Universal (de settings-base.json)
    "compound-engineering@every-marketplace": true,
    "beads@beads-marketplace": true,
    // Domain (do manifesto)
    "<plugin-id>@<marketplace>": true,
    ...
  }
}
```

### Passo 7: Gerar AGENTS.md

```markdown
# Agents - <Squad Name>

## Roles

### <Role Name>
- **ID**: <role-id>
- **Descricao**: <description>
- **Foco**: <focus areas>
- **Plugins**: <plugin list>

...
```

### Passo 8: Copiar manifesto e exibir resumo

Copiar `manifest.yaml` para o output e exibir dashboard de conclusao.

## Notas
- Nao modifica o manifesto original
- O output e independente e auto-contido
- Pode ser executado multiplas vezes (re-gera o output)
- Use `/squad:create` para o wizard interativo, `/squad:generate` para geracao direta
