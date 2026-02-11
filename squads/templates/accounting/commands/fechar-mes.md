# /project:fechar-mes - Procedimento de fechamento mensal

## Descricao
Executa o procedimento completo de fechamento contabil do mes, verificando todas as etapas obrigatorias e gerando checklist de conclusao.

## Parametro
$ARGUMENTS = mes/ano (ex: "01/2026") ou vazio para mes anterior

## Fluxo

### Passo 1: Iniciar checklist de fechamento

```
=== Fechamento Mensal - $PERIODO ===

Checklist obrigatorio:

Etapa 1: Lancamentos
  [ ] Todos os lancamentos do periodo inseridos
  [ ] Notas fiscais de entrada lancadas
  [ ] Notas fiscais de saida conferidas
  [ ] Provisoes realizadas (ferias, 13o, etc.)
  [ ] Depreciacao calculada e lancada

Etapa 2: Conciliacoes
  [ ] Conciliacao bancaria de todas as contas
  [ ] Conciliacao de contas a receber
  [ ] Conciliacao de contas a pagar
  [ ] Conciliacao de estoque (se aplicavel)

Etapa 3: Apuracoes
  [ ] Apuracao de impostos federais
  [ ] Apuracao de impostos estaduais (ICMS)
  [ ] Apuracao de impostos municipais (ISS)
  [ ] Apuracao de folha de pagamento

Etapa 4: Validacoes
  [ ] Balancete equilibrado (D = C)
  [ ] Equacao patrimonial conferida
  [ ] Contas transitarias zeradas
  [ ] Resultado do periodo calculado

Etapa 5: Obrigacoes acessorias
  [ ] SPED Fiscal transmitido
  [ ] SPED Contribuicoes transmitido
  [ ] EFD-Reinf transmitido
  [ ] eSocial em dia
  [ ] DCTF transmitida
  [ ] GIA transmitida (se aplicavel)
```

### Passo 2: Verificar cada etapa

Para cada item do checklist:
1. Verificar se foi concluido
2. Se pendente, orientar como resolver
3. Marcar como concluido apos verificacao

### Passo 3: Gerar DRE do periodo

Demonstracao do Resultado do Exercicio:
```
Receita Bruta: R$ XXX.XXX,XX
(-) Deducoes: R$ XX.XXX,XX
= Receita Liquida: R$ XXX.XXX,XX
(-) CMV/CSV: R$ XX.XXX,XX
= Lucro Bruto: R$ XXX.XXX,XX
(-) Despesas Operacionais: R$ XX.XXX,XX
= Resultado Operacional: R$ XX.XXX,XX
(+/-) Resultado Financeiro: R$ X.XXX,XX
= Resultado antes IR/CS: R$ XX.XXX,XX
(-) IR/CS: R$ X.XXX,XX
= Resultado Liquido: R$ XX.XXX,XX
```

### Passo 4: Encerrar contas de resultado

Se fechamento anual (dezembro):
- Transferir saldo de receitas e despesas para Lucros/Prejuizos Acumulados
- Zerar contas de resultado

### Passo 5: Gerar relatorio de fechamento

```
=== Fechamento Concluido - $PERIODO ===

Status: COMPLETO
Items verificados: 20/20

DRE Resumo:
  Receita Liquida: R$ XXX.XXX,XX
  Resultado Liquido: R$ XX.XXX,XX
  Margem: XX%

Pendencias: 0
Alertas: 2
  - Despesa de telefone 30% acima da media
  - Conta de provisao de ferias cresceu 15%

Proximo: Fechamento $PROXIMO_PERIODO
```

## Notas
- O fechamento e sequencial: cada etapa depende da anterior
- Nao fechar mes com conciliacoes pendentes
- Alertar sobre variacoes significativas vs meses anteriores
- Manter log de fechamento para auditoria
- Se erro encontrado, nao fechar e orientar correcao
