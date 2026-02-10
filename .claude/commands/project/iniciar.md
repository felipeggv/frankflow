# /project:iniciar - Iniciar trabalho em uma task

## Descricao
Prepara o ambiente para trabalhar em uma task: busca detalhes no beads, cria branch, marca como "in_progress". Sync opcional com ClickUp.

## Parametro
$ARGUMENTS = Bead ID (ex: frankflow-ai-squad-6nw) ou ClickUp task ID (ex: abc123)

## Fluxo

### Passo 1: Identificar a task

1. **Detectar tipo do argumento**:
   - Se comeca com o prefixo do projeto (ex: `frankflow-ai-squad-`) → e bead ID
   - Se e alfanumerico curto (ex: `abc123`) → tentar como bead ID primeiro, depois ClickUp
   - Se e URL do ClickUp → extrair task ID
   - Se vazio → rodar `bv --robot-next --format json` e sugerir o top pick

2. **Se bead ID** → buscar detalhes:
   ```bash
   bd show $BEAD_ID --json
   ```

3. **Se ClickUp task ID** (fallback):
   - Verificar se existe mapeamento em `.beads/clickup-mapping.json`
   - Se mapeado → usar o bead ID correspondente
   - Se nao mapeado → buscar na API ClickUp e criar bead:
     ```bash
     curl -s -H "Authorization: $CLICKUP_API_KEY" \
       "https://api.clickup.com/api/v2/task/$TASK_ID"
     ```
     Criar bead com `bd create` e salvar no mapping.

### Passo 2: Mostrar resumo para confirmacao

```
Task: $TITLE
ID: $BEAD_ID
Tipo: $TYPE | Prioridade: $PRIORITY
Status: $STATUS
Dependencias: $DEP_COUNT bloqueando, $DEPENDENT_COUNT dependem desta
```

Se a task tiver blockers nao resolvidos, avisar:
```
⚠️  Esta task tem N blockers nao resolvidos.
Quer continuar mesmo assim? [s/N]
```

### Passo 3: Atualizar repositorio

```bash
git checkout develop
git pull origin develop
```

Se `develop` nao existir, usar `main`.

### Passo 4: Criar branch

- Extrair short ID do bead (ultimos 3 chars do hash, ex: `6nw`)
- Sanitizar titulo (lowercase, hifens, sem especiais, max 40 chars)
- Formato: `feature/$SHORT_ID-$TITULO_SANITIZADO`

```bash
git checkout -b feature/$SHORT_ID-$TITULO_SANITIZADO
```

Exemplo: `feature/6nw-adaptar-project-iniciar`

### Passo 5: Marcar como in_progress no beads

```bash
bd update $BEAD_ID --status=in_progress
```

### Passo 6: Sync com ClickUp (opcional)

Se `CLICKUP_API_KEY` estiver configurado E a task tiver mapping no ClickUp:
1. Mover status para "doing" no ClickUp
2. Preencher campo GitHub Branch

```bash
# Status
curl -s -X PUT \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status":"doing"}' \
  "https://api.clickup.com/api/v2/task/$CLICKUP_TASK_ID"

# Branch field
curl -s -X POST \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"value":"feature/SHORT_ID-nome"}' \
  "https://api.clickup.com/api/v2/task/$CLICKUP_TASK_ID/field/9795bc9d-a01d-4db0-9aff-01309e3f9953"
```

Se ClickUp nao configurado → pular silenciosamente (nao bloquear).

### Passo 7: Exibir resumo

```
Task: $TITLE
Bead: $BEAD_ID
Branch: feature/$SHORT_ID-$TITULO
Status: in_progress
ClickUp: synced ✓ (ou: nao configurado)

Pronto para desenvolver!
```

## Notas
- Se a task ja estiver em `in_progress`, avisar mas continuar
- Se ja existir branch com esse nome, perguntar se quer usar a existente
- Prioridade de fonte: beads > ClickUp mapping > ClickUp API
- Carregar variaveis do `.env` se existir
- Se argumento vazio, usar `bv --robot-next` para sugerir a task com maior score
