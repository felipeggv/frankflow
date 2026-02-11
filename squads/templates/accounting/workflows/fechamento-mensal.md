# Workflow: Fechamento Mensal

Fluxo completo de fechamento contabil mensal.

---

## Entry Point

Final do mes contabil. Todos os lancamentos devem estar inseridos.

---

## Decision Tree

```
Fechamento Mensal
    |
    +- Lancamentos completos?
    |   +- Yes -> Go to step 2
    |   +- No -> Completar lancamentos pendentes
    |
    +- Conciliacoes feitas?
    |   +- Yes -> Go to step 3
    |   +- No -> /project:conciliar-banco (para cada conta)
    |
    +- Impostos apurados?
    |   +- Yes -> Go to step 4
    |   +- No -> /project:apurar-impostos
    |
    +- Balancete equilibrado?
    |   +- Yes -> Go to step 5
    |   +- No -> Investigar diferenca
    |
    +- Obrigacoes acessorias transmitidas?
    |   +- Yes -> Go to step 6
    |   +- No -> Transmitir pendentes
    |       +- /project:validar-sped (validar antes)
    |
    +- Gerar relatorios finais
    |   +- /project:gerar-balancete
    |   +- /project:gerar-relatorio dre
    |
    +- Marcar mes como fechado
        +- DONE
```

---

## Sequencia Detalhada

### Semana 1 (dias 1-7 do mes seguinte)

1. **Conferir lancamentos**
   - Notas fiscais de entrada lancadas
   - Notas fiscais de saida conferidas
   - Folha de pagamento lancada
   - Depreciacao calculada
   - Provisoes registradas

2. **Conciliacoes bancarias**
   - Conciliar todas as contas bancarias
   - Resolver pendencias encontradas

### Semana 2 (dias 8-14)

3. **Apuracao de impostos**
   - Calcular e conferir tributos
   - Gerar guias de pagamento
   - Registrar provisoes de impostos

4. **Validacao do balancete**
   - Gerar balancete preliminar
   - Verificar equilibrio (D = C)
   - Conferir saldos atipicos

### Dia 15 (prazo de obrigacoes)

5. **Transmissao de obrigacoes**
   - SPED Fiscal
   - SPED Contribuicoes
   - EFD-Reinf
   - eSocial
   - DCTF

### Semana 3 (dias 16-20)

6. **Relatorios finais**
   - Balancete definitivo
   - DRE do periodo
   - Relatorio gerencial

7. **Fechamento**
   - Registrar fechamento no sistema
   - Bloquear periodo contra lancamentos
   - Atualizar bead de fechamento

---

## Checklist Completo

```
Fechamento $PERIODO:

Lancamentos:
  [ ] NFs de entrada
  [ ] NFs de saida
  [ ] Folha de pagamento
  [ ] Depreciacao
  [ ] Provisoes (ferias, 13o)
  [ ] Rateios de despesas

Conciliacoes:
  [ ] Banco 1 (Itau)
  [ ] Banco 2 (Bradesco)
  [ ] Contas a receber
  [ ] Contas a pagar

Apuracoes:
  [ ] PIS/COFINS
  [ ] IRPJ/CSLL
  [ ] ISS
  [ ] ICMS
  [ ] INSS/FGTS

Obrigacoes:
  [ ] SPED Fiscal
  [ ] SPED Contribuicoes
  [ ] EFD-Reinf
  [ ] eSocial
  [ ] DCTF

Relatorios:
  [ ] Balancete
  [ ] DRE
  [ ] Gerencial
```

---

**Version**: 1.0.0
