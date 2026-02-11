# /project:validar-sped - Validar arquivos SPED

## Descricao
Valida arquivos SPED (Fiscal, Contribuicoes, Contabil) antes da transmissao, verificando consistencia, obrigatoriedade e formato.

## Parametro
$ARGUMENTS = tipo de SPED e periodo:
- `fiscal 01/2026` → SPED Fiscal (EFD ICMS/IPI)
- `contribuicoes 01/2026` → SPED Contribuicoes (EFD PIS/COFINS)
- `contabil 2025` → SPED Contabil (ECD)
- (vazio) → modo interativo

## Fluxo

### Passo 1: Identificar arquivo SPED

1. **Tipo de SPED** (selecionar):
   - EFD ICMS/IPI (Fiscal)
   - EFD PIS/COFINS (Contribuicoes)
   - ECD (Contabil)
   - ECF (Fiscal do IR)

2. **Periodo de referencia**

3. **Localizar arquivo**: buscar no diretorio do projeto ou solicitar caminho

### Passo 2: Validar estrutura

1. **Registros obrigatorios**:
   - Registro 0000 (abertura)
   - Registro 0001 (abertura do bloco 0)
   - Registro 9999 (encerramento)
   - Registros de cada bloco aberto

2. **Formato dos campos**:
   - CNPJ valido (digitos verificadores)
   - Datas no formato correto (ddmmaaaa)
   - Valores numericos consistentes
   - Campos obrigatorios preenchidos

3. **Sequencia de registros**:
   - Registros na ordem correta
   - Blocos abertos e fechados corretamente
   - Registros filhos apos registros pais

### Passo 3: Validar conteudo

**SPED Fiscal:**
- Notas fiscais com chave de acesso valida
- CFOP compativel com operacao
- Aliquotas corretas por estado
- Base de calculo consistente com valor e aliquota
- Totalizadores conferem com soma dos itens

**SPED Contribuicoes:**
- Receitas totais conferem com faturamento
- Creditos aplicaveis ao regime
- Aliquotas PIS/COFINS corretas
- CST de PIS/COFINS valido

**ECD:**
- Plano de contas referencial mapeado
- Saldos iniciais = saldos finais do periodo anterior
- Debitos = Creditos por lancamento
- Balancete equilibrado

### Passo 4: Gerar relatorio de validacao

```
=== Validacao SPED $TIPO - $PERIODO ===

Arquivo: $CAMINHO
Registros: $TOTAL
Tamanho: $TAMANHO

Validacao Estrutural:
  [OK] Registros obrigatorios presentes
  [OK] Formato de campos correto
  [OK] Sequencia de registros valida

Validacao de Conteudo:
  [OK] CNPJs validos
  [OK] Chaves de acesso NFe corretas
  [ALERTA] 3 notas com CFOP divergente
  [ERRO] 1 nota com base de calculo incorreta

Resumo:
  Erros: 1 (BLOQUEIA transmissao)
  Alertas: 3 (revisar antes de transmitir)
  OK: 15 validacoes

Detalhes dos problemas:
  ERRO #1: Nota 00123456 - Base ICMS R$ 1.000 vs Valor R$ 1.200
  ALERTA #1: Nota 00123457 - CFOP 5102 para operacao de servico
  ...

Acao necessaria:
  → Corrigir erro #1 antes de transmitir
  → Revisar alertas (podem ou nao necessitar correcao)
```

### Passo 5: Sugerir correcoes

Para cada erro encontrado:
- Identificar campo incorreto
- Sugerir valor correto
- Orientar como corrigir no sistema/arquivo

## Notas
- NUNCA transmitir arquivo com erros bloqueantes
- Alertas devem ser revisados mas nao bloqueiam
- Manter log de validacoes para auditoria
- Comparar com periodo anterior para detectar anomalias
- Verificar prazos de transmissao (geralmente dia 15 do mes seguinte)
