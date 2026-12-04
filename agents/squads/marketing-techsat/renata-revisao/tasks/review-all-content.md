---
task: "Review All Content"
order: 1
input: |
  - campaign_strategy: Ângulo escolhido, Big Idea, tom por canal
  - email_content: Output de Eduardo Envelope
  - whatsapp_content: Output de Wanda Wireless
  - linkedin_content: Output de Lucas Liderança
  - instagram_content: Output de Ingrid Imagens (feed + stories)
  - quality_criteria: Critérios objetivos de avaliação por canal
output: |
  - review_report: Scores por canal/critério, Required Changes, Suggestions, Strengths, e Veredicto final
---

# Review All Content

Renata Revisão avalia todos os outputs dos 4 criadores contra os critérios objetivos do `quality-criteria.md`. Antes de avaliar individualmente, verifica a coerência do ângulo entre todos os canais. Entrega um review estruturado com score + justificativa, required changes, suggestions, e um veredicto claro por canal e um veredicto geral da campanha.

## Process

1. **Ler a estratégia de campanha** (`output/campaign-strategy.md`): registrar o ângulo aprovado no checkpoint (A, B, ou C), o driver emocional, a Big Idea e o CTA mapeado por canal. Essa é a referência central.

2. **Verificar coerência de ângulo (pré-avaliação individual)**: antes de avaliar qualquer peça, verificar se TODOS os 4 canais usam o mesmo ângulo aprovado. Se 2+ canais usaram ângulos diferentes do aprovado, é REJECT coletivo — todos os criadores devem refazer.

3. **Carregar os critérios de avaliação** (`pipeline/data/quality-criteria.md`): identificar os critérios globais (5) + critérios específicos por canal. Esses critérios são a fonte da verdade — não preferências pessoais.

4. **Avaliar cada canal individualmente** (5 avaliações: email, whatsapp, linkedin, instagram_feed, instagram_stories):
   - Para cada critério: Score de 1-10 com justificativa em 1-2 frases
   - Identificar pelo menos 1 Strength por peça
   - Listar Required Changes (bloqueadores) separadas de Suggestions (non-blocking)
   - Veredicto por canal: APROVAR / APROVAR COM AJUSTE / REJEITAR

5. **Calcular score geral e veredicto de campanha**: média ponderada por canal + verificação de critérios críticos (nenhum critério crítico pode ter score < 4/10). Veredicto geral: CAMPANHA APROVADA / CAMPANHA COM AJUSTES / CAMPANHA REJEITADA.

6. **Declarar número da revisão**: "Revisão N de 3". Se esta for a 3ª revisão com os mesmos problemas, escalar para o usuário com diagnóstico explícito.

## Output Format

```markdown
# Review Report — [Nome da Campanha]

**Revisão:** N de 3
**Ângulo da campanha:** [A / B / C] — [nome do ângulo]
**Data:** [data]

---

## ✅ / ❌ Coerência de Ângulo (Pré-avaliação)

| Canal | Ângulo usado | Coerente? |
|-------|-------------|-----------|
| Email | [A/B/C] | ✅ / ❌ |
| WhatsApp | [A/B/C] | ✅ / ❌ |
| LinkedIn | [A/B/C] | ✅ / ❌ |
| Instagram Feed | [A/B/C] | ✅ / ❌ |
| Instagram Stories | [A/B/C] | ✅ / ❌ |

[Se todos coerentes: "✅ Coerência confirmada — todos os canais usam o Ângulo X aprovado."]
[Se incoerente: "❌ REJECT COLETIVO — canais X, Y usaram ângulo diferente do aprovado. Todos os criadores devem refazer antes da avaliação individual."]

---

## 📧 Email — Eduardo Envelope

**Score geral: X/10**
Strength: [O que está funcionando bem, com localização específica]

| Critério | Score | Justificativa |
|----------|-------|---------------|
| Brand voice | X/10 | [justificativa] |
| Abertura personalizada | X/10 | [justificativa] |
| Estrutura PAS | X/10 | [justificativa] |
| Word count e formato | X/10 | [justificativa] |
| CTA único + P.S. | X/10 | [justificativa] |

Required changes:
- [ ] [Mudança obrigatória com localização exata: "linha X", "primeiro parágrafo", etc.]

Suggestions (non-blocking):
- [ ] [Melhoria opcional]

Veredicto: APROVAR / APROVAR COM AJUSTE / REJEITAR

---

## 💬 WhatsApp — Wanda Wireless

[mesma estrutura do Email]

---

## 💼 LinkedIn — Lucas Liderança

[mesma estrutura]

---

## 📸 Instagram Feed — Ingrid Imagens

[mesma estrutura]

---

## 🎞 Instagram Stories — Ingrid Imagens

[mesma estrutura]

---

## 🏆 Veredicto Geral

| Canal | Score | Veredicto |
|-------|-------|-----------|
| Email | X/10 | APROVAR / COM AJUSTE / REJEITAR |
| WhatsApp | X/10 | ... |
| LinkedIn | X/10 | ... |
| Instagram Feed | X/10 | ... |
| Instagram Stories | X/10 | ... |
| **MÉDIA** | **X/10** | |

**VEREDICTO DE CAMPANHA: CAMPANHA APROVADA / COM AJUSTES / REJEITADA**

[Se CAMPANHA APROVADA: "Todos os canais atingiram threshold de aprovação (≥7/10). Campanha pronta para publicação."]
[Se COM AJUSTES: lista de ajustes por canal que devem ser feitos antes de publicar]
[Se REJEITADA: diagnóstico explícito do que está travando + caminho de correção]

[Se Revisão 3 com problemas repetidos: "ESCALAMENTO NECESSÁRIO — este é o 3º ciclo de revisão com o problema X persistindo nos canais Y e Z. Recomendo revisão da estratégia de campanha antes de continuar."]
```

