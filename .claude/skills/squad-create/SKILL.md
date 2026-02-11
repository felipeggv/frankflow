# Skill: Squad Creator

Cria squads de agentes IA para qualquer dominio usando wizard interativo de 6 passos.

## Visao Geral

O Squad Creator transforma a descricao de um dominio (contabilidade, juridico, marketing, etc.) em uma configuracao completa de Claude Code:
- CLAUDE.md com navegacao guiada
- Commands especificos do dominio
- Rules e workflows adaptados
- Skills para cada operacao
- settings.json com plugins relevantes

## Recursos

### Templates
Templates existentes em `squads/templates/` servem como referencia de qualidade:
- `software-dev/` - Template completo de desenvolvimento de software
- `accounting/` - Template de contabilidade

### Catalogo
- `squads/catalog/plugins.yaml` - Todos os plugins com tags de dominio
- `squads/catalog/mcp-servers.yaml` - MCPs disponiveis
- `squads/catalog/roles-library.yaml` - Roles predefinidos por dominio

### Core
- `squads/core/` - Componentes universais incluidos em todo squad

## Comandos Relacionados

| Comando | O que faz |
|---------|-----------|
| `/squad:create` | Wizard interativo para criar squad |
| `/squad:list` | Listar templates e squads gerados |
| `/squad:generate` | Gerar squad a partir de manifest.yaml |

## Uso

```
/squad:create "Contabilidade XYZ"
/squad:create "Marketing Digital ABC"
/squad:create  (modo interativo)
```

## Output

O squad gerado fica em `squads/output/<squad-id>/` e pode ser copiado para qualquer repositorio.
