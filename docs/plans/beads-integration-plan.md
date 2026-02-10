# Plano de Integracao: Beads + Beads Viewer

**Data**: 2026-02-09
**Status**: Em andamento
**Objetivo**: Substituir ClickUp como motor operacional, mantendo visibilidade para stakeholders via Beads Viewer

---

## Contexto

O projeto usa ClickUp como ferramenta de gestao, mas na pratica ele serve mais como **vitrine visual** para o time do que como motor operacional. O motor real e Claude Code + Git.

**Beads** (`bd`) e um issue tracker leve, git-backed, com suporte nativo a dependencias em grafo. **Beads Viewer** (`bv`) oferece TUI interativo e exports HTML self-contained para stakeholders.

### O que ja temos (pre-beads)

| Componente | Funcao |
|------------|--------|
| `.claude/commands/project/iniciar.md` | Cria branch + move task no ClickUp para "doing" |
| `.claude/commands/project/enviar.md` | Push + PR + move task para "in review" |
| `.claude/commands/project/status.md` | Dashboard git + ClickUp + PR |
| `.claude/commands/project/testar.md` | Lint + tests + build |
| `.claude/commands/project/corrigir.md` | Le feedback do PR + aplica correcoes |
| `.claude/commands/project/greenfield.md` | Bootstrap completo de projeto (6 passos) |
| `.claude/commands/project/brownfield.md` | Onboarding de projeto existente |
| `.claude/commands/project/clickup-*.md` | Setup ClickUp (criar, popular, sprint, sync) |
| `.claude/lib/clickup/*.js` | Helpers, adapter, factory para ClickUp API |
| `.claude/rules/*.md` | Enforcement: branch, commit, PR, git workflow |

### O que o Beads traz

| Ferramenta | Capacidade |
|------------|------------|
| `bd` CLI v0.49+ | Issue tracker git-backed com dependencias, labels, sprints |
| `bd prime` | Contexto AI-optimized (~1-2k tokens) para agentes |
| `bd ready` | Mostra issues sem blockers, prontas para trabalhar |
| `bd dep add` | Grafo de dependencias entre issues |
| `bd sync` | Sync bidirecional com git (JSONL versionado) |
| `bv --robot-triage` | JSON com PageRank, scores, recomendacoes para agentes |
| `bv --robot-insights` | 9 metricas de grafo (PageRank, betweenness, critical path, ciclos) |
| `bv --robot-plan` | Plano de execucao com tracks paralelas respeitando deps |
| `bv --robot-burndown` | Dados de burndown por sprint |
| `bv --export-graph` | HTML self-contained (~300KB) com grafo interativo D3 |
| `bv --export-md` | Markdown com Mermaid diagrams |
| `bv --export-pages` | Site estatico completo (GitHub Pages) |
| Hooks Claude Code | `SessionStart` e `PreCompact` rodam `bd prime` automaticamente |

---

## Fases de Implementacao

### Fase 1: Instalar e Experimentar - COMPLETA

**Duracao**: 1 dia | **Status**: Done

| Item | Resultado |
|------|-----------|
| `bd` v0.49.6 | Funcionando |
| `bv` v0.14.4 | Funcionando |
| `bd init` | `.beads/` criado (SQLite + JSONL) |
| Git hooks | post-checkout, post-merge, pre-commit, pre-push, prepare-commit-msg |
| Claude hooks | SessionStart + PreCompact (`bd prime`) |
| Plugin beads | `beads@beads-marketplace` no Claude Code |
| `bd create/dep/ready/list` | Testado com 8 tasks + 11 dependencias |
| `bv --robot-triage/insights/plan` | JSON funcional |
| `bv --export-graph/export-md` | HTML 302KB + Markdown com Mermaid |

**Arquivos criados**:
- `.beads/` (issues.jsonl versionado, db ignorado)
- `.gitattributes` (merge driver JSONL)
- `AGENTS.md` (instrucoes para agentes)
- `.claude/settings.json` (plugin beads)
- `.gitignore` (entradas para `.bv/` e exports)

---

### Fase 2: Adaptar Comandos `/project:*` - PROXIMA

**Duracao estimada**: 2-3 dias
**Objetivo**: Comandos `/project:*` usam beads como motor, ClickUp como sync opcional

#### Tarefas

##### 2.1: Adaptar `/project:iniciar`

**Atual**: Recebe ClickUp task ID, busca na API, cria branch, move status no ClickUp.

**Novo**: Recebe bead ID **ou** ClickUp task ID, opera via beads, sync opcional com ClickUp.

```
Fluxo novo:
1. Receber argumento (bead ID ou ClickUp task ID)
2. Se bead ID → bd show <id> para obter detalhes
3. Se ClickUp ID → buscar na API, encontrar/criar bead correspondente
4. bd update <id> --status=in_progress (marcar como "doing")
5. Criar branch: feature/<bead-short-id>-<descricao>
6. Se ClickUp configurado → sync status para "doing" via API
7. Exibir resumo
```

