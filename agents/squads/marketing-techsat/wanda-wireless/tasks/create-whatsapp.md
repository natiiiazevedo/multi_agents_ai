---
task: "Create WhatsApp"
order: 1
input: |
  - campaign_strategy: Ângulo, driver emocional, dados recomendados, CTA para WhatsApp
  - tone_of_voice: Tom específico para WhatsApp (Tom 1, 2 ou 4)
  - research_brief: Dados do setor para usar no corpo da mensagem
output: |
  - whatsapp_content: Mensagem principal + variação A/B + sequência de follow-up (para reativação) + notas de envio
---

# Create WhatsApp

Wanda Wireless cria mensagens de broadcast WhatsApp que parecem pessoais, entregam valor em menos de 500 caracteres, e geram resposta sem parecer spam. A entrega inclui a mensagem principal, uma variação A/B com abertura diferente, e (quando for reativação) uma sequência de 3 mensagens espaçadas.

## Process

1. **Ler a estratégia de campanha** (`output/campaign-strategy.md`): identificar o ângulo, o driver emocional, o dado-chave recomendado e o CTA específico para WhatsApp. Confirmar se é captação ou reativação.

2. **Selecionar o tom correto** (`pipeline/data/tone-of-voice.md`): Tom 1 ou 2 para captação; Tom 4 para reativação. O tom determina a abertura e o nível de formalidade.

3. **Escrever a mensagem principal** seguindo a estrutura:
   - Linha 1: Saudação `{{nome}}!` + emoji de abertura (1 emoji máximo aqui)
   - Linhas 2-3: Hook de valor — dado ou pergunta retórica que justifica a mensagem
   - Linhas 4-6: Corpo — desenvolvimento do valor em 2-3 parágrafos curtos com quebras de linha
   - Última linha antes da assinatura: CTA único de baixo atrito (resposta direta ou tap de link)
   - Assinatura: nome + empresa
   - Opt-out: "Responde PARE para sair da lista"
   
4. **Contar caracteres**: corpo + saudação deve ter no máximo 500 caracteres (excluindo assinatura e opt-out). Se ultrapassar, cortar até caber — não resumir, cortar.

5. **Criar variação A/B**: mesma mensagem com abertura diferente (dado vs. pergunta, ou tom mais urgente vs. mais consultivo).

6. **Se for reativação**: criar sequência de 3 mensagens (Dia 0, 5 e 14) usando o framework do domain-framework.md.

## Output Format

```
=== MENSAGEM PRINCIPAL ===
Oi {{nome}}! [emoji]

[Hook de valor — dado ou pergunta retórica, 1-2 frases]

[Corpo da mensagem — 2-3 parágrafos curtos com quebra de linha entre eles]

[CTA único — 1 frase de baixo atrito]

[Nome] | TechSAT
_Responde PARE para sair da lista_

--- Contagem: [N] caracteres (corpo) ---

=== VARIAÇÃO A/B ===
Oi {{nome}}! [emoji]

[Abertura alternativa — ângulo diferente da principal]

[Corpo adaptado]

[Mesmo CTA ou variação]

[Nome] | TechSAT
_Responde PARE para sair da lista_

=== NOTAS DE ENVIO ===
Tipo: [Valor / Promoção / Reativação]
Objetivo: [Resposta / Conversa / Demo]
Tom: [Tom N do tone-of-voice.md]
Dia recomendado: [Terça-Quinta]
Horário recomendado: [9h-11h ou 14h-17h]
Frequência: [Esta é a mensagem X de Y na sequência desta lista]

=== SEQUÊNCIA DE FOLLOW-UP (apenas para reativação) ===
[Mensagem 2 — Dia 5]
[Mensagem 3 — Dia 14]
```

## Output Example

```
=== MENSAGEM PRINCIPAL ===
Oi {{nome}}! 👋

Uma pergunta: você sabe quantos km a sua frota rodou *fora do percurso autorizado*
essa semana?

Se não sabe de cabeça, pode estar perdendo de R$3 a R$8 mil/mês sem perceber.

A TechSAT identifica isso em tempo real e tem 8 bases no RS/SC para te ajudar
quando acontece.

Falo mais? Responde SIM que te mando os detalhes.

[Nome] | TechSAT
_Responde PARE para sair da lista_

--- Contagem: 387 caracteres (corpo) ✅ ---

=== VARIAÇÃO A/B ===
Oi {{nome}}! 🚛

Frotas sem telemetria desperdiçam em média *20% mais combustível* por mês.

Não é roubo — é desvio de rota invisível. Cada motorista indo pelo "caminho mais fácil"
sem que o gestor saiba.

A TechSAT rastreia isso em tempo real. 8 bases no RS/SC para suporte local.

Vale uma conversa rápida? Me responde aqui.

[Nome] | TechSAT
_Responde PARE para sair da lista_

=== NOTAS DE ENVIO ===
Tipo: Valor (educativo com dado de risco)
Objetivo: Gerar resposta para iniciar conversa de vendas
Tom: Tom 6 (Pergunta Provocativa) + Tom 1 (Consultivo Educativo)
Dia recomendado: Terça ou Quarta
Horário recomendado: 9h30-10h30
Frequência: Esta é a mensagem 1 de 3 para esta lista (cadência semanal)
```

## Quality Criteria

- [ ] Mensagem principal: máximo 500 caracteres no corpo
- [ ] Abertura com `{{nome}}` e 1-3 emojis no total
- [ ] Exatamente 1 CTA de resposta direta ou tap
- [ ] Opt-out presente: "Responde PARE para sair da lista"
- [ ] Variação A/B entregue com abertura diferente
- [ ] Notas de envio (dia, horário, tipo, objetivo) presentes
- [ ] Tom 1:1 — lê como mensagem de pessoa, não de empresa
- [ ] Sequência de follow-up entregue quando objetivo = reativação

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Corpo da mensagem ultrapassa 600 caracteres — bloco de texto, gestor não lê
2. Ausência de opt-out ("Responde PARE") — problema legal e de reputação do número
