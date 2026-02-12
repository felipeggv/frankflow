# /MMOS:tasks:test-fidelity

> Validate cognitive clone authenticity through structured testing protocol across personality, knowledge, style, frameworks, and edge cases.

## O que faz

Executa protocolo de testes estruturado para validar que o clone cognitivo representa com precisao os padroes de pensamento, estilo de comunicacao, conhecimento e tomada de decisao da personalidade-alvo. Avalia em 5 categorias: Personality Alignment, Knowledge Accuracy, Communication Style, Framework Application, Edge Case Handling. Target de fidelidade: 94% (DNA Mental completo).

## Parametros

$ARGUMENTS

- **active_clone** (required) — Currently active clone data (from activation)
- **test_protocol** (optional, default: "standard") — Protocol: `quick` (5 questions, ~5min, threshold 70%), `standard` (15 questions, ~10min, threshold 85%), `comprehensive` (30+ questions, ~15min, threshold 90%), `blind` (user-driven, threshold 94%)

## Execucao

Carregue e execute a task completa de `_imports/mmos-squad/tasks/test-fidelity.md`.

Passe os argumentos fornecidos em $ARGUMENTS como parametros da task.

## Pipeline

**Fase 6: TESTING** — Fase final do pipeline. Valida qualidade do clone antes de deployment para producao.

- Quick test: bom para iteracao durante desenvolvimento
- Standard test: requerido antes de production deployment
- Comprehensive test: para use cases high-stakes
- Blind test: gold standard com avaliadores humanos
