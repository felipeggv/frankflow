# /project:gerar-balancete - Gerar balancete mensal

## Descricao
Gera balancete de verificacao para um periodo, consolidando todos os lancamentos contabeis por conta.

## Parametro
$ARGUMENTS = periodo (ex: "01/2026") ou vazio para mes atual

## Fluxo

### Passo 1: Definir periodo e parametros

1. **Periodo**: mes/ano
2. **Tipo**: mensal ou acumulado (YTD)
3. **Nivel de detalhe**: sintetico (grupos) ou analitico (todas as contas)

### Passo 2: Coletar saldos

Para cada conta contabil do plano de contas:
1. Saldo anterior (debito e credito)
2. Movimentacao do periodo (debitos e creditos)
3. Saldo atual

### Passo 3: Gerar balancete

```
=== Balancete de Verificacao - $PERIODO ===

Empresa: $EMPRESA
CNPJ: $CNPJ

| Conta | Descricao | Saldo Anterior | Debitos | Creditos | Saldo Atual |
|-------|-----------|----------------|---------|----------|-------------|
| 1     | ATIVO     | XX.XXX,XX D    | XX.XXX  | XX.XXX   | XX.XXX,XX D |
| 1.1   | Circulante| XX.XXX,XX D    | XX.XXX  | XX.XXX   | XX.XXX,XX D |
| 1.1.1 | Caixa     | X.XXX,XX D     | X.XXX   | X.XXX    | X.XXX,XX D  |
| 1.1.2 | Bancos    | XX.XXX,XX D    | XX.XXX  | XX.XXX   | XX.XXX,XX D |
| ...   | ...       | ...            | ...     | ...      | ...         |
| 2     | PASSIVO   | XX.XXX,XX C    | XX.XXX  | XX.XXX   | XX.XXX,XX C |
| 3     | PL        | XX.XXX,XX C    | XX.XXX  | XX.XXX   | XX.XXX,XX C |
| 4     | RECEITAS  | XX.XXX,XX C    | XX.XXX  | XX.XXX   | XX.XXX,XX C |
| 5     | DESPESAS  | XX.XXX,XX D    | XX.XXX  | XX.XXX   | XX.XXX,XX D |

Totais:
  Debitos: R$ XXX.XXX,XX
  Creditos: R$ XXX.XXX,XX
  Diferenca: R$ 0,00 (EQUILIBRADO)
```

### Passo 4: Validar consistencia

1. Total debitos = Total creditos (obrigatorio)
2. Ativo = Passivo + PL (equacao patrimonial)
3. Resultado do periodo = Receitas - Despesas
4. Contas sem movimentacao (alertar se esperado)
5. Contas com saldo invertido (alertar)

### Passo 5: Gerar relatorio

- Formato: tabela formatada, PDF ou planilha
- Incluir notas sobre inconsistencias encontradas
- Comparativo com mes anterior (se disponivel)

## Notas
- O balancete DEVE estar equilibrado (D = C)
- Se houver diferenca, investigar antes de publicar
- Alertar contas com saldo zerado que nao deveriam estar
- Manter historico para analise de tendencias