**Arquivos**: `.claude/commands/project/iniciar.md`

##### 2.2: Adaptar `/project:enviar`

**Atual**: Detecta task ID da branch, push, cria PR, atualiza ClickUp.

**Novo**: Opera via beads, sync ClickUp opcional.

```
Fluxo novo:
1. Detectar bead ID da branch (feature/<id>-desc)
2. bd update <id> --label in-review (marcar como review)
3. Commit + push
4. Criar PR (gh pr create --base develop)
5. Se ClickUp configurado → sync status "in review" + campo PR
6. Exibir resumo com link PR
```

**Arquivos**: `.claude/commands/project/enviar.md`

##### 2.3: Adaptar `/project:status`

**Atual**: Busca tudo no ClickUp API + git + GitHub PR.

**Novo**: Usa `bv --robot-triage` como fonte primaria, complementa com git/PR.

```
Fluxo novo:
1. Git: branch, status, log
2. Beads: bv --robot-triage --format json (triage completa)
3. Beads: bv --robot-insights --format json (metricas do grafo)
4. GitHub: gh pr view (se houver PR aberto)
5. Montar dashboard unificado:
   - Triage recomendacoes (top picks do bv)
   - Metricas do grafo (PageRank, critical path)
   - Status git local
   - Status PR (se existir)
   - Se ClickUp configurado → sprint progress
```

**Arquivos**: `.claude/commands/project/status.md`

##### 2.4: Adaptar `/project:greenfield`

**Atual**: 6 passos incluindo ClickUp setup no Passo 6.

**Novo**: Passo 6 usa beads como default, ClickUp como opcao.

```
Passo 6 novo:
1. bd init (se ainda nao inicializado)
2. Para cada epic do PRD shardado:
   - bd create --type=feature --title="Epic: <nome>" --priority=1
3. Para cada story dentro de cada epic:
   - bd create --type=task --title="<nome>" --priority=<P>
   - bd dep add <story-id> <epic-id>
4. Configurar sprint labels (bd label add <id> sprint-1)
5. bv --export-graph project-board.html (gerar visual)
6. Se ClickUp configurado → /project:beads-sync push
```

**Arquivos**: `.claude/commands/project/greenfield.md`

##### 2.5: Criar `/project:triage`

**Novo comando** que expoe o `bv --robot-triage` formatado para humanos.

```
Fluxo:
1. bv --robot-triage --format json
2. Formatar output legivel:
   - Top 5 recomendacoes com scores e razoes
   - Quick wins
   - Blockers to clear
   - Grafo health
3. Sugerir proximo passo: /project:iniciar <top-pick-id>
```

**Arquivos**: `.claude/commands/project/triage.md` (NOVO)

##### 2.6: Criar `/project:graph`

**Novo comando** que gera e exibe o grafo de dependencias.

```
Fluxo:
1. bv --export-graph .bv/project-graph.html
2. Exibir path do HTML gerado
3. Se --md flag → bv --export-md report.md
4. Se --plan flag → bv --robot-plan (plano de execucao)
```

**Arquivos**: `.claude/commands/project/graph.md` (NOVO)

##### 2.7: Atualizar `beads-clickup-sync.js`

Ja criado na sessao anterior. Validar que funciona end-to-end:
- Push: bead → ClickUp task (criar/atualizar)
- Pull: ClickUp task → bead (importar)
- Mapping persistido em `.beads/clickup-mapping.json`

**Arquivos**: `.claude/lib/clickup/beads-clickup-sync.js` (ja existe)

---

### Fase 3: CI/CD Visual - Dashboard Automatico

**Duracao estimada**: 1 dia
**Objetivo**: Stakeholders acessam dashboard HTML via GitHub Pages, atualizado a cada push

#### Tarefas

##### 3.1: GitHub Action para export automatico

```yaml
# .github/workflows/beads-dashboard.yml
name: Beads Dashboard
on:
  push:
    branches: [develop, main]
    paths: ['.beads/**']
jobs:
  dashboard:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Install bd + bv
        run: |
          curl -fsSL https://beads.dev/install.sh | bash
          curl -fsSL https://beads.dev/install-bv.sh | bash
      - name: Generate dashboard
        run: bv --export-pages ./dashboard
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dashboard
```

**Arquivos**: `.github/workflows/beads-dashboard.yml` (NOVO)

##### 3.2: Configurar GitHub Pages

- Habilitar Pages no repo (branch `gh-pages`)
- Adicionar link no README

##### 3.3: Badge de status no README

Adicionar badge com link para o dashboard:
```markdown
[![Project Board](https://img.shields.io/badge/Board-Beads%20Dashboard-blue)](https://org.github.io/repo/)
```

---

### Fase 4: Migrar ou Desativar ClickUp

**Duracao estimada**: 1-2 dias
**Objetivo**: Eliminar dependencia do ClickUp, mantendo fallback