## Output Example

```markdown
# Review Report — Campanha "O Custo Invisível"

**Revisão:** 1 de 3
**Ângulo da campanha:** A — "O Custo Invisível" (medo_de_perda)
**Data:** 2026-06-09

---

## ✅ Coerência de Ângulo (Pré-avaliação)

| Canal | Ângulo usado | Coerente? |
|-------|-------------|-----------|
| Email | A — pergunta sobre km perdido | ✅ |
| WhatsApp | A — dado de R$ 3-8k/mês | ✅ |
| LinkedIn | A — custo invisível + cálculo | ✅ |
| Instagram Feed | A — 8 sinais de ineficiência | ✅ |
| Instagram Stories | A — poll sobre telemetria | ✅ |

✅ Coerência confirmada — todos os canais usam o Ângulo A aprovado.

---

## 📧 Email — Eduardo Envelope

**Score geral: 8.2/10**
Strength: A abertura com "Você gerencia 40 caminhões no RS" é específica e demonstra conhecimento do contexto — funciona perfeitamente para quebrar o padrão de mass email. O P.S. com o case de Novo Hamburgo é o ponto mais forte do email: dado real, localização específica, resultado mensurável.

| Critério | Score | Justificativa |
|----------|-------|---------------|
| Brand voice | 9/10 | Tom consultivo sem ser vendedor. Nenhuma das frases vetadas presentes. |
| Abertura personalizada | 9/10 | "Você gerencia 40 caminhões no RS" é o tipo de abertura que faz o destinatário parar. |
| Estrutura PAS | 8/10 | Problema e agitação claros. Solução levemente genérica — "resolve junto com você" funciona mas pode ser mais específico. |
| Word count e formato | 8/10 | 163 palavras, plain text, sem HTML ✅. Ligeiramente acima do ideal de 120-150 para frio, mas aceitável. |
| CTA único + P.S. | 7/10 | CTA bom. Follow-up Mensagem 3 (Dia 14) pergunta muito aberta — pode funcionar ou pode parecer pesquisa. |

Required changes:
- [ ] Mensagem 3 (Dia 14): trocar "Custo, complexidade, ou outra razão?" por 2-3 razões mais específicas para o setor de frota — pergunta vaga gera respostas vagas

Suggestions (non-blocking):
- [ ] Solução (3º parágrafo): adicionar "Temos técnico presencial no RS" em vez de só "8 bases" — mais concreto para o gestor que nunca usou suporte remoto

Veredicto: APROVAR COM AJUSTE (Required change na Mensagem 3 antes de enviar)

---

## 💬 WhatsApp — Wanda Wireless

**Score geral: 9.0/10**
Strength: Contagem de 387 caracteres está ótima — bem dentro do limite. O opt-out está presente e integrado. Variação A/B entregue com abertura genuinamente diferente.

| Critério | Score | Justificativa |
|----------|-------|---------------|
| Limite de caracteres | 10/10 | 387 chars ✅ — significativamente abaixo do limite de 500 |
| Opt-out presente | 10/10 | "Responde PARE para sair da lista" presente em ambas as variações |
| Tom 1:1 | 9/10 | Lê como mensagem de pessoa. O único risco é "A TechSAT" no corpo — pode testar sem mencionar o nome da empresa no corpo |
| CTA único | 9/10 | "Responde SIM" é perfeito — baixo atrito, resposta rastreável |
| Notas de envio | 7/10 | Horário presente, dia presente. Falta especificidade sobre lista-alvo recomendada (nova prospecção vs. base fria) |

Required changes: Nenhuma

Suggestions (non-blocking):
- [ ] Testar variação sem "A TechSAT" no corpo — "Tenho 8 bases no RS/SC para te ajudar" (primeira pessoa do consultor) pode gerar mais respostas que o nome da empresa

Veredicto: APROVAR ✅

---

## 🏆 Veredicto Geral

| Canal | Score | Veredicto |
|-------|-------|-----------|
| Email | 8.2/10 | APROVAR COM AJUSTE |
| WhatsApp | 9.0/10 | APROVAR ✅ |
| LinkedIn | 8.5/10 | APROVAR ✅ |
| Instagram Feed | 8.8/10 | APROVAR ✅ |
| Instagram Stories | 8.0/10 | APROVAR COM AJUSTE |
| **MÉDIA** | **8.5/10** | |

**VEREDICTO DE CAMPANHA: CAMPANHA COM AJUSTES**

Dois canais (Email e Instagram Stories) têm Required Changes pontuais antes de publicar. Nenhum critério crítico abaixo de 4/10. Ajustes são cirúrgicos e não requerem reescrita — apenas edição.

Próximo passo: Eduardo e Ingrid aplicam as Required Changes listadas acima → retornam para aprovação final.
```

## Quality Criteria

- [ ] Coerência de ângulo verificada e declarada antes de qualquer avaliação individual
- [ ] Score com justificativa para cada critério de cada canal (não score sem explicação)
- [ ] Pelo menos 1 Strength identificada em cada canal (mesmo nos rejeitados)
- [ ] Required Changes separadas de Suggestions com prefixos corretos
- [ ] Cada Required Change tem localização específica ("linha X", "primeiro parágrafo", "slide 3")
- [ ] Veredicto por canal E veredicto geral de campanha
- [ ] Número da revisão declarado
- [ ] Se revisão 3+ com mesmos problemas: escalamento com diagnóstico

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Score sem justificativa em qualquer critério — "8/10" sem explicação não diz ao criador o que preservar ou o que corrigir
2. Required Changes sem localização específica — "a abertura está fraca" sem dizer onde e como corrigir é punição, não feedback
