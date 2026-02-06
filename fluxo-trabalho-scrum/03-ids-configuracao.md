# IDs e Configuracao - Referencia Tecnica

## ClickUp IDs

| Recurso | ID | Nome |
|---------|-----|------|
| Workspace | `8403150` | Vitascience |
| Space | `55147424` | VITASCIENCE |
| Folder | `901312686022` | [Area] IA |
| List | `901325201581` | Backlog Dev |

> **Projetos** sao lists criadas dinamicamente dentro do folder [Area] IA.
> Cada novo projeto = nova List com nome `[Projeto] Nome`.

---

## Como criar um novo Projeto (via ClickUp UI)

1. Folder [Area] IA → **+ New List**
2. Nome: `[Projeto] Nome do Projeto`
3. A list herda status e campos do folder automaticamente
4. Criar tasks dentro, preencher Sprint e Fibonacci
5. Adicionar Board View para kanban

## Como criar um novo Projeto (via API)

```bash
curl -X POST \
  -H "Authorization: $CLICKUP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"[Projeto] Nome do Projeto"}' \
  "https://api.clickup.com/api/v2/folder/901312686022/list"
```

---

## Custom Fields

| Campo | Tipo | ID | Valores |
|-------|------|----|---------|
| Fibonacci | Dropdown | `f3e09707-a768-4da5-ae5c-386fdc4e4a12` | 1, 2, 3, 5, 8, 13 |
| Sprint | Dropdown | `86968805-f11c-4b39-af40-5881050fc994` | Sprint 1-5 |
| GitHub Branch | Text | `9795bc9d-a01d-4db0-9aff-01309e3f9953` | feature/TASKID-nome |
| GitHub PR | URL | `b5f7989f-132d-432a-87c7-4a2b1c4a19d3` | Link do PR |

> Esses campos foram criados na list Backlog Dev. Para que apareçam em novas lists do projeto, adicione-os manualmente via ClickUp UI (List Settings → Custom Fields → Add existing field) ou crie via API.

---

## Tags Disponiveis

| Tag | Cor | Uso |
|-----|-----|-----|
| `feature` | #4466ff (azul) | Nova funcionalidade |
| `bug` | #d33d44 (vermelho) | Bug fix |
| `chore` | #87909e (cinza) | Manutencao |
| `hotfix` | #e65e00 (laranja) | Fix urgente |
| `backend` | #795548 (marrom) | Backend |
| `frontend` | #46b0e6 (azul claro) | Frontend |
| `devops` | #333333 (preto) | Infra/DevOps |

---

## Status do Folder [Area] IA

Todas as lists que **nao** sobrescrevem status herdam estes:

| Status | Tipo | Cor | Significado |
|--------|------|-----|-------------|
| backlog | open | #8d8d8d | Aguardando priorizacao |
| ready | unstarted | #8d8d8d | Pronta para desenvolvimento |
| doing | custom | #0091ff | Em desenvolvimento |
| in review | custom | #ffc53d | PR aberto, aguardando review |
| blocked | custom | #ab4aba | Travada/dependencia |
| testing | custom | #f76808 | Em teste/QA |
| cancelled | done | #e5484d | Cancelada |
| done | closed | #008844 | Concluida |

---

## Arquivos de Configuracao no Repositorio

```
projeto/
├── .github/
│   ├── workflows/
│   │   └── ci.yml              # CI: lint + test + build nos PRs
│   └── PULL_REQUEST_TEMPLATE.md # Template padrao de PR
├── .coderabbit.yaml             # CodeRabbit config (review em PT-BR)
├── .gitignore                   # Ignora .env e outros
├── .env.example                 # Template de variaveis (sem segredos)
└── .env                         # Variaveis reais (NAO committar)
```

---

## Configuracao do CodeRabbit

O `.coderabbit.yaml` configura:
- Idioma: Portugues
- Perfil: "chill" (nao excessivamente critico)
- Auto-review em cada PR
- Sumario de alto nivel habilitado

Para ativar: acesse [coderabbit.ai](https://www.coderabbit.ai/), conecte com GitHub e habilite no repositorio.

---

## Configuracao de Branch Protection (GitHub)

Configurar em: GitHub → Settings → Branches → Add rule

**Para `develop`:**
- [x] Require pull request before merging (1 approval)
- [x] Require status checks to pass (CI)
- [x] Require conversation resolution
- [ ] Allow force pushes

**Para `main`:**
- [x] Require pull request before merging (1 approval)
- [x] Require status checks to pass (CI)
- [x] Require conversation resolution
- [ ] Allow force pushes

---

## Integracao ClickUp <-> GitHub

Para conectar:
1. ClickUp → Settings → Integrations → GitHub
2. Conectar conta GitHub
3. Selecionar repositorio
4. Habilitar: Link PRs, Sync comments, Webhook

O link automatico funciona quando voce usa `#TASKID` no titulo ou descricao do PR.

---

## Links Uteis

- **ClickUp Backlog Dev**: https://app.clickup.com/8403150/v/l/901325201581
- **Conventional Commits**: https://www.conventionalcommits.org/
- **CodeRabbit Docs**: https://docs.coderabbit.ai/
- **ClickUp University**: https://university.clickup.com/
