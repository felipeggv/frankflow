# /project:conciliar-banco - Conciliacao bancaria

## Descricao
Realiza conciliacao bancaria comparando extrato bancario com lancamentos contabeis, identificando divergencias e sugerindo ajustes.

## Parametro
$ARGUMENTS = banco e periodo (ex: "Itau 01/2026") ou vazio para modo interativo

## Fluxo

### Passo 1: Identificar conta e periodo

1. **Banco e conta**: solicitar se nao fornecido
2. **Periodo**: mes/ano para conciliar
3. **Saldo anterior**: saldo final do mes anterior (conferido)

### Passo 2: Coletar dados

1. **Extrato bancario**:
   - Importar de arquivo (OFX, CSV, PDF)
   - Ou inserir manualmente: data, historico, valor

2. **Lancamentos contabeis**:
   - Buscar no sistema contabil
   - Ou importar de planilha
   - Filtrar por conta contabil e periodo

### Passo 3: Conciliar automaticamente

Para cada lancamento do extrato:
1. Buscar correspondente nos lancamentos contabeis (por valor e data proxima)
2. Se match exato: marcar como conciliado
3. Se match parcial (valor igual, data diferente): sugerir match
4. Se sem match: marcar como pendente

### Passo 4: Tratar divergencias

```
=== Conciliacao Bancaria - $BANCO $PERIODO ===

Saldo inicial (extrato): R$ XX.XXX,XX
Saldo inicial (contabil): R$ XX.XXX,XX

Conciliados automaticamente: 45 lancamentos
Pendentes de conciliacao: 8 lancamentos

Divergencias encontradas:

1. Extrato sem correspondente contabil:
   05/01 - Tarifa bancaria - R$ 45,00
   12/01 - Debito automatico energia - R$ 380,00
   → Acao: Criar lancamentos contabeis

2. Contabil sem correspondente no extrato:
   10/01 - Pagamento fornecedor ABC - R$ 2.500,00
   → Acao: Verificar se cheque nao compensou

3. Valores divergentes:
   08/01 - Recebimento cliente XYZ
   Extrato: R$ 5.000,00 | Contabil: R$ 5.200,00
   Diferenca: R$ 200,00
   → Acao: Verificar desconto/juros

Saldo final (extrato): R$ XX.XXX,XX
Saldo final (contabil): R$ XX.XXX,XX
Diferenca: R$ XXX,XX
```

### Passo 5: Sugerir ajustes

Para cada divergencia, sugerir:
- Lancamento contabil a criar
- Conta debito e credito
- Historico sugerido

### Passo 6: Gerar relatorio final

Apos ajustes:
```
Conciliacao finalizada:
  Saldo extrato: R$ XX.XXX,XX
  Saldo contabil: R$ XX.XXX,XX
  Diferenca: R$ 0,00 (CONCILIADO)
```

## Notas
- Manter tolerancia de +/- 1 dia para match de datas
- Alertar sobre lancamentos de valor alto sem correspondente
- Guardar historico de conciliacoes anteriores
- Sugerir lancamentos padrao para taxas bancarias recorrentes
