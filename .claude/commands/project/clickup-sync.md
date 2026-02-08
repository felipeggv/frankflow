# /project:clickup-sync - Sincronizar estado ClickUp <-> local

## Descricao
Sincroniza o estado entre o ClickUp e o `.clickup/project.json` local. Mostra onde o projeto parou, detecta mudancas feitas diretamente no ClickUp, e sugere o proximo passo.

## Parametro
$ARGUMENTS = (opcional) direcao e opcoes:
- (vazio) → pull do ClickUp + exibir dashboard
- `pull` → atualizar local com estado do ClickUp (padrao)
- `push` → atualizar ClickUp com dados locais (descricoes, etc.)
- `full` → pull + push bidirecional + resolucao de conflitos

## Fluxo

### Passo 1: Validar pre-requisitos

1. **Ler `.clickup/project.json`**:
   - Se nao existir: **ERRO** →
     ```
     Projeto ClickUp nao configurado.
     Execute: /project:clickup-criar "Nome do Projeto"
     ```
   - Se `epics` estiver vazio:
     ```
     Projeto existe mas sem tasks.
     Execute: /project:clickup-popular
     ```
2. **Carregar `.env`** para `CLICKUP_API_KEY`

### Passo 2: Buscar estado atual do ClickUp

**Buscar todas as tasks da List do projeto:**
```bash
curl -s -H "Authorization: $CLICKUP_API_KEY" \
  "https://api.clickup.com/api/v2/list/$LIST_ID/task?include_closed=true&subtasks=true"
```

Se a List tiver paginacao (>100 tasks), fazer requests adicionais com `page=N`.

### Passo 3: Comparar ClickUp vs Local

Para cada task retornada do ClickUp:

1. **Buscar correspondencia** no project.json (por `clickup_task_id`)
2. **Detectar diferencas:**
   - Status mudou no ClickUp? (ex: alguem moveu manualmente)
   - Sprint foi atribuida/mudada no ClickUp?
   - Fibonacci foi atualizado?
   - Assignee foi definido?
   - Task existe no ClickUp mas nao no local? (criada manualmente)
   - Task existe no local mas nao no ClickUp? (deletada)

### Passo 4: Aplicar atualizacoes

#### Se `pull` (padrao):

Atualizar `project.json` com os dados do ClickUp:
- Status de cada story
- Sprint atribuida
- Fibonacci
- GitHub Branch e GitHub PR (se preenchidos)
- Novas tasks detectadas no ClickUp (adicionar ao project.json)
- Tasks deletadas do ClickUp (marcar como removidas)

#### Se `push`:

Para tasks que mudaram localmente (ex: descricao atualizada nos docs):
```bash
curl -s -X PUT \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"markdown_description": "CONTEUDO_ATUALIZADO"}' \
  "https://api.clickup.com/api/v2/task/$TASK_ID"
```

#### Se `full`:

Executar pull + push + listar conflitos para resolver manualmente.

### Passo 5: Atualizar `project.json`

Salvar todos os dados atualizados. Atualizar `updated_at`.

### Passo 6: Exibir dashboard

```
=== Sync: [Projeto] Atendimento IA ===
Ultima sync: 2026-02-08 14:30
URL: https://app.clickup.com/8403150/v/l/XXXXXXXXX

Mudancas detectadas:
  ClickUp → Local: 3 stories atualizadas
    1.1: status backlog → done (atualizado)
    1.2: sprint null → Sprint 1 (atualizado)
    2.5: task nova detectada no ClickUp (adicionada ao local)

Resumo geral:
  ┌──────────┬──────────┬────────┐
  │ Status   │ Stories  │ Pontos │
  ├──────────┼──────────┼────────┤
  │ done     │    5     │   21   │
  │ doing    │    1     │    5   │
  │ in review│    1     │    3   │
  │ ready    │    3     │   13   │
  │ backlog  │    8     │   47   │
  ├──────────┼──────────┼────────┤
  │ TOTAL    │   18     │   89   │
  └──────────┴──────────┴────────┘

Sprint atual: Sprint 1
  Progresso: 21/34 pts (62%)
  [=============--------] 62%

Task em andamento (doing):
  1.3: Recuperar senha (#abc789)
  Branch: feature/abc789-recuperar-senha
  Assignee: @fulano

Proxima task sugerida (ready, menor Fibonacci primeiro):
  2.3: Filtros de periodo (#ghi345) - 3 pts
  Para iniciar: /project:iniciar ghi345
```

### Passo 7: Detectar tasks orfas

**Tasks no ClickUp sem correspondente local:**
```
⚠️  Tasks encontradas no ClickUp que nao estao no controle local:
  - "Ajuste de CSS no header" (task xyz999) → criada manualmente?

Deseja adiciona-las ao project.json? (sim/nao)
```

**Tasks locais sem correspondente no ClickUp:**
```
⚠️  Tasks locais sem correspondente no ClickUp:
  - Story 3.4 (clickup_task_id: abc000) → task removida do ClickUp?

Deseja remove-las do project.json? (sim/nao)
```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp

## Custom Field IDs (para leitura)
- Fibonacci: `f3e09707-a768-4da5-ae5c-386fdc4e4a12`
- Sprint: `86968805-f11c-4b39-af40-5881050fc994`
- GitHub Branch: `9795bc9d-a01d-4db0-9aff-01309e3f9953`
- GitHub PR: `b5f7989f-132d-432a-87c7-4a2b1c4a19d3`

## Notas
- O sync padrao (sem argumento) faz somente `pull` — e seguro rodar a qualquer momento
- O `push` so envia descricoes atualizadas; **nunca** sobrescreve status no ClickUp (status e alterado via `/project:iniciar`, `/project:enviar`, etc.)
- Rate limit: se houver muitas tasks, as chamadas GET sao paginadas automaticamente
- Se a API falhar em alguma task, continuar com as demais e reportar erros no final
- A proxima task sugerida prioriza: sprint atual > menor Fibonacci > ordem do epic
- Este comando funciona como o "git status" do ClickUp — rode frequentemente para manter sincronia
