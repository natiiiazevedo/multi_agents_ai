---
name: helpdesk
description: Acesso a tickets de suporte e histórico de atendimento de clientes da TechSAT e TalentMind. Use quando precisar consultar tickets abertos, histórico de reclamações ou saúde de atendimento de um cliente.
env:
  - name: HELPDESK_SYSTEM
    label: "Sistema (ex: Zendesk, Freshdesk, Movidesk)"
    secret: false
  - name: HELPDESK_API_URL
    label: "URL da API"
    secret: false
  - name: HELPDESK_API_KEY
    label: "API Key"
    secret: true
---

# Helpdesk — status: placeholder (sem integração real configurada)

Nenhum sistema de helpdesk/ticket real está conectado ainda. Não existe `HELPDESK_API_URL` nem credencial configurada em `.env`.

## O que fazer enquanto não há integração real

- Nunca invente número de tickets, tempo de resposta ou conteúdo de reclamação.
- Peça à usuária para colar o histórico relevante (prints, exportação, resumo) na conversa.
- Deixe claro que a análise de risco/saúde de conta é baseada só no que foi fornecido manualmente, não num levantamento automático de todos os tickets.

## Quando a integração real for configurada

Preencher aqui, ao conectar um sistema real:
- Nome do sistema (ex: Zendesk, Freshdesk, Movidesk)
- `HELPDESK_API_URL` e método de autenticação
- Variáveis de ambiente necessárias em `.env` (ex: `HELPDESK_API_KEY`)
- Endpoints relevantes: listar tickets por cliente, status, tempo de primeira resposta, tempo de resolução

## Usado por

- `.claude/agents/customer-success.md` — risco de churn, onboarding, resposta a reclamação
