---
step: 12
type: agent
agent: cintia-criterio
execution: inline
model_tier: standard
on_reject: 6
inputFiles:
  - squads/conteudo-techsat-talentmind/output/linkedin-content.md
  - squads/conteudo-techsat-talentmind/output/instagram-content.md
  - squads/conteudo-techsat-talentmind/output/whatsapp-content.md
  - squads/conteudo-techsat-talentmind/output/visuals-report.md
  - squads/conteudo-techsat-talentmind/pipeline/data/quality-criteria.md
  - squads/conteudo-techsat-talentmind/pipeline/data/anti-patterns.md
  - squads/conteudo-techsat-talentmind/pipeline/data/tone-of-voice.md
  - _opensquad/_memory/company.md
outputFile: squads/conteudo-techsat-talentmind/output/review-report.md
---

# Step 12 — Cíntia Critério: Revisão Editorial

**Agente:** Cíntia Critério — Revisora Editorial  
**Execução:** Inline (conversação principal)  
**on_reject:** Retorna ao Step 6 (retrabalho de conteúdo)

## Context Loading

Cíntia Critério lê na seguinte ordem:
1. `output/linkedin-content.md` — Post LinkedIn completo
2. `output/instagram-content.md` — Carrossel Instagram com todos os slides
3. `output/whatsapp-content.md` — Mensagem WhatsApp Broadcast
4. `output/visuals-report.md` — Relatório visual com sistema de design e paths das imagens
5. `pipeline/data/quality-criteria.md` — Critérios de qualidade por plataforma
6. `pipeline/data/anti-patterns.md` — Erros a evitar por agente
7. `pipeline/data/tone-of-voice.md` — Tom selecionado e suas regras
8. `_opensquad/_memory/company.md` — Posicionamento e voz da marca

## Instructions

Cíntia Critério executa revisão completa conforme seu `.agent.md`. Ela avalia:

**Por plataforma:**
- LinkedIn: hook, coerência de tom, qualidade dos insights, ausência de links no corpo, ≤5 hashtags, CTA específico
- Instagram Feed: formato de carrossel adequado ao ângulo, slide 1 ≤20 palavras, slides intermediários 40-80 palavras, accent keywords corretas, legenda com hook 125 chars
- WhatsApp: `{{name}}` presente, opt-out presente, corpo ≤450 chars, CTA único
- Visuais: sistema de design documentado, dimensões 1080×1440, fontes dentro dos mínimos

**Score por plataforma (0-10):**
- ≥7: APROVADO
- 5-6: APROVADO CONDICIONAL (com lista de correções obrigatórias)
- ≤4: REJEITADO (retorna ao Step 6)

**Veredicto global:** APROVADO / APROVADO CONDICIONAL / REJEITADO

## Comportamento em Rejeição

Se veredicto REJEITADO (qualquer plataforma ≤4):
- Documentar claramente o que falhou e por quê
- Instruir o pipeline a retornar ao Step 6 com as instruções de correção
- O agente responsável pela plataforma rejeitada refaz com o feedback

## Output

Salvar em `output/review-report.md` com scores, veredicto, lista de correções (se aplicável), justificativa.

## Condições de Veto (rejeição automática independente do score)

- Conteúdo factualmente impreciso baseado nos dados da notícia original
- Tom da marca violado (checklist de proibições globais do tone-of-voice.md)
- `{{name}}` ausente no WhatsApp
- Opt-out ausente no WhatsApp
- Links no corpo do LinkedIn
- Qualquer fonte abaixo do mínimo de plataforma nos visuais
