---
step: "08"
type: checkpoint
title: "Aprovação de Conteúdo"
---

# Step 08 — Aprovação de Conteúdo

Checkpoint de revisão após a criação paralela dos 4 criadores. O usuário revisa o conteúdo gerado por Eduardo, Wanda, Lucas e Ingrid antes de enviar para a revisão formal de Renata. Se aprovado, o pipeline segue para Step 09. Se rejeitado, os criadores relevantes refazem seus outputs.

## Checkpoint Questions

Antes de apresentar, carregar e resumir brevemente os 4 outputs:
- `output/email-content.md` — Email: subject line recomendado + primeiras 3 linhas
- `output/whatsapp-content.md` — WhatsApp: mensagem principal (primeiras 5 linhas)
- `output/linkedin-content.md` — LinkedIn: hook recomendado
- `output/instagram-content.md` — Instagram: formato e headline da capa

Apresentar usando `AskUserQuestion`:

**Pergunta: O conteúdo está pronto para revisão formal?**
- Sim, enviar para Renata revisar tudo
- Quero revisar os outputs completos antes
- Refazer algum canal específico (indicar qual)

Se o usuário selecionar "Quero revisar", apresentar os outputs completos em formato legível e perguntar novamente.

Se o usuário selecionar "Refazer canal", perguntar qual canal (Email / WhatsApp / LinkedIn / Instagram) e registrar no output para que o pipeline retorne ao step correspondente.

## Output

Nenhum arquivo de output — este checkpoint apenas direciona o fluxo do pipeline.

- **Aprovado → Step 09** (Renata Revisão)
- **Refazer canal específico → Step correspondente** (04, 05, 06 ou 07)
