# /project:enviar - Criar PR e atualizar status

## Descricao
Faz commit final, push, cria Pull Request no GitHub e atualiza o bead com label "in-review". Sync opcional com ClickUp.

## Parametro
$ARGUMENTS = mensagem opcional do PR (se vazio, gerar automaticamente)

## Fluxo

### Passo 1: Detectar bead ID da branch

```bash
BRANCH=$(git branch --show-current)
# Extrair short ID do nome da branch: feature/6nw-descricao → 6nw
SHORT_ID=$(echo $BRANCH | sed -E 's/feature\/([a-z0-9]+)-.*/\1/')
```

Buscar o bead correspondente:
```bash
bd search "$SHORT_ID" --json
```

Se nao encontrar pelo short ID, tentar buscar pelo titulo ou listar in_progress:
```bash
bd list --status=in_progress --json
```

### Passo 2: Verificar mudancas

```bash
git status
git diff --stat
```

- Se houver mudancas nao commitadas, perguntar se deseja commitar
- Se nao houver mudancas e nenhum commit ahead, avisar que nao ha nada para enviar

### Passo 3: Commitar mudancas pendentes (se houver)

1. Analisar as mudancas
2. Gerar mensagem de commit seguindo Conventional Commits
3. Incluir bead ID na mensagem como referencia

```bash
git add <relevant-files>
git commit -m "feat: descricao #$BEAD_ID"
```

### Passo 4: Push para origin

```bash
git push -u origin $BRANCH
```

### Passo 5: Atualizar bead para "in review"

```bash
bd label add $BEAD_ID in-review
```

Nota: beads nao tem status "in_review" nativo. Usamos label `in-review` para indicar.

### Passo 6: Criar Pull Request

Buscar detalhes do bead para enriquecer o PR:
```bash
bd show $BEAD_ID --json
```

Criar PR via GitHub CLI:
```bash
gh pr create \
  --base develop \
  --title "feat: $TITULO #$BEAD_ID" \
  --body "## Task
Bead: \`$BEAD_ID\` - $TITULO

## Changes
- [resumo das mudancas baseado nos commits]

## Testing
- [ ] Tested locally
- [ ] Tests passing

## Checklist
- [ ] CI passing
- [ ] Code reviewed
- [ ] Bead updated"
```

### Passo 7: Sync com ClickUp (opcional)

Se `CLICKUP_API_KEY` configurado E bead mapeado em `.beads/clickup-mapping.json`:

```bash
# Mover para "in review"
curl -s -X PUT \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status":"in review"}' \
  "https://api.clickup.com/api/v2/task/$CLICKUP_TASK_ID"

# Preencher campo GitHub PR
curl -s -X POST \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"value":"$PR_URL"}' \
  "https://api.clickup.com/api/v2/task/$CLICKUP_TASK_ID/field/b5f7989f-132d-432a-87c7-4a2b1c4a19d3"
```

Se ClickUp nao configurado → pular silenciosamente.

### Passo 8: Exibir resumo

```
PR criado: $PR_URL
Bead: $BEAD_ID (label: in-review)
ClickUp: synced ✓ (ou: nao configurado)

Aguardando CI + review
```

## Notas
- Nao criar PR se ja existir um aberto para essa branch (mostrar o link existente)
- Se o bead nao for encontrado pela branch, perguntar ao usuario
- PR sempre target `develop` (nunca `main`)
- Carregar variaveis do `.env` se existir
