# /project:status - Mostrar status do projeto e task atual

## Descricao
Exibe uma visao geral do estado atual: branch, task no ClickUp, PR, CI, e progresso da sprint.

## Parametro
$ARGUMENTS = (opcional) "sprint" para ver toda a sprint, ou task ID especifico

## Fluxo

1. **Status Git local**:
   ```bash
   BRANCH=$(git branch --show-current)
   git status --short
   git log --oneline -3
   ```

2. **Extrair task ID** da branch (se estiver em feature/):
   ```bash
   TASK_ID=$(echo $BRANCH | sed 's/feature\///' | cut -d'-' -f1)
   ```

3. **Buscar task no ClickUp** (se task ID disponivel):
   ```bash
   curl -s -H "Authorization: $CLICKUP_API_KEY" \
     "https://api.clickup.com/api/v2/task/$TASK_ID"
   ```
   - Nome, status, assignee, sprint, fibonacci

4. **Verificar PR** (se existir):
   ```bash
   gh pr view $BRANCH --json number,title,url,state,reviewDecision,statusCheckRollup 2>/dev/null
   ```
   - Status do PR (open/merged/closed)
   - CI checks (pass/fail/pending)
   - Review decision (approved/changes_requested/pending)

5. **Se argumento = "sprint"**, buscar todas as tasks da sprint atual:
   ```bash
   curl -s -H "Authorization: $CLICKUP_API_KEY" \
     "https://api.clickup.com/api/v2/list/$LIST_ID/task?custom_fields=[{\"field_id\":\"86968805-f11c-4b39-af40-5881050fc994\",\"operator\":\"=\",\"value\":\"Sprint N\"}]"
   ```

6. **Exibir dashboard**:

   ```
   === Status do Projeto ===

   Git:
     Branch: feature/abc123-api-login
     Mudancas: 3 arquivos modificados
     Ultimo commit: feat: adiciona endpoint login

   ClickUp:
     Task: Criar API de login (#abc123)
     Status: doing
     Sprint: Sprint 2
     Pontos: 5

   GitHub PR:
     PR #42: feat: implementa login
     CI: passing
     Review: pending
     URL: https://github.com/...

   Sprint 2:
     Done: 8 pts | Doing: 5 pts | Ready: 3 pts
     Progresso: [========--] 50%
   ```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp

## Custom Field IDs
- Sprint: `86968805-f11c-4b39-af40-5881050fc994`

## Notas
- Se nao estiver em branch feature/, mostrar apenas status git e sprint geral
- Carregar variaveis do `.env`
- Formatar output de maneira clara e concisa
