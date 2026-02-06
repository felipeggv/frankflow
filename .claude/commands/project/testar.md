# /project:testar - Rodar testes e validacoes

## Descricao
Executa a suite de testes do projeto, lint, typecheck e reporta resultados. Corrige problemas simples automaticamente.

## Parametro
$ARGUMENTS = (opcional) escopo: "lint", "unit", "all", ou caminho de arquivo especifico

## Fluxo

1. **Detectar tipo de projeto**:
   - Verificar se existe `package.json` (Node.js)
   - Verificar se existe `pyproject.toml` ou `requirements.txt` (Python)
   - Verificar scripts disponiveis

2. **Executar validacoes** (em ordem):

   **a) Lint:**
   ```bash
   npm run lint 2>&1 || true
   ```

   **b) Typecheck (se disponivel):**
   ```bash
   npm run typecheck 2>&1 || true
   ```

   **c) Testes unitarios:**
   ```bash
   npm test 2>&1 || true
   ```

   **d) Build (se disponivel):**
   ```bash
   npm run build 2>&1 || true
   ```

3. **Analisar resultados**:
   - Quantos testes passaram/falharam
   - Erros de lint
   - Erros de tipo
   - Erros de build

4. **Correcoes automaticas** (se simples):
   - Erros de formatacao: `npm run lint -- --fix`
   - Imports nao usados
   - Trailing whitespace

5. **Exibir relatorio**:
   ```
   Resultados:
     Lint:      OK (ou X erros)
     Typecheck: OK (ou X erros)
     Testes:    15/15 passando (ou X falhando)
     Build:     OK (ou FALHOU)

   Correcoes automaticas:
     - Formatacao corrigida em 3 arquivos

   Problemas pendentes:
     - teste X falhando: [descricao]
   ```

6. **Se tudo passou**:
   ```
   Tudo verde! Pronto para /project:enviar
   ```

## Notas
- Adaptar comandos ao stack do projeto (npm, yarn, pnpm, python, etc.)
- Se nao houver scripts de teste configurados, avisar e sugerir configuracao
- Nao ignorar erros - reportar tudo claramente
