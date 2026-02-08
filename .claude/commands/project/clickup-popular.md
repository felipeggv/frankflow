# /project:clickup-popular - Popular ClickUp com epics e tasks

## Descricao
Le os documentos shardados do projeto (docs/prd/epic-*.md) e cria epics + tasks correspondentes no ClickUp. Se os docs ainda nao existirem, orienta o usuario a gerar via agentes AIOS.

## Parametro
$ARGUMENTS = (opcional) "force" para re-popular ignorando tasks ja criadas, ou caminho alternativo dos docs

## Fluxo

### Passo 1: Validar pre-requisitos

1. **Carregar `.clickup/project.json`**:
   - Se nao existir: **ERRO** →
     ```
     Projeto ClickUp nao configurado.
     Execute primeiro: /project:clickup-criar "Nome do Projeto"
     ```
   - Extrair `list_id` do projeto

2. **Carregar `.env`** para obter `CLICKUP_API_KEY`

### Passo 2: Verificar se docs shardados existem

Buscar docs em ordem de prioridade:
1. `docs/prd/epic-*.md` (padrao do sharding AIOS)
2. `docs/prd/index.md` (indice shardado)
3. `docs/prd.md` (PRD monolitico, nao shardado ainda)

**Se nenhum doc encontrado:**
```
Documentos do projeto nao encontrados.

Para gerar a documentacao completa, execute as fases do AIOS:

Fase 1 - Discovery & Planning:
  1. @analyst  → *create-project-brief     (cria docs/project-brief.md)
  2. @pm       → *create-prd               (cria docs/prd.md)
  3. @ux       → *create-frontend-spec      (cria docs/front-end-spec.md)
  4. @architect → *create-full-stack-architecture (cria docs/fullstack-architecture.md)
  5. @po       → *validate-artifacts        (valida consistencia)

Fase 2 - Sharding:
  6. @po → *shard-doc docs/prd.md          (cria docs/prd/epic-*.md)

Depois rode /project:clickup-popular novamente.
```

**Se apenas `docs/prd.md` existe (nao shardado):**
```
PRD encontrado mas nao shardado ainda.

Para fragmentar em epics, execute:
  @po → *shard-doc docs/prd.md

Isso criara docs/prd/epic-*.md prontos para popular o ClickUp.
Depois rode /project:clickup-popular novamente.
```

**Se docs shardados existem:** continuar para Passo 3.

### Passo 3: Parsear documentos shardados

Para cada arquivo `docs/prd/epic-*.md`:
1. Extrair **nome do epic** do titulo (H1 ou nome do arquivo)
2. Extrair **descricao** do epic (conteudo antes das stories)
3. Extrair **stories** (geralmente H2 ou H3 dentro do epic):
   - Nome da story
   - Descricao / acceptance criteria
   - Tags sugeridas (feature, backend, frontend, etc.)
4. **Estimar Fibonacci** para cada story (ver Passo 3b)

Se o formato nao for claro, usar inteligencia para inferir a estrutura. Os docs do AIOS geralmente seguem o padrao:
```markdown
# Epic 1: Nome do Epic

Descricao geral...

## Story 1.1: Nome da Story

**Como** [persona] **quero** [acao] **para** [beneficio]

### Acceptance Criteria
- [ ] Criterio 1
- [ ] Criterio 2

### Estimativa: 5 pontos
```

### Passo 3b: Estimar Fibonacci para cada story

**Toda story DEVE ter uma estimativa Fibonacci.** Seguir esta logica:

1. **Se o doc ja tem estimativa explicita** (ex: `### Estimativa: 5 pontos`, `Fibonacci: 8`, ou similar):
   - Usar o valor do doc diretamente

2. **Se o doc NAO tem estimativa** → o agente DEVE estimar analisando a story:

   **Criterios para estimativa automatica:**

   | Pontos | Perfil da story |
   |--------|-----------------|
   | **1** | Mudanca trivial: config, texto, copy, toggle de feature flag |
   | **2** | Task simples: 1 componente, 1 endpoint, sem logica complexa |
   | **3** | Task moderada: 2-3 arquivos, alguma logica, 1-2 acceptance criteria |
   | **5** | Feature padrao: varios arquivos, logica de negocio, 3-4 acceptance criteria, integracao com 1 servico |
   | **8** | Feature complexa: multiplos componentes, integracao com 2+ servicos, tratamento de erros, edge cases |
   | **13** | Feature muito complexa: arquitetura nova, multiplas integracoes, migracao de dados, alto risco |

   **Sinais que aumentam a estimativa:**
   - Muitos acceptance criteria (>4) → +1 nivel
   - Integracao com API externa → +1 nivel
   - Envolve autenticacao/seguranca → +1 nivel
   - Envolve migracao de dados → +1 nivel
   - Mencionado como "complexo" ou "critico" no doc → +1 nivel

   **Sinais que diminuem a estimativa:**
   - CRUD basico → -1 nivel
   - Somente frontend sem logica → -1 nivel
   - Similar a outra story ja estimada → usar mesma estimativa

