# /project:graph - Visualizar grafo de dependencias

## Descricao
Gera e exibe o grafo de dependencias do projeto via beads viewer. Pode gerar HTML interativo, Markdown com Mermaid, ou plano de execucao.

## Parametro
$ARGUMENTS = (opcional):
- (vazio) → gerar HTML interativo
- `plan` → mostrar plano de execucao com tracks paralelas
- `md` → gerar Markdown com Mermaid diagrams
- `insights` → mostrar metricas do grafo (PageRank, critical path, ciclos)

## Fluxo

### Se argumento vazio (HTML interativo):

```bash
bv --export-graph .bv/project-graph.html
```

Exibir:
```
Grafo gerado: .bv/project-graph.html (N nodes, M edges)

Para visualizar:
  - Abrir no browser: .bv/project-graph.html
  - Ou preview server: bv --preview-pages .bv/dashboard
```

### Se `plan`:

```bash
bv --robot-plan --format json
```

Extrair e formatar o plano de execucao:

```
=== Plano de Execucao ===

Track 1 (paralelo):
  1. frankflow-ai-squad-6nw - 2.1 Adaptar iniciar [P1]
  2. frankflow-ai-squad-ijy - 2.3 Adaptar status [P1]
  3. frankflow-ai-squad-w7q - 2.5 Criar triage [P2]

Track 2 (depende de Track 1):
  1. frankflow-ai-squad-m27 - 2.2 Adaptar enviar [P1]

Sequential:
  1. frankflow-ai-squad-994 - 3.1 GitHub Action
  2. frankflow-ai-squad-bqv - 3.2 GitHub Pages
  3. frankflow-ai-squad-ypk - 3.3 README badge
```

### Se `md`:

```bash
bv --export-md .bv/project-report.md
```

Exibir:
```
Report gerado: .bv/project-report.md

Abra com Ctrl+Shift+V no VS Code para preview com Mermaid diagrams.
```

### Se `insights`:

```bash
bv --robot-insights --format json
```

Extrair e formatar metricas:

```
=== Graph Insights ===

Estrutura:
  Nodes: 18 | Edges: 22
  Componentes: 1 (grafo conectado)

Critical Path (tamanho: 5):
  brt → lgj → udb → 2oi → 5vh

Top 5 por PageRank (mais influentes):
  1. frankflow-ai-squad-brt [0.15] Fase 2 epic
  2. frankflow-ai-squad-lgj [0.12] Fase 3 epic
  3. frankflow-ai-squad-udb [0.10] Fase 4 epic
  ...

Ciclos: 0 (grafo aciclico - OK)

Articulation Points (pontos criticos):
  - frankflow-ai-squad-lgj (remover desconecta o grafo)

K-Core: ...
```

## Notas
- Requer `bv` instalado (beads viewer)
- HTML export e self-contained (~300KB), funciona offline
- Para dashboard completo (kanban + grafo + insights), usar `bv --export-pages`
- O plano de execucao respeita dependencias e sugere paralelismo
