# /project:corrigir - Corrigir issues do review (CodeRabbit/CI/colega)

## Descricao
Le os comentarios do PR (CodeRabbit, CI, reviewer) e aplica as correcoes necessarias.

## Parametro
$ARGUMENTS = (opcional) foco especifico: "coderabbit", "ci", "lint", ou descricao livre

## Fluxo

1. **Detectar branch e PR**:
   ```bash
   BRANCH=$(git branch --show-current)
   ```

2. **Buscar PR aberto para esta branch**:
   ```bash
   gh pr view $BRANCH --json number,title,url,reviewDecision,statusCheckRollup,comments,reviews
   ```

3. **Analisar feedback**:

   **a) CI/Status Checks:**
   ```bash
   gh pr checks $BRANCH
   ```
   - Identificar checks que falharam
   - Ler logs de erro do CI

   **b) CodeRabbit reviews:**
   ```bash
   gh pr view $BRANCH --json reviews,comments
   ```
   - Filtrar comentarios do CodeRabbit
   - Extrair sugestoes de melhoria

   **c) Reviews de colegas:**
   - Ler review comments pedindo mudancas

4. **Classificar e priorizar issues**:
   - Erros de CI (bloqueantes) primeiro
   - Sugestoes de CodeRabbit
   - Pedidos do reviewer

5. **Aplicar correcoes**:
   - Para cada issue identificada, fazer a correcao no codigo
   - Manter foco: so corrigir o que foi pedido

6. **Commitar e push**:
   ```bash
   git add .
   git commit -m "fix: corrige review feedback #TASK_ID"
   git push
   ```

7. **Exibir resumo**:
   ```
   Correcoes aplicadas:
   - [x] CI: corrigido erro de lint em X
   - [x] CodeRabbit: melhorado tratamento de erro em Y
   - [x] Review: adicionado validacao em Z

   Push feito. Aguardando nova rodada de CI/review.
   ```

## Notas
- Se nao houver PR aberto, avisar e sugerir `/project:enviar`
- Se todos os checks passaram e reviews aprovaram, avisar que esta pronto para merge
- Nao fazer mudancas alem do que foi pedido nos reviews
