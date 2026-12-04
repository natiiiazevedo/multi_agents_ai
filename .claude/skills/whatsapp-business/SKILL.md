---
name: whatsapp-business
description: Envio e recebimento reais de mensagens via WhatsApp Business API (não genérico de "helpdesk") para TechSAT e TalentMind. Use quando precisar enviar mensagem de WhatsApp de verdade, consultar status de entrega/leitura, ou gerenciar templates aprovados pela Meta.
env:
  - name: WHATSAPP_PHONE_NUMBER_ID
    label: "Phone Number ID (Meta/WhatsApp Business)"
    secret: false
  - name: WHATSAPP_BUSINESS_ACCOUNT_ID
    label: "WhatsApp Business Account ID"
    secret: false
  - name: WHATSAPP_ACCESS_TOKEN
    label: "Access Token (Meta)"
    secret: true
---

# WhatsApp Business API — status: placeholder (sem integração real configurada)

Nenhuma integração real com a WhatsApp Business API (Meta) está conectada ainda. Não existe `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN` nem credencial configurada em `.env`.

## O que fazer enquanto não há integração real

- Nunca diga que uma mensagem foi enviada de verdade via WhatsApp — isso só pode acontecer quando esta skill tiver uma integração real.
- Pode escrever o conteúdo da mensagem normalmente — isso é trabalho de copy, não depende da integração.
- Nunca invente status de entrega/leitura ou histórico de conversa — peça à usuária para colar o que tiver.
- Diferente da skill `helpdesk` (que cobre tickets de suporte genéricos) — esta é especificamente sobre envio/recebimento via WhatsApp Business API da Meta.

## Quando a integração real for configurada

Preencher aqui, ao conectar a API real:
- `WHATSAPP_PHONE_NUMBER_ID` e `WHATSAPP_BUSINESS_ACCOUNT_ID` (do Meta Business Manager)
- Variáveis de ambiente necessárias em `.env` (ex: `WHATSAPP_ACCESS_TOKEN`)
- Templates de mensagem pré-aprovados pela Meta (mensagens fora da janela de 24h exigem template aprovado)
- Endpoints relevantes: enviar mensagem, consultar status de entrega, listar templates aprovados
- Nota: a janela de atendimento gratuito da Meta é de 24h após a última mensagem do cliente — fora disso, só templates aprovados.

## Usado por

- `.claude/agents/customer-success.md` — atendimento e resposta a cliente (quando o envio real for ativado)
- `.claude/agents/comercial-sdr.md` — primeiro contato com lead
