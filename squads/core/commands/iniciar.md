# /project:iniciar - Iniciar trabalho em uma task

## Descricao
Prepara o ambiente para trabalhar em uma task: busca detalhes no beads e marca como in_progress.

## Parametro
$ARGUMENTS = Bead ID (ex: meu-projeto-6nw) ou vazio para sugestao automatica

## Fluxo

### Passo 1: Identificar a task

1. **Detectar tipo do argumento**:
   - Se comeca com o prefixo do projeto → e bead ID
   - Se e alfanumerico curto → tentar como bead ID
   - Se vazio → rodar `bv --robot-next --format json` e sugerir o top pick

2. **Se bead ID** → buscar detalhes:
   ```bash
   bd show $BEAD_ID --json
   ```

### Passo 2: Mostrar resumo para confirmacao

```
Task: $TITLE
ID: $BEAD_ID
Tipo: $TYPE | Prioridade: $PRIORITY
Status: $STATUS
Dependencias: $DEP_COUNT bloqueando, $DEPENDENT_COUNT dependem desta
```

Se a task tiver blockers nao resolvidos, avisar:
```
Esta task tem N blockers nao resolvidos.
Quer continuar mesmo assim? [s/N]
```

### Passo 3: Marcar como in_progress no beads

```bash
bd update $BEAD_ID --status=in_progress
```

### Passo 4: Exibir resumo

```
Task: $TITLE
Bead: $BEAD_ID
Status: in_progress

Pronto para trabalhar!
```

## Notas
- Se a task ja estiver em `in_progress`, avisar mas continuar
- Prioridade de fonte: beads > external mapping
- Se argumento vazio, usar `bv --robot-next` para sugerir a task com maior score
