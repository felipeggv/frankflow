# /project:gerar-relatorio - Gerar relatorio financeiro

## Descricao
Gera relatorios financeiros diversos: balanco patrimonial, DRE, fluxo de caixa, relatorio gerencial, ou relatorio customizado.

## Parametro
$ARGUMENTS = tipo de relatorio e periodo:
- `dre 01/2026` → DRE do periodo
- `balanco 2025` → Balanco patrimonial anual
- `fluxo 01/2026` → Fluxo de caixa
- `gerencial 01/2026` → Relatorio gerencial
- `comparativo 2025 2024` → Comparativo entre periodos
- (vazio) → modo interativo

## Fluxo

### Passo 1: Identificar relatorio

1. **Tipo** (selecionar):
   - DRE (Demonstracao do Resultado)
   - Balanco Patrimonial
   - Fluxo de Caixa (direto ou indireto)
   - Relatorio Gerencial (customizavel)
   - Comparativo (periodo vs periodo)

2. **Periodo**: mes, trimestre ou ano
3. **Formato de saida**: tabela, markdown, CSV

### Passo 2: Coletar dados

Buscar dados do sistema contabil:
- Saldos de contas
- Movimentacoes do periodo
- Provisoes e ajustes

### Passo 3: Gerar relatorio

**DRE:**
```
Receita Operacional Bruta
  Vendas de Produtos: R$ XXX.XXX,XX
  Prestacao de Servicos: R$ XXX.XXX,XX
(-) Deducoes da Receita
  Impostos sobre Vendas: (R$ XX.XXX,XX)
  Devolucoes: (R$ X.XXX,XX)
= Receita Operacional Liquida: R$ XXX.XXX,XX
(-) Custo dos Produtos/Servicos: (R$ XX.XXX,XX)
= Lucro Bruto: R$ XXX.XXX,XX
(-) Despesas Operacionais
  Administrativas: (R$ XX.XXX,XX)
  Comerciais: (R$ X.XXX,XX)
  Financeiras Liquidas: (R$ X.XXX,XX)
= Resultado Operacional: R$ XX.XXX,XX
(-) IR e CSLL: (R$ X.XXX,XX)
= Resultado Liquido: R$ XX.XXX,XX
```

**Balanco Patrimonial:**
```
ATIVO                           PASSIVO + PL
Circulante: R$ XXX.XXX         Circulante: R$ XX.XXX
  Caixa: R$ X.XXX               Fornecedores: R$ X.XXX
  Bancos: R$ XX.XXX              Impostos: R$ X.XXX
  Clientes: R$ XX.XXX            Salarios: R$ X.XXX
  Estoques: R$ XX.XXX          Nao Circulante: R$ XX.XXX
Nao Circulante: R$ XX.XXX        Emprestimos: R$ XX.XXX
  Imobilizado: R$ XX.XXX       Patrimonio Liquido: R$ XXX.XXX
  Intangivel: R$ X.XXX           Capital Social: R$ XX.XXX
                                  Reservas: R$ X.XXX
                                  Lucros Acum.: R$ XX.XXX

TOTAL: R$ XXX.XXX               TOTAL: R$ XXX.XXX
```

### Passo 4: Analise automatica

Calcular indicadores:
- Margem bruta e liquida
- Liquidez corrente e seca
- Endividamento
- ROE e ROA
- Variacao vs periodo anterior

### Passo 5: Exibir insights

```
Indicadores:
  Margem Bruta: XX% (anterior: XX%)
  Margem Liquida: XX% (anterior: XX%)
  Liquidez Corrente: X,XX (saudavel: > 1,0)
  Endividamento: XX% (aceitavel: < 60%)

Alertas:
  - Margem liquida caiu 3% vs mes anterior
  - Estoque cresceu 15% sem aumento proporcional de vendas

Recomendacoes:
  - Investigar aumento de despesas administrativas
  - Revisar politica de estoques
```

## Notas
- Relatorios devem seguir normas contabeis (CPC/IFRS)
- Comparativos devem usar mesma base de calculo
- Indicadores sao calculados automaticamente
- Gerar versao resumida (diretoria) e detalhada (contabilidade)
- Manter historico para analise de tendencias
