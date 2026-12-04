---
step: 13
type: checkpoint
title: "Final Approval"
inputFile: squads/conteudo-techsat-talentmind/output/review-report.md
---

# Step 13 — Aprovação Final

Cíntia Critério entregou o veredicto. Este é o último checkpoint antes da publicação. O usuário decide se publica agora ou pausa.

## Apresentação

Exibir o `output/review-report.md` completo:
- Veredicto global (APROVADO / APROVADO CONDICIONAL / REJEITADO)
- Score por plataforma
- Lista de correções obrigatórias (se APROVADO CONDICIONAL)

## Lógica por Veredicto

**APROVADO:** Apresentar checkpoint direto para publicação.

**APROVADO CONDICIONAL:** 
- Listar as correções obrigatórias de Cíntia
- Aplicar as correções inline antes de prosseguir
- Confirmar que todas as correções foram aplicadas
- Só então apresentar checkpoint para publicação

**REJEITADO:**
- Pipeline retorna ao Step 6 automaticamente
- Os agentes responsáveis recebem o feedback de Cíntia
- Não chega a este checkpoint com veredicto REJEITADO (tratado no Step 12)

## Checkpoint Questions (para veredictos APROVADO e APROVADO CONDICIONAL após correções)

1. **Publicar agora?** Sim, publicar / Agendar para depois / Pausar e revisar manualmente
2. **Se publicar:** Confirmar plataformas: Instagram + LinkedIn + WhatsApp (manual) / Subconjunto

## Nota de Segurança

A confirmação aqui NÃO é a confirmação de publicação final. Paulo Palco ainda apresentará um PUBLISH PREVIEW + DRY-RUN antes de qualquer post real. Este checkpoint confirma apenas a intenção de avançar para o processo de publicação.
