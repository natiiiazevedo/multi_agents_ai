---
task: "Create WhatsApp Broadcast"
order: 1
input: |
  - selected_angle: Ângulo aprovado (de angles.md)
  - news_context: Dados da notícia (de research-brief-run.md)
  - tone: Tom selecionado
output: |
  - whatsapp_broadcast: Mensagem de broadcast completa com greeting, body, CTA, signature e opt-out
---

# Create WhatsApp Broadcast

Melissa Mensagem cria a mensagem de broadcast para WhatsApp baseada no ângulo aprovado. A mensagem deve soar como um texto pessoal de alguém que se importa — não como marketing corporativo. Uma ideia, um CTA, abaixo de 500 chars no corpo.

## Process

1. **Confirmar empresa e tom:** TechSAT (tom prático e direto) ou TalentMind (tom estratégico e consultivo)? Qual tom foi selecionado no arquivo tone-of-voice.md?

2. **Definir o propósito da mensagem:** Valor puro, promoção ou engajamento? Nunca os três juntos. Com base no ângulo aprovado, identificar qual propósito serve melhor a notícia.

3. **Escrever o greeting:** "Oi {{name}}!" — sempre. Não adaptar, não tentar ser diferente. Essa variável personalizada muda o desempenho de abertura.

4. **Escrever o value hook (linha 2-3):** O que essa mensagem entrega e por que o leitor deve continuar. As primeiras 2 linhas aparecem na notificação — elas decidem se a mensagem é aberta.

5. **Escrever o corpo:** 2-4 parágrafos curtos. Uma ideia por parágrafo. Usar *negrito* para palavras-chave. Total do corpo abaixo de 400-450 chars para sobrar espaço para signature e opt-out.

6. **Escrever o CTA:** Uma ação. Keyword de resposta é o padrão (baixo atrito, rastreável). Link direto apenas quando o fluxo é mais simples que uma keyword.

7. **Escrever signature e opt-out:** Assinatura curta (nome da marca ou equipe). Linha de opt-out obrigatória.

8. **Contar os chars:** Corpo + signature deve ficar abaixo de 500 chars. Ajustar se necessário. Não truncar CTA ou opt-out para caber — truncar o corpo.

## Output Format

```
=== EMPRESA ===
[TechSAT / TalentMind]

=== PROPÓSITO ===
[Valor puro / Promoção / Engajamento]

=== TOM ===
[Tom X — nome]

=== MENSAGEM COMPLETA ===

[GREETING]
Oi {{name}}! [emoji opcional]

[BODY]
[Value hook — o que essa mensagem entrega. 1-2 frases.]

[Conteúdo principal — 2-3 parágrafos curtos, uma ideia cada. *negrito* em palavras-chave.]

[CTA]
[Única ação clara e de baixo atrito.]

[SIGNATURE]
[Nome da marca ou equipe — 1 linha]

[OPT-OUT]
_Reply STOP para cancelar._

=== CHAR COUNT ===
Corpo: [X chars]
Total (com signature e opt-out): [Y chars]

=== SUGESTÃO DE ENVIO ===
[Dia da semana e horário recomendado]
```

## Output Example

```
=== EMPRESA ===
TechSAT

=== PROPÓSITO ===
Valor puro

=== TOM ===
Tom 2 — Educativo Prático

=== MENSAGEM COMPLETA ===

[GREETING]
Oi {{name}}! 👋

[BODY]
Uma informação que vale a leitura de 30 segundos:

Segundo a NTC, *43% dos roubos de carga acontecem entre 19h e 23h* em corredores específicos.

Frotas com alertas de geofence ativos nessa janela reduziram ocorrências em 61%. O dado é consistente em três anos consecutivos de levantamento.

[CTA]
Quer saber como configurar isso na sua frota? Responda *GEOFENCE* que eu te envio o guia completo.

[SIGNATURE]
Equipe TechSAT

[OPT-OUT]
_Reply STOP para cancelar._

=== CHAR COUNT ===
Corpo: 387 chars
Total (com signature e opt-out): 441 chars ✓

=== SUGESTÃO DE ENVIO ===
Terça-feira, 10h — horário comercial, segunda já é muito ocupada, terça tem maior taxa de abertura
```

## Quality Criteria

- [ ] Greeting com {{name}} presente e na primeira linha
- [ ] Corpo abaixo de 450 chars
- [ ] Total (corpo + signature + opt-out) abaixo de 550 chars
- [ ] Primeiras 2 linhas (após greeting) funcionam como hook de notificação
- [ ] Um único propósito: valor, promoção ou engajamento
- [ ] CTA único e de baixo atrito (keyword de resposta ou link direto)
- [ ] 1-3 emojis no total
- [ ] *Negrito* em pelo menos 1 palavra-chave
- [ ] Opt-out presente

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Ausência de {{name}} no greeting — personalização é obrigatória
2. Ausência de linha de opt-out — obrigatório por LGPD e WhatsApp Business Policy
