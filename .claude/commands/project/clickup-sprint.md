# /project:clickup-sprint - Organizar tasks em sprints no ClickUp

## Descricao
Organiza stories em sprints no ClickUp, atribuindo o custom field "Sprint" e movendo status para "ready". Permite planejar novas sprints ou visualizar a sprint atual.

## Parametro
$ARGUMENTS = acao:
- `planejar` → modo interativo para selecionar stories para a proxima sprint
- `N` (numero) → organizar sprint N especifica
- `ver` → mostrar sprint atual e progresso
- (vazio) → mesmo que `ver`

## Fluxo

### Passo 1: Carregar estado

1. **Ler `.clickup/project.json`**:
   - Se nao existir: **ERRO** → sugerir `/project:clickup-criar`
   - Se `epics` estiver vazio: **ERRO** → sugerir `/project:clickup-popular`
2. **Carregar `.env`** para `CLICKUP_API_KEY`

### Passo 2: Buscar status atualizado das stories no ClickUp

Para cada story no `project.json` que tenha `clickup_task_id`:
```bash
curl -s -H "Authorization: $CLICKUP_API_KEY" \
  "https://api.clickup.com/api/v2/task/$TASK_ID"
```
- Atualizar status, sprint e fibonacci no project.json local

### Passo 3: Executar acao

---

#### Se argumento = `ver` ou vazio:

Mostrar panorama da sprint atual:
```
=== Sprint Atual: Sprint 1 ===

  done (concluido):
    1.1: Login com email (5 pts) ✅
    1.2: Registro de usuario (3 pts) ✅

  doing (em andamento):
    1.3: Recuperar senha (5 pts) 🔄

  in review:
    (nenhuma)

  ready (aguardando):
    2.1: Dashboard principal (8 pts)

  blocked:
    (nenhuma)

Progresso: 8/21 pts (38%)
  [========--------------] 38%

Sem sprint (backlog): 12 stories (68 pts)
```

---

#### Se argumento = `planejar`:

1. **Determinar numero da proxima sprint:**
   - Ler sprints no project.json
   - Se nenhuma sprint existe: proxima = Sprint 1
   - Se Sprint N existe: proxima = Sprint N+1

2. **Calcular velocidade do time** (se houver historico):
   ```
   Velocidade media: 12 pts/sprint (baseado em 2 sprints anteriores)
   Capacidade sugerida: 10-14 pts
   ```
   - Se nao houver historico: sugerir 10-12 pts como padrao

3. **Listar stories disponiveis** (status = backlog, sem sprint atribuida):
   ```
   Stories disponiveis para Sprint N:

   Epic 1: Autenticacao
     [ ] 1.3: Recuperar senha (5 pts)

   Epic 2: Dashboard
     [ ] 2.1: Dashboard principal (8 pts)
     [ ] 2.2: Graficos de metricas (5 pts)
     [ ] 2.3: Filtros de periodo (3 pts)

   Epic 3: Integracao WhatsApp
     [ ] 3.1: Setup API WhatsApp (8 pts)
     [ ] 3.2: Envio de mensagens (5 pts)

   Total disponivel: 34 pts em 6 stories
   Capacidade sugerida: 10-12 pts
   ```

4. **Perguntar quais stories incluir:**
   - Sugerir combinacao que respeite a capacidade
   - Permitir selecao manual
   - Mostrar total acumulado conforme seleciona

5. **Confirmar selecao** antes de atualizar ClickUp

---

#### Se argumento = numero (ex: "2"):

Mostrar a Sprint N especifica:
```
=== Sprint 2 ===

Stories: 4 (total: 16 pts)
  2.1: Dashboard principal (8 pts) → doing
  2.2: Graficos de metricas (5 pts) → ready
  2.3: Filtros de periodo (3 pts) → ready

Progresso: 0/16 pts (0%)
```

---

### Passo 4: Atualizar ClickUp (quando planejando)

Para cada story selecionada:

**Atribuir Sprint:**
```bash
curl -s -X POST \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"value": SPRINT_INDEX}' \
  "https://api.clickup.com/api/v2/task/$TASK_ID/field/86968805-f11c-4b39-af40-5881050fc994"
```

**IMPORTANTE - Sprint custom field:**
O campo Sprint e um dropdown. Os valores sao passados como **indice**:
- Indice 0 = "Sprint 1"
- Indice 1 = "Sprint 2"
- Indice 2 = "Sprint 3"
- Indice 3 = "Sprint 4"
- Indice 4 = "Sprint 5"

Verificar com GET no custom field se necessario para confirmar indices.

**Mover status para "ready":**
```bash
curl -s -X PUT \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status":"ready"}' \
  "https://api.clickup.com/api/v2/task/$TASK_ID"
```

### Passo 5: Atualizar `.clickup/project.json`

- Atualizar campo `sprint` de cada story selecionada
- Atualizar `sprints.current` com a sprint ativa
- Adicionar sprint anterior ao `sprints.history`

```json
{
  "sprints": {
    "current": "Sprint 2",
    "history": [
      {
        "name": "Sprint 1",
        "stories": ["1.1", "1.2", "1.3"],
        "planned_points": 13,
        "completed_points": 13,
        "started_at": "2026-02-01",
        "completed_at": "2026-02-07"
      }
    ]
  }
}
```

### Passo 6: Exibir resumo

```
Sprint 2 planejada!

Stories incluidas:
  2.1: Dashboard principal (8 pts) → ready
  2.2: Graficos de metricas (5 pts) → ready
  2.3: Filtros de periodo (3 pts) → ready

Total: 3 stories, 16 pontos
Capacidade sugerida: 10-12 pts ⚠️ (acima, considere remover 1 story)

URL do board: https://app.clickup.com/8403150/v/l/XXXXXXXXX
Filtro sugerido: Sprint = "Sprint 2"

Para comecar a trabalhar:
  /project:iniciar [TASK_ID da primeira story]
```

## Variaveis de ambiente necessarias
- `CLICKUP_API_KEY` - Token da API ClickUp

## Custom Field IDs
- Sprint: `86968805-f11c-4b39-af40-5881050fc994`
- Fibonacci: `f3e09707-a768-4da5-ae5c-386fdc4e4a12`

## Notas
- Ao planejar, sugerir stories na ordem dos epics (epic 1 primeiro, depois 2, etc.)
- Alertar se a sprint ficar acima ou abaixo da capacidade sugerida
- Nao mover tasks que ja estao em "doing" ou "in review" para outra sprint
- Se uma story ja tem sprint atribuida, avisar e perguntar se quer reatribuir
- A velocidade media e calculada automaticamente a partir do historico de sprints no project.json
