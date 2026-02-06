# /project:iniciar - Iniciar trabalho em uma task do ClickUp

## Descricao
Prepara o ambiente para trabalhar em uma task: atualiza develop, cria branch, move task para "doing" no ClickUp.

## Parametro
$ARGUMENTS = ID da task no ClickUp (ex: abc123) ou URL da task

## Fluxo

1. **Extrair task ID** do argumento fornecido (aceitar ID puro, URL do ClickUp, ou #ID)
2. **Buscar dados da task** via ClickUp API:
   ```bash
   curl -s -H "Authorization: $CLICKUP_API_KEY" \
     "https://api.clickup.com/api/v2/task/$TASK_ID"
   ```
3. **Mostrar resumo da task** para o dev confirmar:
   - Nome da task
   - Status atual
   - Sprint e Fibonacci
   - Descricao (resumida)

4. **Atualizar repositorio**:
   ```bash
   git checkout develop
   git pull origin develop
   ```

5. **Criar branch**:
   - Formato: `feature/TASKID-descricao-curta`
   - Sanitizar nome (lowercase, hifens, sem caracteres especiais)
   ```bash
   git checkout -b feature/$TASK_ID-$NOME_SANITIZADO
   ```

6. **Mover task para "doing"** no ClickUp:
   ```bash
   curl -s -X PUT \
     -H "Authorization: $CLICKUP_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"status":"doing"}' \
     "https://api.clickup.com/api/v2/task/$TASK_ID"
   ```

7. **Preencher campo GitHub Branch** no ClickUp:
   ```bash
   curl -s -X POST \
     -H "Authorization: $CLICKUP_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"value":"feature/TASKID-nome"}' \
     "https://api.clickup.com/api/v2/task/$TASK_ID/field/9795bc9d-a01d-4db0-9aff-01309e3f9953"
   ```

8. **Exibir resumo**:
   ```
   Task: [nome]
   Branch: feature/TASKID-nome
   Status: doing
   Pronto para desenvolver!
   ```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp (do .env)

## Custom Field IDs
- GitHub Branch: `9795bc9d-a01d-4db0-9aff-01309e3f9953`

## Notas
- Se a task ja estiver em "doing", avisar mas continuar
- Se ja existir branch com esse nome, perguntar se quer usar a existente
- Carregar variaveis do `.env` na raiz do projeto
