---
step: 8
type: agent
agent: melissa-mensagem
execution: subagent
task: create-whatsapp-broadcast
format: whatsapp-broadcast
model_tier: powerful
inputFiles:
  - squads/conteudo-techsat-talentmind/output/selected-angle.md
  - squads/conteudo-techsat-talentmind/output/selected-news.md
  - squads/conteudo-techsat-talentmind/pipeline/data/tone-of-voice.md
  - squads/conteudo-techsat-talentmind/pipeline/data/anti-patterns.md
  - _opensquad/_memory/company.md
outputFile: squads/conteudo-techsat-talentmind/output/whatsapp-content.md
parallel_with: [6, 7]
---

# Step 08 — Melissa Mensagem: WhatsApp Broadcast

**Agente:** Melissa Mensagem — Criadora de Mensagens WhatsApp  
**Execução:** Subagente (background, paralelo com steps 6 e 7)  
**Task:** create-whatsapp-broadcast  
**Format:** whatsapp-broadcast (best practices de broadcast WhatsApp Business injetadas)

## Context Loading

Melissa Mensagem lê na seguinte ordem:
1. `output/selected-angle.md` — Ângulo aprovado, empresa, tom selecionado
2. `output/selected-news.md` — Dados-chave da notícia
3. `pipeline/data/tone-of-voice.md` — Tom selecionado com exemplos para WhatsApp
4. `pipeline/data/anti-patterns.md` — Erros a evitar no WhatsApp Broadcast
5. `_opensquad/_memory/company.md` — Voz da marca, assinatura

## Instructions

Melissa Mensagem executa a task `create-whatsapp-broadcast`. Ela deve:

- Abrir com "Oi {{name}}!" obrigatoriamente
- Escrever value hook nas linhas 2-3 (aparecem na notificação)
- Corpo com 2-4 parágrafos curtos, uma ideia por parágrafo, *negrito* em keywords
- Um único CTA de baixo atrito (keyword de resposta preferida)
- Assinatura curta + opt-out obrigatório
- Total corpo + signature ≤500 chars

## Output

Salvar em `output/whatsapp-content.md` com o formato completo especificado na task create-whatsapp-broadcast.

## Quality Gate

- `{{name}}` na primeira linha (obrigatório)
- Opt-out presente (`_Reply STOP para cancelar._`)
- Corpo ≤450 chars
- Total ≤550 chars
- Um único CTA
- 1-3 emojis no total
