---
step: "10"
type: checkpoint
title: "Aprovação Final"
---

# Step 10 — Aprovação Final

Checkpoint de encerramento do pipeline. Apresenta o veredicto de Renata e o review completo para aprovação final do usuário. Se aprovado, o pipeline encerra e os outputs ficam disponíveis em `output/`. Se rejeitado, retorna ao Step 04 para os criadores relevantes refazerem.

## Checkpoint Questions

Carregar `output/review-report.md` para apresentar o veredicto e as Required Changes antes de perguntar.

Exibir resumo do review:
- Veredicto geral (APROVADA / COM AJUSTES / REJEITADA)
- Lista de Required Changes por canal (se houver)
- Scores por canal em tabela

Apresentar usando `AskUserQuestion`:

**Pergunta: O que deseja fazer com esta campanha?**
- Aprovar e finalizar — outputs salvos em `output/`
- Rejeitar e refazer os canais com Required Changes
- Refazer a campanha inteira (voltar ao Step 01)

## On Approval

Quando o usuário aprova:

1. Confirmar que todos os arquivos de output estão salvos em `squads/marketing-techsat/output/`
2. Exibir o índice de arquivos gerados com path de cada um
3. Apresentar resumo da campanha (ângulo, canais, Big Idea)
4. Sugerir próximos passos (publicação, agendamento)
5. Atualizar `squads/marketing-techsat/_memory/runs.md` com registro do run

## On Rejection

Quando o usuário rejeita:
- Se rejeitar canais específicos → pipeline retorna ao Step 04 com instrução de quais criadores refazem
- Se rejeitar tudo → pipeline retorna ao Step 01 com novo briefing

## Output Example (mensagem de encerramento ao aprovar)

```
✅ Campanha "O Custo Invisível" aprovada!

**Ângulo:** A — medo de perda (custo invisível de ineficiência)
**Big Idea:** "O gestor de frota do RS/SC está pagando por ineficiências que só existem porque ninguém está olhando."

**Arquivos gerados:**
- squads/marketing-techsat/output/briefing.md
- squads/marketing-techsat/output/campaign-strategy.md
- squads/marketing-techsat/output/angle-selection.md
- squads/marketing-techsat/output/email-content.md
- squads/marketing-techsat/output/whatsapp-content.md
- squads/marketing-techsat/output/linkedin-content.md
- squads/marketing-techsat/output/instagram-content.md
- squads/marketing-techsat/output/review-report.md

**Próximos passos:**
- Email: aplicar subject line recomendado e sequência de follow-up no seu CRM
- WhatsApp: fazer A/B test entre as 2 variações nas primeiras 200 envios
- LinkedIn: publicar Terça-Quarta entre 8h-12h; fixar comentário com link
- Instagram: publicar carrossel → aguardar 30-60min → publicar Stories
```
