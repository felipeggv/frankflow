# Workflow: Apuracao Fiscal

Fluxo de apuracao de impostos para um periodo.

---

## Entry Point

Todos os documentos fiscais do periodo estao lancados.

---

## Decision Tree

```
Apuracao Fiscal
    |
    +- Regime tributario identificado?
    |   +- Simples Nacional -> Calcular DAS
    |   +- Lucro Presumido -> Calcular impostos LP
    |   +- Lucro Real -> Calcular impostos LR
    |
    +- Faturamento conferido?
    |   +- Yes -> Go to step 2
    |   +- No -> Conferir faturamento vs NFs emitidas
    |
    +- Compras/entradas conferidas?
    |   +- Yes -> Go to step 3
    |   +- No -> Conferir entradas e creditos
    |
    +- Calcular impostos
    |   +- Para cada imposto aplicavel:
    |       +- Base de calculo
    |       +- Aliquota
    |       +- Creditos (se aplicavel)
    |       +- Valor a pagar
    |
    +- Gerar guias
    |   +- DARF (federais)
    |   +- GARE/DARE (estaduais)
    |   +- Guia ISS (municipal)
    |
    +- Validar valores
    |   +- Comparar com meses anteriores
    |   +- Alertar variacoes >20%
    |
    +- Registrar lancamentos contabeis
    |   +- Provisao de impostos
    |   +- Creditos a compensar
    |
    +- Salvar e reportar
        +- DONE
```

---

## Fluxo por Regime

### Simples Nacional
```
1. Somar faturamento dos ultimos 12 meses (RBT12)
2. Identificar faixa e aliquota efetiva
3. Calcular DAS = Faturamento mensal x Aliquota efetiva
4. Gerar DAS via PGDAS-D
5. Prazo: dia 20 do mes seguinte
```

### Lucro Presumido
```
1. Faturamento → Base presumida (8%, 16% ou 32%)
2. IRPJ = Base x 15% (+10% sobre excedente R$60k/trimestre)
3. CSLL = Base x 9%
4. PIS = Faturamento x 0,65%
5. COFINS = Faturamento x 3,00%
6. ISS = Servicos x aliquota municipal
7. ICMS = Vendas x aliquota estadual (com creditos)
```

### Lucro Real
```
1. Receitas - Despesas = Lucro contabil
2. (+) Adicoes do Lalur
3. (-) Exclusoes do Lalur
4. = Lucro Real
5. IRPJ = Lucro Real x 15% (+10% sobre excedente)
6. CSLL = Lucro Real x 9%
7. PIS = (Receitas - Creditos) x 1,65%
8. COFINS = (Receitas - Creditos) x 7,60%
```

---

## Verificacoes de Seguranca

- Aliquotas conferidas com legislacao vigente
- Base de calculo consistente com contabilidade
- Creditos com documentacao de suporte
- Retencoes na fonte deduzidas corretamente
- Compensacoes com saldo comprovado

---

## Alertas Automaticos

- Variacao > 20% vs mes anterior → investigar
- Credito > debito (saldo credor) → verificar legitimidade
- Imposto zerado com faturamento → verificar isencao/imunidade
- Prazo < 5 dias → alerta urgente

---

**Version**: 1.0.0
