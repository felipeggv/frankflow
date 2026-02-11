# Skill: Iniciar Task

Prepara o ambiente para trabalhar em uma task do beads.

## Fluxo

1. Receber bead ID (ou sugerir via `bv --robot-next`)
2. Buscar detalhes: `bd show $BEAD_ID`
3. Verificar status e blockers
4. Marcar como in_progress: `bd update $BEAD_ID --status=in_progress`
5. Exibir resumo com proximos passos

## Uso

```
/project:iniciar BEAD_ID
```

Se sem argumento, sugere a task com maior score via triage.
