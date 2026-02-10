# 🚀 Início Rápido - Frankflow AI Squad

**Manual de campo rápido** para começar a trabalhar com Claude Code + Frankflow.

---

## 📍 Primeira Vez Aqui?

### Passo 1: Abra o terminal e diga...

```
Olá! Estou começando no projeto. Me mostre o status atual.
```

Claude vai automaticamente:
- ✅ Ler o contexto do projeto (CLAUDE.md)
- ✅ Verificar beads issues
- ✅ Mostrar dashboard com próximos passos
- ✅ Oferecer menu de opções

---

## 🎯 Comandos Essenciais (Copy-Paste)

### Ver o que fazer

```bash
/project:status          # Dashboard completo do projeto
bd ready                 # Tasks prontas para trabalhar
bd list                  # Todas as issues
```

### Começar uma task

```bash
/project:iniciar TASK_ID      # Ex: /project:iniciar todolist-abc123
```

Claude vai:
1. Criar branch automaticamente
2. Marcar task como "in progress"
3. **Mostrar menu guiado** com opções de desenvolvimento

### Durante o desenvolvimento

```bash
/project:testar         # Roda lint + tests + build
/project:status         # Ver progresso atual
```

### Finalizar task

```bash
/project:enviar         # Cria PR automaticamente
```

---

## 🧭 Sistema de Navegação Guiada

**IMPORTANTE**: Claude vai SEMPRE mostrar menus com opções em cada etapa!

Exemplo:
```
╭─────────────────────────────────────────────╮
│ 📋 Próximos Passos                          │
╰─────────────────────────────────────────────╯

┌─────────────────────────────────────────────┐
│ 1️⃣  RÁPIDO: Implementação Direta            │
│    ⏱️  ~8-10 min                             │
│    💬 Diga: "implementa direto"             │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ 2️⃣  GUIADO: Workflow Completo (⭐ Recomendo)│
│    ⏱️  ~12-15 min                            │
│    💬 Diga: "workflow guiado"               │
└─────────────────────────────────────────────┘

💬 Responda: 1, 2 ou descreva o que quer
```

**Você NÃO precisa saber todos os comandos!**
Claude vai sugerir o que fazer em cada momento.

---

## 📚 Workflows Disponíveis

Você tem acesso a agentes especializados:

| Quando usar | Comando/Frase |
|-------------|---------------|
| **Planejar feature** | "me ajuda a planejar isso" |
| **Implementar rápido** | "implementa direto" |
| **Com qualidade máxima** | "workflow completo" ou "workflow guiado" |
| **Review de código** | Claude chama automaticamente após implementar |
| **Criar testes** | "cria testes para isso" |
| **Debug de erro** | "me ajuda a debugar" |

---

## 🎓 Exemplos Práticos

### Exemplo 1: Começar nova feature

```
Você: /project:status
Claude: [mostra dashboard + tasks disponíveis]

Você: /project:iniciar todolist-abc123
Claude: [cria branch + mostra menu guiado]

Você: workflow guiado
Claude: [executa brainstorm→plan→work→review]

Você: /project:enviar
Claude: [cria PR]
```

### Exemplo 2: Corrigir bug

```
Você: Tem um bug no arquivo X, linha Y
Claude: [analisa + mostra menu com opções]

Você: me ajuda a debugar
Claude: [usa debugging-toolkit + sugere fix]

Você: implementa o fix
Claude: [implementa + auto-review]

Você: /project:enviar
Claude: [cria PR]
```

### Exemplo 3: Entender código existente

```
Você: Explica como funciona o módulo de autenticação
Claude: [usa Repomix para mapear + explica]

Você: Quero adicionar OAuth
Claude: [mostra menu: planejar vs implementar direto]

Você: vamos planejar primeiro
Claude: [workflow de brainstorm + planning]
```

---

## 🆘 Precisa de Ajuda?

### Durante conversa
```
"não entendi, explica melhor"
"quais são minhas opções?"
"me mostra o menu de novo"
```

### Documentação
- **CLAUDE.md** - Regras e comandos completos
- **.claude/rules/** - Regras específicas (git, PR, commit)
- **.claude/commands/** - Definições dos comandos /project:*

### Comandos úteis
```bash
/help                   # Ajuda do Claude Code
bd --help               # Ajuda do beads
```

---

## 💡 Dicas Pro

1. **Deixe Claude guiar**: Ele vai mostrar opções em cada etapa
2. **Use linguagem natural**: "implementa isso", "me ajuda com aquilo"
3. **Confie nos menus**: Sempre têm as opções mais relevantes
4. **Pergunte quando tiver dúvida**: Claude explica
5. **Workflow guiado na primeira vez**: Estabelece padrões do projeto

---

## ⚡ Atalhos Rápidos

| O que fazer | Como fazer |
|-------------|------------|
| **Criar projeto novo** | `/project:greenfield` |
| **Organizar projeto existente** | `/project:brownfield` |
| **Ver dependências** | `/project:graph` |
| **Priorizar tasks** | `/project:triage` |
| **Dashboard completo** | `/project:status` |
| **Começar task** | `/project:iniciar TASK_ID` |
| **Criar PR** | `/project:enviar` |

---

## 🎯 Resumo: Seu Primeiro Comando

**Cole isso no chat:**

```
Olá! Quero começar a trabalhar no projeto.
Me mostra o status atual e o que posso fazer.
```

Claude vai:
1. Ler todo o contexto
2. Verificar tasks disponíveis
3. Mostrar dashboard
4. Oferecer próximos passos com menu guiado

**É só começar a conversar naturalmente!** 💬

---

## 🔧 Troubleshooting

### Erro: "no beads database found" ao commitar

**Sintoma**: Git commit falha pedindo beads database.

**Causa**: Git hooks do beads tentam rodar, mas projeto não tem `.beads/` inicializado.

**Solução**: Os hooks foram atualizados para pular automaticamente se `.beads/` não existir. Se ainda ocorrer:

```bash
# Opção 1: Commit sem hooks (temporário)
git commit --no-verify -m "mensagem"

# Opção 2: Verificar se hooks estão atualizados
cat .git/hooks/pre-commit | grep "Check if beads is initialized"
# Se não aparecer a verificação, os hooks precisam ser atualizados
```

**Nota**: No **frankflow-ai-squad** (template), beads não é necessário. Projetos criados com `/project:greenfield` já terão beads inicializado automaticamente.

---

## 📖 Mais Recursos

- **CLAUDE.md** - Documentação completa do framework
- **.claude/rules/** - Regras de desenvolvimento
- **GitHub Issues** - https://github.com/moiraphill/frankflow-ai-squad/issues

---

**Última atualização**: 2026-02-10
**Versão do Frankflow**: 4.0
**Claude Model**: Sonnet 4.5
