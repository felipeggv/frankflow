# /project:enviar - Criar PR e atualizar ClickUp

## Descricao
Faz commit final, push, cria Pull Request no GitHub e atualiza a task no ClickUp com o link do PR e status "in review".

## Parametro
$ARGUMENTS = mensagem opcional do PR (se vazio, gerar automaticamente)

## Fluxo

1. **Detectar branch e task ID**:
   ```bash
   BRANCH=$(git branch --show-current)
   TASK_ID=$(echo $BRANCH | sed 's/feature\///' | cut -d'-' -f1)
   ```

2. **Verificar se ha mudancas**:
   ```bash
   git status
   git diff --stat
   ```
   - Se houver mudancas nao commitadas, perguntar se deseja commitar

3. **Commitar mudancas pendentes** (se houver):
   - Analisar as mudancas
   - Gerar mensagem de commit seguindo Conventional Commits
   - Incluir `#TASK_ID` na mensagem
   ```bash
   git add .
   git commit -m "feat: descricao #TASK_ID"
   ```

4. **Push para origin**:
   ```bash
   git push -u origin $BRANCH
   ```

5. **Buscar dados da task** no ClickUp para enriquecer o PR:
   ```bash
   curl -s -H "Authorization: $CLICKUP_API_KEY" \
     "https://api.clickup.com/api/v2/task/$TASK_ID"
   ```

6. **Criar Pull Request** via GitHub CLI:
   ```bash
   gh pr create \
     --base develop \
     --title "feat: descricao #TASK_ID" \
     --body "## ClickUp Task
   https://app.clickup.com/t/$TASK_ID

   ## O que foi feito
   - [resumo das mudancas]

   ## Como testar
   1. [passos]

   ## Checklist
   - [ ] CI passando
   - [ ] Testado localmente
   - [ ] ClickUp task atualizada"
   ```

7. **Atualizar ClickUp**:
   - Mover status para "in review"
   - Preencher campo "GitHub PR" com URL do PR
   ```bash
   curl -s -X PUT \
     -H "Authorization: $CLICKUP_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"status":"in review"}' \
     "https://api.clickup.com/api/v2/task/$TASK_ID"

   curl -s -X POST \
     -H "Authorization: $CLICKUP_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"value":"$PR_URL"}' \
     "https://api.clickup.com/api/v2/task/$TASK_ID/field/b5f7989f-132d-432a-87c7-4a2b1c4a19d3"
   ```

8. **Exibir resumo**:
   ```
   PR criado: $PR_URL
   Task atualizada: in review
   Aguardando CI + CodeRabbit + review do colega
   ```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp

## Custom Field IDs
- GitHub PR: `b5f7989f-132d-432a-87c7-4a2b1c4a19d3`

## Notas
- Nao criar PR se ja existir um aberto para essa branch
- Se o PR ja existir, mostrar o link existente
- Usar template de PR do repositorio (.github/PULL_REQUEST_TEMPLATE.md)
