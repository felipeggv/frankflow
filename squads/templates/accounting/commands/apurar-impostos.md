# /project:apurar-impostos - Apuracao fiscal de um periodo

## Descricao
Realiza a apuracao de impostos de um periodo especifico: coleta dados, calcula tributos, gera relatorios e prepara declaracoes.

## Parametro
$ARGUMENTS = periodo (ex: "01/2026", "2026-01") ou vazio para mes atual

## Fluxo

### Passo 1: Definir periodo e regime tributario

1. **Identificar periodo**:
   - Se argumento fornecido: usar o periodo
   - Se vazio: usar mes anterior ao atual

2. **Confirmar regime tributario**:
   - Simples Nacional
   - Lucro Presumido
   - Lucro Real
   - MEI

3. **Listar impostos aplicaveis por regime**:

   **Simples Nacional:**
   - DAS (guia unica)

   **Lucro Presumido:**
   - IRPJ (trimestral)
   - CSLL (trimestral)
   - PIS (mensal)
   - COFINS (mensal)
   - ISS (mensal, se servicos)
   - ICMS (mensal, se comercio)

   **Lucro Real:**
   - IRPJ (trimestral ou anual)
   - CSLL (trimestral ou anual)
   - PIS (mensal, nao cumulativo)
   - COFINS (mensal, nao cumulativo)
   - ISS (mensal)
   - ICMS (mensal)

### Passo 2: Coletar dados de faturamento

1. **Solicitar dados do periodo**:
   - Faturamento bruto
   - Deducoes (devolvucoes, descontos)
   - Faturamento liquido
   - Compras/despesas com credito tributario
   - Folha de pagamento (para CPP)

2. **Verificar consistencia**:
   - Faturamento vs notas fiscais emitidas
   - Creditos vs notas de entrada
   - Alertar discrepancias

### Passo 3: Calcular tributos

Para cada imposto aplicavel:
1. Identificar base de calculo
2. Aplicar aliquota
3. Deduzir creditos (se aplicavel)
4. Calcular valor a pagar

### Passo 4: Gerar relatorio de apuracao

```
=== Apuracao Fiscal - $PERIODO ===

Empresa: $EMPRESA
CNPJ: $CNPJ
Regime: $REGIME

Faturamento:
  Bruto: R$ XX.XXX,XX
  Deducoes: R$ X.XXX,XX
  Liquido: R$ XX.XXX,XX

Impostos Apurados:
  PIS:    R$ XXX,XX (aliq: 0,65%)
  COFINS: R$ X.XXX,XX (aliq: 3,00%)
  ISS:    R$ X.XXX,XX (aliq: 5,00%)
  IRPJ:   R$ X.XXX,XX (base presumida: 32%)
  CSLL:   R$ XXX,XX (base presumida: 32%)

  Total: R$ XX.XXX,XX

Vencimentos:
  PIS/COFINS: dia 25/$MES_SEGUINTE
  ISS: dia 10/$MES_SEGUINTE
  IRPJ/CSLL: ultimo dia util do trimestre seguinte

Status: Apurado (pendente envio)
```

### Passo 5: Criar bead para acompanhamento

```bash
bd create --title="Apuracao fiscal $PERIODO" --type=task --priority=1
```

## Notas
- Sempre confirmar regime tributario antes de calcular
- Alertar sobre prazos proximos de vencimento
- Manter historico de apuracoes anteriores para comparacao
- Validar dados de entrada antes de calcular
- Gerar arquivo para importacao no sistema contabil (se aplicavel)