**Pre-requisito**: Time confortavel com beads + dashboard HTML por pelo menos 1-2 sprints.

#### Tarefas

##### 4.1: Exportar tasks do ClickUp para beads

```
1. GET /api/v2/list/<id>/task?include_closed=true
2. Para cada task → bd create com titulo, descricao, prioridade
3. Mapear dependencias (se existirem no ClickUp)
4. Salvar mapping completo em .beads/clickup-mapping.json
```

##### 4.2: Simplificar comandos /project:*

Remover blocos de codigo ClickUp dos comandos:
- `/project:iniciar` → so beads, sem ClickUp API
- `/project:enviar` → so beads + git + PR
- `/project:status` → so beads + bv + git + PR

##### 4.3: Arquivar integracao ClickUp

Mover (nao deletar) para `.claude/lib/clickup/archived/`:
- `clickup-helpers.js`
- `clickup-adapter.js`
- `beads-clickup-sync.js`

Manter `pm-adapter.js` e `pm-adapter-factory.js` como interfaces genericas.

##### 4.4: Atualizar documentacao

- `CLAUDE.md` → remover secoes ClickUp-specific
- `rules/*.md` → remover validacoes de custom fields ClickUp
- `AGENTS.md` → ja esta correto (usa bd)

---

## Mapa de Dependencias

```
Fase 1 (DONE)
  └── Fase 2 (adaptar comandos)
        ├── 2.1 iniciar
        ├── 2.2 enviar (depende de 2.1 para testar fluxo completo)
        ├── 2.3 status
        ├── 2.4 greenfield
        ├── 2.5 triage (NOVO)
        ├── 2.6 graph (NOVO)
        └── 2.7 sync validation
              └── Fase 3 (CI/CD visual)
                    ├── 3.1 GitHub Action
                    ├── 3.2 Pages config
                    └── 3.3 README badge
                          └── Fase 4 (migrar ClickUp)
                                ├── 4.1 export tasks
                                ├── 4.2 simplificar comandos
                                ├── 4.3 arquivar clickup
                                └── 4.4 atualizar docs
```

## Riscos e Mitigacoes

| Risco | Impacto | Mitigacao |
|-------|---------|----------|
| Time nao se adapta ao HTML dashboard | Alto | Manter ClickUp sync ativo ate confianca |
| `bd`/`bv` tem bug ou limitacao | Medio | Versoes estao estáveis (0.49+/0.14+), comunidade ativa |
| Merge conflicts no JSONL | Baixo | `.gitattributes` com merge driver ja configurado |
| ClickUp API muda/quebra | Baixo | Sync e opcional, nao bloqueia dev work |
| Agentes perdem contexto | Baixo | Hooks `bd prime` no SessionStart/PreCompact |

## Metricas de Sucesso

| Metrica | Meta |
|---------|------|
| Comandos `/project:*` funcionam sem ClickUp | Fase 2 completa |
| Dashboard HTML auto-deploy a cada push | Fase 3 completa |
| Zero chamadas ClickUp API no fluxo diario | Fase 4 completa |
| Tempo de `bv --robot-triage` | < 100ms |
| Token usage do `bd prime` | < 2k tokens |

---

## Referencia Rapida: Beads CLI

### Comandos mais usados nos fluxos

| Acao | Comando |
|------|---------|
| Criar issue | `bd create --title="..." --type=task --priority=2` |
| Ver issues prontas | `bd ready` |
| Iniciar trabalho | `bd update <id> --status=in_progress` |
| Adicionar label | `bd label add <id> <label>` |
| Dependencia | `bd dep add <issue> <depends-on>` |
| Fechar | `bd close <id>` |
| Triage AI | `bv --robot-triage --format json` |
| Insights | `bv --robot-insights --format json` |
| Plano execucao | `bv --robot-plan --format json` |
| Export HTML | `bv --export-graph output.html` |
| Export Pages | `bv --export-pages ./dir` |
| Sync git | `bd sync` |

### Output JSON do `bv --robot-triage`

Estrutura principal:
```
{
  "triage": {
    "quick_ref": {
      "open_count": N,
      "actionable_count": N,
      "blocked_count": N,
      "top_picks": [{ "id", "title", "score", "reasons", "unblocks" }]
    },
    "recommendations": [{
      "id", "title", "type", "status", "priority",
      "score", "breakdown": { "pagerank", "betweenness", ... },
      "action", "reasons"
    }],
    "quick_wins": [{ "id", "title", "score", "reason" }],
    "blockers_to_clear": [...]
  }
}
```

### Prioridades Beads vs ClickUp Fibonacci

| Beads | Significado | ClickUp Fibonacci |
|-------|-------------|-------------------|
| P0 | Critical | 13 |
| P1 | High | 8 |
| P2 | Medium | 5 |
| P3 | Low | 3 |
| P4 | Backlog | 1 |
