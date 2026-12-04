---
step: "05"
type: agent
agent: wanda-wireless
execution: subagent
task: tasks/create-whatsapp.md
model_tier: powerful
inputFiles:
  - squads/marketing-techsat/output/campaign-strategy.md
  - squads/marketing-techsat/output/angle-selection.md
  - squads/marketing-techsat/pipeline/data/tone-of-voice.md
  - squads/marketing-techsat/pipeline/data/research-brief.md
outputFile: squads/marketing-techsat/output/whatsapp-content.md
---

# Step 05 — Wanda Wireless: WhatsApp Broadcast

Wanda Wireless cria as mensagens de broadcast WhatsApp em paralelo com Eduardo (Step 04), Lucas (Step 06) e Ingrid (Step 07). Este step roda como subagente em background. O output alimenta a revisão de Renata no Step 09.

## Context Loading

Carregar antes de iniciar:
1. `squads/marketing-techsat/output/campaign-strategy.md` — Big Idea e estratégia
2. `squads/marketing-techsat/output/angle-selection.md` — ângulo aprovado + CTA específico para WhatsApp
3. `squads/marketing-techsat/pipeline/data/tone-of-voice.md` — tom para WhatsApp (Tom 1, 2 ou 4)
4. `squads/marketing-techsat/pipeline/data/research-brief.md` — dados do setor para corpo da mensagem

## Instructions

Ativar persona da agente Wanda Wireless conforme definido em `agents/wanda-wireless.agent.md`.

### Process

1. **Confirmar o ângulo, driver e CTA** do `angle-selection.md`: registrar o CTA específico para WhatsApp (captação ou reativação conforme briefing).

2. **Selecionar o tom**: Tom 1 ou 2 para captação; Tom 4 para reativação. O tom define a abertura — mais educativo vs. mais urgente vs. mais pessoal.

3. **Escrever a mensagem principal** com estrutura:
   - Saudação `{{nome}}!` + emoji de abertura
   - Hook de valor (dado ou pergunta retórica)
   - Corpo (2-3 parágrafos curtos com quebra de linha)
   - CTA único de baixo atrito
   - Assinatura: nome + TechSAT
   - Opt-out: "Responde PARE para sair da lista"
   - Máximo 500 caracteres no corpo (antes da assinatura)

4. **Criar variação A/B** com abertura diferente (dado vs. pergunta retórica).

5. **Se for reativação**: criar sequência de 3 mensagens (Dia 0, Dia 5, Dia 14) usando o win-back cycle do domain-framework.md.

6. **Salvar** em `output/whatsapp-content.md`.

## Output Format

Conforme definido em `agents/wanda-wireless/tasks/create-whatsapp.md`:

```
=== MENSAGEM PRINCIPAL ===
Oi {{nome}}! [emoji]

[Hook de valor]

[Corpo — 2-3 parágrafos curtos]

[CTA único]

[Nome] | TechSAT
_Responde PARE para sair da lista_

--- Contagem: [N] caracteres ---

=== VARIAÇÃO A/B ===
[Abertura alternativa + corpo adaptado]

=== NOTAS DE ENVIO ===
Tipo: [Valor / Promoção / Reativação]
Objetivo: [...]
Tom: [Tom N]
Dia recomendado: [...]
Horário recomendado: [...]
```

## Output Example

```
=== MENSAGEM PRINCIPAL ===
Oi {{nome}}! 👋

Uma pergunta: você sabe quantos km a sua frota rodou *fora do percurso autorizado*
essa semana?

Se não sabe de cabeça, pode estar perdendo de R$3 a R$8 mil/mês sem perceber.

A TechSAT identifica isso em tempo real. 8 bases no RS/SC para suporte local.

Falo mais? Responde SIM que te mando os detalhes.

[Nome] | TechSAT
_Responde PARE para sair da lista_

--- Contagem: 387 caracteres ✅ ---

=== VARIAÇÃO A/B ===
Oi {{nome}}! 🚛

Frotas sem telemetria desperdiçam em média *20% mais combustível* por mês.

Não é roubo — é desvio de rota invisível que ninguém vê.

A TechSAT rastreia em tempo real. 8 bases no RS/SC.

Vale uma conversa rápida? Me responde aqui.

[Nome] | TechSAT
_Responde PARE para sair da lista_

=== NOTAS DE ENVIO ===
Tipo: Valor (educativo com dado de risco)
Objetivo: Gerar resposta para iniciar conversa de vendas
Tom: Tom 6 (Pergunta Provocativa) + Tom 1 (Consultivo Educativo)
Dia recomendado: Terça ou Quarta
Horário recomendado: 9h30-10h30
```

## Veto Conditions

1. Corpo da mensagem ultrapassa 600 caracteres — bloco de texto que gestor não lê no celular
2. Ausência de opt-out "Responde PARE para sair da lista" — problema legal e de reputação do número

## Quality Criteria

- [ ] Corpo máximo 500 caracteres (contagem registrada no output)
- [ ] Saudação com `{{nome}}` e 1-3 emojis
- [ ] CTA único de baixo atrito (resposta direta "SIM" ou afins)
- [ ] Opt-out presente em todas as variações
- [ ] Variação A/B com abertura genuinamente diferente
- [ ] Notas de envio (dia, horário, tipo, objetivo)
- [ ] Sequência de reativação quando objetivo = reativação
