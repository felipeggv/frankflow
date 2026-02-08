# /project:clickup-criar - Criar projeto no ClickUp

## Descricao
Cria um novo projeto (List) no ClickUp dentro do folder [Area] IA, ou conecta a um projeto existente. Salva o estado local em `.clickup/project.json`.

## Parametro
$ARGUMENTS = nome do projeto (ex: "Atendimento IA", "NutrIA")

## Fluxo

1. **Carregar variaveis** do `.env` na raiz:
   - `CLICKUP_API_KEY`
   - `CLICKUP_FOLDER_IA_ID` (folder [Area] IA)
   - `CLICKUP_TEAM_ID`

2. **Verificar se `.clickup/project.json` ja existe**:
   - Se existir, ler e mostrar projeto atual:
     ```
     Projeto ja configurado: [Projeto] Nome
     List ID: XXXXXXXXX
     URL: https://app.clickup.com/...
     ```
   - Perguntar se quer usar o existente ou criar novo

3. **Listar Lists existentes** no folder para evitar duplicatas:
   ```bash
   curl -s -H "Authorization: $CLICKUP_API_KEY" \
     "https://api.clickup.com/api/v2/folder/$CLICKUP_FOLDER_IA_ID/list"
   ```
   - Procurar Lists com nome contendo o argumento fornecido
   - Se encontrar match, mostrar e perguntar:
     ```
     Encontrei um projeto existente:
       Nome: [Projeto] Atendimento IA
       ID: 901325201599
       Tasks: 12

     Usar este projeto? (sim/nao)
     ```
   - Se usuario confirmar: usar o existente, pular criacao

4. **Criar nova List** (se nao existir ou usuario quiser nova):
   ```bash
   curl -s -X POST \
     -H "Authorization: $CLICKUP_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"name":"[Projeto] $NOME_PROJETO"}' \
     "https://api.clickup.com/api/v2/folder/$CLICKUP_FOLDER_IA_ID/list"
   ```
   - Extrair o `id` da resposta (este e o `list_id`)

5. **Criar diretorio `.clickup/`** se nao existir

6. **Criar/atualizar `.clickup/project.json`**:
   ```json
   {
     "schema_version": "1.0",
     "project_name": "[Projeto] Nome",
     "list_id": "XXXXXXXXX",
     "folder_id": "901312686022",
     "team_id": "8403150",
     "clickup_url": "https://app.clickup.com/8403150/v/l/XXXXXXXXX",
     "created_at": "2026-02-08",
     "updated_at": "2026-02-08",
     "epics": [],
     "sprints": {
       "current": null,
       "history": []
     }
   }
   ```

7. **Garantir `.clickup/` no `.gitignore`**:
   - Verificar se `.gitignore` ja contem `.clickup/`
   - Se nao, adicionar

8. **Exibir resumo**:
   ```
   Projeto criado no ClickUp!

   Nome: [Projeto] Atendimento IA
   List ID: XXXXXXXXX
   URL: https://app.clickup.com/8403150/v/l/XXXXXXXXX
   Estado local: .clickup/project.json

   Proximo passo: /project:clickup-popular
   (popula o ClickUp com epics e tasks dos docs do projeto)
   ```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp
- `CLICKUP_FOLDER_IA_ID` - ID do folder [Area] IA (padrao: 901312686022)
- `CLICKUP_TEAM_ID` - ID do workspace (padrao: 8403150)

## Notas
- O nome do projeto recebe automaticamente o prefixo `[Projeto] ` se nao tiver
- A List herda status e custom fields do folder [Area] IA automaticamente
- Se a API retornar erro, mostrar mensagem clara e sugerir verificar CLICKUP_API_KEY
- Este comando e idempotente: rodar de novo nao cria duplicata se project.json ja existe
- O `.clickup/` nao deve ser commitado (contem IDs internos do ClickUp)
