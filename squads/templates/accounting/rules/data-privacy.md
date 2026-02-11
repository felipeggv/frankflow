# Data Privacy - LGPD para Dados Financeiros

## Objetivo
Garantir conformidade com a Lei Geral de Protecao de Dados (LGPD - Lei 13.709/2018) no tratamento de dados financeiros e pessoais.

---

## Dados Sensiveis em Contabilidade

### Dados Pessoais (LGPD Art. 5)
| Dado | Classificacao | Cuidado |
|------|--------------|---------|
| CPF | Pessoal | Mascarar em relatorios (XXX.XXX.XXX-XX → ***.***.***-XX) |
| Nome completo | Pessoal | Necessario para lancamentos |
| Salario | Pessoal sensivel | Restrito a DP e diretoria |
| Dados bancarios | Pessoal | Nao exibir em relatorios |
| Endereco | Pessoal | Necessario apenas para obrigacoes |
| Dados de saude (atestados) | Sensivel | Acesso restrito ao DP |

### Dados Empresariais
| Dado | Classificacao | Cuidado |
|------|--------------|---------|
| CNPJ | Publico | Pode ser exibido |
| Faturamento | Confidencial | Restrito a contabilidade e diretoria |
| Folha total | Confidencial | Restrito a DP e diretoria |
| Impostos | Confidencial | Restrito a fiscal e diretoria |
| Dividas | Confidencial | Restrito a financeiro e diretoria |

---

## Regras de Tratamento

### BLOQUEANTE: Nunca Fazer
- Compartilhar dados de folha por email sem criptografia
- Salvar senhas de sistemas em planilhas
- Enviar CPF/dados bancarios por chat/WhatsApp
- Armazenar dados pessoais em servicos nao aprovados
- Compartilhar relatorios financeiros sem autorizacao
- Manter backups em dispositivos pessoais

### OBRIGATORIO: Sempre Fazer
- Mascarar CPF em relatorios que nao necessitam do numero completo
- Usar canais seguros para transmissao de dados sensiveis
- Registrar quem acessou dados pessoais (log de acesso)
- Criptografar arquivos com dados sensiveis
- Obter consentimento para uso de dados pessoais alem do necessario
- Deletar dados pessoais quando nao mais necessarios (respeitando prazos legais)

---

## Bases Legais para Tratamento

Em contabilidade, as principais bases legais LGPD sao:

1. **Obrigacao legal** (Art. 7, II):
   - Folha de pagamento (CLT)
   - Obrigacoes fiscais (CTN)
   - eSocial, SPED, DCTF
   - Retencoes na fonte

2. **Execucao de contrato** (Art. 7, V):
   - Dados de socios/administradores
   - Dados de clientes/fornecedores para lancamentos

3. **Legitimo interesse** (Art. 7, IX):
   - Relatorios gerenciais (anonimizados quando possivel)
   - Analise de indicadores

---

## Retencao e Descarte

### Prazos de Retencao
- Dados fiscais: 5 anos (CTN Art. 173)
- Dados trabalhistas: 5 anos (prescricao CLT)
- FGTS: 30 anos
- Dados contabeis: permanente (livros obrigatorios)

### Apos o Prazo
- Anonimizar dados pessoais
- Destruir copias fisicas com fragmentadora
- Deletar arquivos digitais de forma segura
- Registrar descarte em log

---

## Incidentes de Seguranca

### Se houver vazamento de dados:

1. **Identificar** escopo do vazamento (quais dados, quantas pessoas)
2. **Conter** o vazamento (revogar acessos, corrigir vulnerabilidade)
3. **Comunicar** DPO/responsavel LGPD em ate 24h
4. **Notificar** ANPD se houver risco relevante (Art. 48)
5. **Notificar** titulares afetados
6. **Documentar** incidente e acoes tomadas

---

## Checklist de Conformidade

- [ ] Dados pessoais inventariados (quais dados, onde, por que)
- [ ] Base legal definida para cada tratamento
- [ ] Acessos restritos por funcao (principio do minimo privilegio)
- [ ] Dados mascarados em relatorios quando possivel
- [ ] Canais seguros para transmissao
- [ ] Prazos de retencao definidos e aplicados
- [ ] Procedimento de incidente documentado
- [ ] DPO/responsavel designado

---

**Referencia**: LGPD (Lei 13.709/2018), CTN (Lei 5.172/1966)
**Ultima atualizacao**: 2026-02-11