3. **Exibir estimativas para confirmacao** antes de criar no ClickUp:
   ```
   Estimativas Fibonacci (automaticas):

   Epic 1: Autenticacao
     1.1: Login com email e senha         → 5 pts (3 ACs, integracao auth)
     1.2: Registro de usuario             → 3 pts (2 ACs, formulario padrao)
     1.3: Recuperar senha via email       → 5 pts (3 ACs, integracao email)

   Epic 2: Dashboard
     2.1: Dashboard principal com graficos → 8 pts (5 ACs, multiplos componentes)
     2.2: Filtros de periodo              → 3 pts (2 ACs, componente simples)

   Total: 24 pontos em 5 stories

   Quer ajustar alguma estimativa antes de criar no ClickUp? (sim/nao)
   ```

4. **Se usuario quiser ajustar:** permitir alterar story por story antes de prosseguir

### Passo 4: Verificar idempotencia

Antes de criar, verificar `.clickup/project.json`:
- Se `epics` ja contem entries com `clickup_task_id`:
  - Para cada epic existente, verificar se a task ainda existe no ClickUp:
    ```bash
    curl -s -H "Authorization: $CLICKUP_API_KEY" \
      "https://api.clickup.com/api/v2/task/$EPIC_TASK_ID"
    ```
  - Se existe: **pular** (ja criado)
  - Se nao existe (deletado): recriar
- Se argumento = "force": ignorar verificacao, recriar tudo

### Passo 5: Criar epics no ClickUp

Para cada epic parseado:
```bash
curl -s -X POST \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Epic N: Nome do Epic",
    "markdown_description": "DESCRICAO_DO_EPIC",
    "tags": ["epic", "epic-N"],
    "status": "backlog"
  }' \
  "https://api.clickup.com/api/v2/list/$LIST_ID/task"
```
- Salvar o `id` retornado como `clickup_task_id` do epic

### Passo 6: Criar stories como subtasks

Para cada story dentro de cada epic:
```bash
curl -s -X POST \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "N.M: Nome da Story",
    "markdown_description": "DESCRICAO_COM_ACCEPTANCE_CRITERIA",
    "parent": "EPIC_TASK_ID",
    "tags": ["story", "story-N.M", "epic-N"],
    "status": "backlog",
    "custom_fields": [
      {
        "id": "f3e09707-a768-4da5-ae5c-386fdc4e4a12",
        "value": FIBONACCI_INDEX
      }
    ]
  }' \
  "https://api.clickup.com/api/v2/list/$LIST_ID/task"
```

**IMPORTANTE - Fibonacci custom field:**
O campo Fibonacci e um dropdown. Os valores sao passados como **indice** (posicao no dropdown), nao como valor direto:
- Indice 0 = "1"
- Indice 1 = "2"
- Indice 2 = "3"
- Indice 3 = "5"
- Indice 4 = "8"
- Indice 5 = "13"

Para mapear: se a story estima 5 pontos, use `"value": 3` (indice do dropdown).
Verificar com uma chamada GET no custom field se necessario.

### Passo 7: Atualizar `.clickup/project.json`

Atualizar o JSON com todos os IDs criados:
```json
{
  "schema_version": "1.0",
  "project_name": "[Projeto] Nome",
  "list_id": "XXXXXXXXX",
  "updated_at": "2026-02-08",
  "epics": [
    {
      "id": "epic-1",
      "name": "Autenticacao",
      "clickup_task_id": "abc123",
      "clickup_url": "https://app.clickup.com/t/abc123",
      "source_file": "docs/prd/epic-1-autenticacao.md",
      "stories": [
        {
          "id": "1.1",
          "name": "Login com email e senha",
          "clickup_task_id": "def456",
          "clickup_url": "https://app.clickup.com/t/def456",
          "fibonacci": 5,
          "sprint": null,
          "status": "backlog",
          "github_branch": null,
          "github_pr": null
        }
      ]
    }
  ]
}
```

### Passo 8: Exibir resumo

```
ClickUp populado com sucesso!

Epics criados: 4
Stories criadas: 18
Total de pontos Fibonacci: 89

  Epic 1: Autenticacao (3 stories, 13 pts)
    1.1: Login com email (5 pts) → backlog
    1.2: Registro de usuario (3 pts) → backlog
    1.3: Recuperar senha (5 pts) → backlog

  Epic 2: Dashboard (5 stories, 21 pts)
    2.1: Dashboard principal (8 pts) → backlog
    ...

URL do projeto: https://app.clickup.com/8403150/v/l/XXXXXXXXX

Proximo passo: /project:clickup-sprint planejar
(organiza as stories em sprints)
```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp

## Custom Field IDs
- Fibonacci: `f3e09707-a768-4da5-ae5c-386fdc4e4a12`

## Notas
- **Fibonacci e OBRIGATORIO** em toda story. Se o doc nao traz, o agente estima e pede confirmacao antes de criar
- Sempre mostrar o resumo de estimativas para o usuario aprovar antes de enviar ao ClickUp
- Se uma chamada de API falhar, mostrar erro claro e continuar com as demais tasks
- No final, listar quais falharam para o usuario retentar
- Rate limit: ClickUp permite ~100 requests/minuto. Se criando muitas tasks, aguardar entre chamadas
- O comando e idempotente: rodar novamente nao cria duplicatas (verifica clickup_task_id existente)
- Se o formato dos docs shardados nao seguir o padrao esperado, usar inteligencia para parsear
- Manter o `source_file` no project.json para referencia cruzada
