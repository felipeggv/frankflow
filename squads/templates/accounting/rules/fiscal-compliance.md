# Fiscal Compliance Rules - Regras de Conformidade Fiscal

## Objetivo
Garantir que todas as operacoes fiscais respeitem prazos, obrigacoes e normas tributarias.

---

## Prazos de Obrigacoes Acessorias

### Federais
| Obrigacao | Periodicidade | Prazo |
|-----------|--------------|-------|
| DCTF | Mensal | 15o dia util do 2o mes subsequente |
| EFD Contribuicoes | Mensal | 10o dia util do 2o mes subsequente |
| EFD-Reinf | Mensal | Dia 15 do mes subsequente |
| eSocial | Mensal | Dia 15 do mes subsequente |
| ECF | Anual | Ultimo dia util de julho |
| ECD | Anual | Ultimo dia util de maio |
| DIRF | Anual | Ultimo dia util de fevereiro |

### Estaduais
| Obrigacao | Periodicidade | Prazo |
|-----------|--------------|-------|
| EFD ICMS/IPI | Mensal | Dia 15 do mes subsequente |
| GIA | Mensal | Varia por estado |
| DESTDA (Simples) | Mensal | Dia 28 do mes subsequente |

### Municipais
| Obrigacao | Periodicidade | Prazo |
|-----------|--------------|-------|
| ISS (guia) | Mensal | Varia por municipio (geralmente dia 10) |
| DES/NFS-e | Mensal | Varia por municipio |

---

## Regras de Validacao

### Notas Fiscais
- Toda NF-e deve ter chave de acesso valida (44 digitos)
- CFOP deve ser compativel com a operacao
- NCM deve estar atualizado (tabela vigente)
- Aliquota de ICMS conforme estado de destino
- Base de calculo = valor da operacao (exceto reducoes legais)

### Impostos
- Aliquotas aplicaveis devem seguir legislacao vigente
- Creditos tributarios so podem ser aproveitados se permitidos pelo regime
- Compensacoes devem ter base legal
- Retencoes na fonte devem ser controladas e informadas

### Obrigacoes
- NUNCA transmitir apos o prazo sem justificativa
- Retificacoes devem ser feitas dentro do prazo legal
- Manter comprovantes de transmissao por 5 anos
- Multas por atraso devem ser calculadas e provisionadas

---

## Alertas Automaticos

O sistema deve alertar sobre:

1. **Prazos proximos** (7 dias antes do vencimento)
2. **Obrigacoes pendentes** de periodos anteriores
3. **Divergencias** entre faturamento e impostos declarados
4. **Mudancas legislativas** que afetem calculos
5. **Creditos extemporaneos** (fora do prazo de 5 anos)

---

## Regimes Tributarios

### Simples Nacional
- Faturamento maximo: R$ 4.800.000,00/ano
- Anexos I a V (aliquotas progressivas)
- Sublimite estadual: R$ 3.600.000,00
- Fator R (folha/receita) para classificacao de anexo

### Lucro Presumido
- Faturamento maximo: R$ 78.000.000,00/ano
- Presuncao por atividade (8%, 16%, 32%)
- Trimestral obrigatorio
- Sem direito a creditos de PIS/COFINS

### Lucro Real
- Obrigatorio acima de R$ 78 milhoes/ano
- Trimestral ou anual com antecipacoes
- Creditos de PIS/COFINS (nao cumulativo)
- Lalur obrigatorio

---

**Ultima atualizacao**: 2026-02-11
**Referencia**: Legislacao tributaria federal, estadual e municipal vigente
