# Skill: Status do Projeto

Exibe dashboard unificado com metricas do projeto via beads.

## Fluxo

1. Rodar `bv --robot-triage --format json` para dados de triage
2. Rodar `bv --robot-insights --format json` para metricas do grafo
3. Verificar task atual (`bd list --status=in_progress`)
4. Montar e exibir dashboard formatado

## Uso

```
/project:status
/project:status triage
/project:status graph
```

## Opcoes
- `(vazio)` - Dashboard completo
- `triage` - Foco em recomendacoes
- `graph` - Foco em metricas do grafo
