# Document Standards - Padroes de Documentos Contabeis

## Objetivo
Garantir que todos os documentos contabeis sigam padroes de formatacao, nomenclatura e organizacao.

---

## Nomenclatura de Arquivos

### Padrao
```
[TIPO]_[EMPRESA]_[PERIODO]_[VERSAO].[EXT]
```

### Exemplos
```
BALANCETE_EMPRESA_ABC_202601_v1.xlsx
DRE_EMPRESA_ABC_2025_ANUAL_v1.pdf
CONCILIACAO_ITAU_202601_v1.xlsx
SPED_FISCAL_202601.txt
FOLHA_EMPRESA_ABC_202601_v1.xlsx
```

### Tipos de Documentos
| Sigla | Tipo |
|-------|------|
| BALANCETE | Balancete de verificacao |
| DRE | Demonstracao do resultado |
| BP | Balanco patrimonial |
| FLUXO | Fluxo de caixa |
| CONCILIACAO | Conciliacao bancaria |
| SPED | Arquivo SPED |
| FOLHA | Folha de pagamento |
| GUIA | Guia de recolhimento |
| NF | Nota fiscal |
| RELATORIO | Relatorio gerencial |

---

## Formatacao de Valores

### Monetarios
- Separador de milhar: ponto (.)
- Separador decimal: virgula (,)
- Simbolo: R$ (com espaco antes do valor)
- Negativos: entre parenteses
- Exemplo: R$ 1.234.567,89 | (R$ 1.234,56)

### Percentuais
- Separador decimal: virgula (,)
- Simbolo: % (sem espaco)
- Casas decimais: 2
- Exemplo: 15,75%

### Datas
- Formato padrao: DD/MM/AAAA
- Em nomes de arquivo: AAAAMM ou AAAAMMDD
- Exemplo: 15/01/2026 | 202601

---

## Plano de Contas

### Estrutura Numerica
```
1       ATIVO
1.1     Ativo Circulante
1.1.1   Disponibilidades
1.1.1.01 Caixa
1.1.1.02 Bancos Conta Movimento
1.1.2   Creditos
1.1.2.01 Clientes
1.2     Ativo Nao Circulante

2       PASSIVO
2.1     Passivo Circulante
2.2     Passivo Nao Circulante
2.3     Patrimonio Liquido

3       RECEITAS
3.1     Receita Operacional
3.2     Receita Financeira

4       DEDUCOES DA RECEITA
4.1     Impostos sobre Vendas

5       CUSTOS
5.1     Custo dos Produtos Vendidos

6       DESPESAS
6.1     Despesas Administrativas
6.2     Despesas Comerciais
6.3     Despesas Financeiras
```

### Regras
- Contas analiticas (ultimas no nivel) recebem lancamentos
- Contas sinteticas (intermediarias) so totalizam
- Natureza: D (devedora) para Ativo/Despesas, C (credora) para Passivo/Receitas
- Novas contas devem seguir a estrutura existente

---

## Controle de Versoes

- Documentos finais: sufixo `_FINAL` ou `_ASSINADO`
- Rascunhos: sufixo `_RASCUNHO` ou `_v1`, `_v2`
- Nunca sobrescrever versao anterior (manter historico)
- Documentos assinados digitalmente sao imutaveis

---

## Armazenamento

### Prazos de Guarda
| Documento | Prazo |
|-----------|-------|
| Livros contabeis | Permanente |
| Notas fiscais | 5 anos |
| Guias de impostos | 5 anos |
| Folha de pagamento | 10 anos |
| FGTS | 30 anos |
| Contratos | 5 anos apos encerramento |

### Organizacao de Pastas
```
docs/
├── contabil/
│   ├── 2026/
│   │   ├── 01/
│   │   │   ├── balancete/
│   │   │   ├── conciliacoes/
│   │   │   └── lancamentos/
│   │   └── anual/
├── fiscal/
│   ├── 2026/
│   │   ├── 01/
│   │   │   ├── sped/
│   │   │   ├── guias/
│   │   │   └── nfe/
├── dp/
│   ├── 2026/
│   │   ├── 01/
│   │   │   ├── folha/
│   │   │   ├── esocial/
│   │   │   └── guias/
└── gerencial/
    └── 2026/
        ├── 01/
        └── relatorios/
```

---

**Ultima atualizacao**: 2026-02-11
