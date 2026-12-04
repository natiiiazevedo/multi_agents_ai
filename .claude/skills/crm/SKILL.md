---
name: crm
description: Acesso a leads, oportunidades e funil de vendas no CRM do grupo TechSAT + TalentMind. Use quando precisar consultar ou atualizar dados de lead, oportunidade ou etapa de funil.
env:
  - name: CRM_SYSTEM
    label: "Sistema (ex: Pipedrive, HubSpot, RD Station CRM)"
    secret: false
  - name: CRM_API_URL
    label: "URL da API"
    secret: false
  - name: CRM_API_KEY
    label: "API Key"
    secret: true
---

# CRM — status: placeholder (sem integração real configurada)

Nenhum CRM real está conectado ainda. Não existe `CRM_API_URL`, `CRM_API_KEY` nem qualquer outra credencial configurada em `.env`.

## O que fazer enquanto não há integração real

- Nunca invente dados de lead, oportunidade ou valor de negócio.
- Se a tarefa exigir dados do CRM (ex: "quantos leads entraram essa semana"), peça à usuária para colar os dados diretamente na conversa (export CSV, print, texto) em vez de tentar consultar um sistema que não existe.
- Deixe claro na resposta que o dado veio do que a usuária forneceu, não de uma consulta automática.

## Quando a integração real for configurada

Preencher aqui, ao conectar um CRM de verdade:
- Nome do CRM (ex: Pipedrive, HubSpot, RD Station CRM)
- `CRM_API_URL` e método de autenticação
- Variáveis de ambiente necessárias em `.env` (ex: `CRM_API_KEY`)
- Endpoints relevantes: listar leads, listar oportunidades por etapa, criar/atualizar lead
- Mapeamento de etapas do funil do CRM real para o framework de qualificação usado por `comercial-sdr` (Quente/Morno/Frio) e `analista-comercial` (etapas de conversão)

## Usado por

- `.claude/agents/comercial-sdr.md` — qualificação e priorização de leads
- `.claude/agents/analista-comercial.md` — funil, conversão e forecast
