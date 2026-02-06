# Squads Customizados

Squads sao pacotes de agentes, tarefas e workflows especializados para um dominio. Use quando os 13 agentes padrao nao cobrem seu caso (ex: regras fiscais, ML pipelines, IoT).

**Para desenvolvimento de software padrao, os agentes built-in sao suficientes.**

## Quando criar um squad

| Situacao | Squad necessario? |
|----------|-------------------|
| App web full-stack padrao | Nao, use agentes padrao |
| Sistema com regras de negocio complexas (fiscal, compliance) | Sim |
| Pipeline de ML/dados com etapas especificas | Sim |
| E-commerce com workflow de fulfillment | Opcional |
| Prototipo rapido | Nao |

---

## Estrutura de um squad

```
./squads/meu-squad/
├── squad.yaml              # Manifesto (obrigatorio)
├── README.md
├── config/                 # Padroes herdados ou proprios
├── agents/                 # Agentes customizados
├── tasks/                  # Tarefas (PRIORIDADE #1)
├── workflows/              # Orquestracoes multi-step
├── checklists/             # Validacoes
├── templates/              # Templates de docs
├── tools/                  # Ferramentas JS
├── scripts/                # Scripts utilitarios
└── data/                   # Dados estaticos
```

Filosofia: **task-first**. Tarefas sao mais importantes que agentes.

---

## Passo a passo

### 1. Ativar squad creator

```
@squad-creator
```

### 2. (Opcional) Design a partir de documentacao

```
*design-squad --docs ./docs/prd/meu-sistema.md
```

Craft analisa o documento, recomenda agentes e tarefas, gera blueprint.

### 3. Criar squad

**Interativo:**
```
*create-squad
```

**Direto:**
```
*create-squad meu-squad --description "Descricao" --template basic --yes
```

Templates: `basic` (1 agente + 1 task), `etl` (2 agentes + 3 tasks), `agent-only` (2 agentes).

### 4. Adicionar componentes

```
*extend-squad meu-squad --add agent --name catalog-manager
*extend-squad meu-squad --add task --name add-product --agent catalog-manager
*extend-squad meu-squad --add workflow --name checkout-flow
*extend-squad meu-squad --add checklist --name product-quality
```

Cada `*extend-squad` cria o arquivo a partir de template e atualiza `squad.yaml` automaticamente.

### 5. Validar

```
*validate-squad meu-squad
```

Verifica: manifesto, estrutura, tasks, agentes, nomes kebab-case.

### 6. Analisar cobertura

```
*analyze-squad meu-squad
```

Mostra inventario, % de cobertura e sugestoes de melhoria.

---

## Distribuicao

| Nivel | Comando | Onde fica |
|-------|---------|-----------|
| Local | Nada (padrao) | `./squads/` |
| Comunidade | `*publish-squad ./squads/meu-squad` | GitHub SynkraAI/aios-squads (PR) |
| Marketplace | `*sync-squad-synkra ./squads/meu-squad --public` | Synkra API |

Para baixar squads publicos:
```
*download-squad --list                 # Ver disponiveis
*download-squad nome-do-squad          # Baixar
```

---

## Exemplo: squad de e-commerce

```
@squad-creator
*create-squad ecommerce-squad --template basic --yes

*extend-squad ecommerce-squad --add agent --name catalog-manager
*extend-squad ecommerce-squad --add agent --name order-manager
*extend-squad ecommerce-squad --add task --name add-product --agent catalog-manager
*extend-squad ecommerce-squad --add task --name process-order --agent order-manager
*extend-squad ecommerce-squad --add workflow --name checkout-flow
*extend-squad ecommerce-squad --add checklist --name product-quality

*validate-squad ecommerce-squad
```

---

## Todos os comandos

| Comando | O que faz |
|---------|-----------|
| `*design-squad` | Analisa docs e recomenda |
| `*create-squad` | Cria estrutura |
| `*extend-squad` | Adiciona componente |
| `*validate-squad` | Valida contra schema |
| `*analyze-squad` | Analisa cobertura |
| `*list-squads` | Lista squads locais |
| `*migrate-squad` | Migra formato antigo |
| `*download-squad` | Baixa publico |
| `*publish-squad` | Publica no GitHub |
| `*sync-squad-synkra` | Publica no marketplace |
