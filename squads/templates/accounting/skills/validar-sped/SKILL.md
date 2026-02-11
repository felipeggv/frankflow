# Skill: Validar SPED

Valida arquivos SPED antes da transmissao.

## Uso
```
/project:validar-sped fiscal 01/2026
/project:validar-sped contribuicoes 01/2026
/project:validar-sped contabil 2025
```

## Fluxo
1. Identificar tipo de SPED e periodo
2. Validar estrutura (registros obrigatorios, formato)
3. Validar conteudo (CNPJs, chaves NFe, aliquotas)
4. Gerar relatorio de validacao
5. Sugerir correcoes para erros encontrados
