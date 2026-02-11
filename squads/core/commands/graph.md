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
  1. $BEAD_1 - $TITLE_1 [P1]
  2. $BEAD_2 - $TITLE_2 [P1]
  3. $BEAD_3 - $TITLE_3 [P2]

Track 2 (depende de Track 1):
  1. $BEAD_4 - $TITLE_4 [P1]

Sequential:
  1. $BEAD_5 - $TITLE_5
  2. $BEAD_6 - $TITLE_6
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
  $BEAD_A → $BEAD_B → $BEAD_C → $BEAD_D → $BEAD_E

Top 5 por PageRank (mais influentes):
  1. $BEAD_1 [0.15] $TITLE_1
  2. $BEAD_2 [0.12] $TITLE_2
  ...

Ciclos: 0 (grafo aciclico - OK)
```

## Notas
- Requer `bv` instalado (beads viewer)
- HTML export e self-contained (~300KB), funciona offline
- Para dashboard completo (kanban + grafo + insights), usar `bv --export-pages`
- O plano de execucao respeita dependencias e sugere paralelismo
