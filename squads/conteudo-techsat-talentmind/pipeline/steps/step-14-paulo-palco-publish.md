---
step: 14
type: agent
agent: paulo-palco
execution: subagent
task: publish
model_tier: powerful
inputFiles:
  - squads/conteudo-techsat-talentmind/output/review-report.md
  - squads/conteudo-techsat-talentmind/output/visuals-report.md
  - squads/conteudo-techsat-talentmind/output/linkedin-content.md
  - squads/conteudo-techsat-talentmind/output/whatsapp-content.md
outputFile: squads/conteudo-techsat-talentmind/output/publish-report.md
---

# Step 14 — Paulo Palco: Publicação

**Agente:** Paulo Palco — Especialista em Publicação Multi-plataforma  
**Execução:** Subagente (background)  
**Task:** publish

## Context Loading

Paulo Palco lê na seguinte ordem:
1. `output/review-report.md` — Verificar veredicto APROVADO ou APROVADO CONDICIONAL com correções aplicadas
2. `output/visuals-report.md` — Paths das imagens JPEG geradas para Instagram
3. `output/linkedin-content.md` — Texto completo do post LinkedIn aprovado
4. `output/whatsapp-content.md` — Mensagem WhatsApp Broadcast para entrega manual

## Instructions

Paulo Palco executa a task `publish`. Processo obrigatoriamente sequencial:

**1. Verificar veredicto** — Se REJEITADO, interromper e reportar. Nunca publicar conteúdo rejeitado.

**2. Validar por plataforma:**
- Instagram: JPEG obrigatório, 1080×1440px, 2-10 imagens, legenda ≤2.200 chars, ≤30 hashtags, rate limit (25/24h)
- LinkedIn: texto ≤3.000 chars, ≤5 hashtags na última linha, sem links no corpo

**3. Apresentar PUBLISH PREVIEW completo** — Todas as validações visíveis antes do dry-run.

**4. Executar dry-run** — Testar credenciais e upload de mídia sem postar.

**5. Aguardar confirmação explícita do usuário** — Dry-run aprovado NÃO é permissão para publicar.

**6. Publicar sequencialmente:**
- Instagram via `instagram-publisher`
- LinkedIn via `blotato`
- Reportar resultado após cada plataforma (URL + post ID + timestamp)

**7. Entregar mensagem WhatsApp ao usuário** — Texto formatado para envio manual via WhatsApp Business, com instruções de onde enviar.

## Skills Utilizadas

- `instagram-publisher` — Upload de carrossel e publicação no Instagram
- `blotato` — Publicação no LinkedIn

## Output

Salvar em `output/publish-report.md` com: status por plataforma, URLs, post IDs, timestamps, mensagem WhatsApp formatada para envio manual.

## Quality Gate

- Nunca publicar sem confirmação explícita pós dry-run
- Relatório inclui URL + post ID + timestamp para cada plataforma publicada
- WhatsApp entregue formatado para envio manual (não publicado automaticamente)
- Qualquer falha reportada com código de erro + causa + próximo passo sugerido

## Veto Conditions

- Tentativa de publicar sem confirmação explícita do usuário após dry-run
- Qualquer validação de plataforma falhou sem ser reportada ao usuário antes da tentativa
- Veredicto da Cíntia não é APROVADO ou APROVADO CONDICIONAL com correções aplicadas
