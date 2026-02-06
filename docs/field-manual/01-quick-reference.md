# Quick Reference

## Ativar agente

```
@nome-do-agente
```

Exemplos: `@dev`, `@qa`, `@pm`, `@architect`, `@aios-master`

## Dentro de qualquer agente

| Comando | O que faz |
|---------|-----------|
| `*help` | Lista todos os comandos do agente ativo |
| `*guide` | Guia completo de uso |
| `*explain` | Explica o que o agente acabou de fazer |
| `*exit` | Sai do modo agente |

---

## Workflows (via @aios-master)

```
@aios-master
# Greenfield (projeto novo)
*workflow greenfield-fullstack          # Full-stack do zero
*workflow greenfield-service            # So backend/API do zero
*workflow greenfield-ui                 # So frontend do zero

# Brownfield (projeto existente)
*workflow brownfield-discovery          # Auditoria completa de divida tecnica
*workflow brownfield-fullstack          # Feature grande em app full-stack
*workflow brownfield-service            # Feature grande so backend
*workflow brownfield-ui                 # Feature grande so frontend

# Ciclo de dev
*workflow story-development-cycle       # Ciclo SM -> PO -> Dev -> QA
```

Modos de execucao:
```
*workflow greenfield-fullstack --mode=guided   # Te guia passo a passo
*workflow greenfield-fullstack --mode=engine   # Executa automaticamente
```

---

## Greenfield: 9 comandos em ordem

```
1.  @devops              *environment-bootstrap
2.  @analyst             *create-project-brief
3.  @pm                  *create-prd
4.  @ux-design-expert    *create-frontend-spec
5.  @architect           *create-full-stack-architecture
6.  @po                  *validate-artifacts
7.  @po                  *shard-doc docs/prd.md
8.  @sm                  *draft
9.  @dev                 *develop story-X.X
```

Passos 8-9 repetem para cada story.

---

## Brownfield: decisao rapida

```
Auditoria completa:       @aios-master → *workflow brownfield-discovery
Feature grande full-stack: @aios-master → *workflow brownfield-fullstack
Feature grande backend:    @aios-master → *workflow brownfield-service
Feature grande frontend:   @aios-master → *workflow brownfield-ui
Feature media (1-3 stories): @pm → *brownfield-create-epic
Feature pequena (< 4h):     @pm → *brownfield-create-story
```

---

## Ciclo de desenvolvimento (repete por story)

```
@sm    *draft                  # Cria story
@po    *validate               # Valida (10 checks)
@dev   *develop story-X.X      # Implementa
@qa    *review-story            # Review + quality gate
@devops *push                   # Git push + PR
```

---

## Comandos do @dev

| Comando | O que faz |
|---------|-----------|
| `*develop story-X.X` | Implementar story |
| `*develop-yolo` | Modo autonomo |
| `*develop-interactive` | Modo interativo (padrao) |
| `*develop-preflight` | Planeja antes de implementar |
| `*run-tests` | Rodar testes e lint |
| `*apply-qa-fixes` | Aplicar fixes do QA |
| `*build-autonomous story-X.X` | Build loop autonomo |
| `*build-resume story-X.X` | Retomar build de checkpoint |
| `*capture-insights` | Salvar aprendizados da sessao |
| `*create-service` | Scaffoldar novo servico |

---

## Comandos do @pm

| Comando | O que faz |
|---------|-----------|
| `*create-prd` | Criar PRD (greenfield ou brownfield) |
| `*create-epic` | Criar epic |
| `*create-story` | Criar story |
| `*brownfield-create-epic` | Epic rapido para 1-3 stories em projeto existente |
| `*brownfield-create-story` | Story unica rapida em projeto existente (< 4h) |
| `*update-prd` | Atualizar PRD existente |

---

## Comandos do @architect

| Comando | O que faz |
|---------|-----------|
| `*create-full-stack-architecture` | Arquitetura completa |
| `*document-project` | Documentar projeto existente (brownfield) |
| `*generate-ai-prompt` | Gerar prompt para v0/Lovable |

---

## Comandos do @po

| Comando | O que faz |
|---------|-----------|
| `*validate-artifacts` | Validar todos os docs |
| `*shard-doc docs/prd.md` | Quebrar PRD em epics |
| `*validate` | Validar story (10 checks) |

---

## Comandos do @squad-creator

| Comando | O que faz |
|---------|-----------|
| `*design-squad` | Analisar docs e recomendar squad |
| `*create-squad` | Criar squad (interativo) |
| `*extend-squad nome --add tipo` | Adicionar componente |
| `*validate-squad nome` | Validar squad |
| `*analyze-squad nome` | Analisar cobertura |

---

## Encerrando sessao (sem perder trabalho)

```
1. Peca ao agente: "commita tudo como WIP"      # ou: git add -A && git commit -m "wip: story-X.X em andamento"
2. (Opcional) *capture-insights                   # salva gotchas e patterns da sessao
3. Feche o chat
```

Na proxima sessao, ative qualquer agente - ele detecta onde voce parou e sugere o proximo comando.
Se usou `*build-autonomous`: retome com `*build-resume story-X.X`.

---

## Modos de velocidade (qualquer passo)

| Modo | Interacao | Quando |
|------|-----------|--------|
| `interactive` | 5-10 prompts (padrao) | Projetos reais |
| `yolo` | 0-1 prompts | Prototipacao rapida |
| `preflight` | 10-15 prompts | Projetos criticos |
