# /squad:list - Listar squads e templates disponiveis

## Descricao
Lista todos os templates de squad disponiveis e squads ja gerados no output.

## Parametro
$ARGUMENTS = (opcional):
- (vazio) → listar tudo (templates + output)
- `templates` → apenas templates
- `output` → apenas squads gerados

## Fluxo

### Passo 1: Listar templates disponiveis

Verificar `squads/templates/*/manifest.yaml`:

```
=== Templates Disponiveis ===

1. software-dev
   Dominio: Software Development
   Descricao: Squad para desenvolvimento de software com vibe coding
   Roles: 5 (fullstack-dev, backend-dev, frontend-dev, devops, qa)
   Commands: 10 domain + 4 core
   Rules: 5 domain + 2 core

2. accounting
   Dominio: Contabilidade
   Descricao: Squad para escritorio de contabilidade
   Roles: 4 (fiscal, contabil, dp, controller)
   Commands: 6 domain + 4 core
   Rules: 3 domain + 2 core
```

### Passo 2: Listar squads gerados

Verificar `squads/output/*/manifest.yaml`:

```
=== Squads Gerados ===

1. contabilidade-xyz (squads/output/contabilidade-xyz/)
   Dominio: accounting
   Criado: 2026-02-10
   Roles: 3

(ou: Nenhum squad gerado ainda)
```

### Passo 3: Listar dominios do catalogo

```
=== Dominios no Catalogo ===

Roles disponiveis para:
  - software-development (5 roles)
  - accounting (4 roles)
  - legal (4 roles)
  - marketing (4 roles)
  - healthcare (3 roles)
  - education (2 roles)
  - data-science (3 roles)
```

### Passo 4: Sugerir proxima acao

```
Para criar um novo squad:
  /squad:create "Nome do Squad"

Para gerar a partir de template existente:
  /squad:generate squads/templates/accounting/manifest.yaml

Para gerar a partir de manifesto customizado:
  /squad:generate caminho/para/manifest.yaml
```

## Notas
- Templates sao modelos reutilizaveis (nao modificados ao gerar)
- Output sao squads gerados prontos para copiar
- O catalogo de roles (`squads/catalog/roles-library.yaml`) pode ser consultado para mais detalhes
