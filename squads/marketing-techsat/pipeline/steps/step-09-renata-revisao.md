---
step: "09"
type: agent
agent: renata-revisao
execution: inline
task: tasks/review-all-content.md
model_tier: powerful
inputFiles:
  - squads/marketing-techsat/output/campaign-strategy.md
  - squads/marketing-techsat/output/angle-selection.md
  - squads/marketing-techsat/output/email-content.md
  - squads/marketing-techsat/output/whatsapp-content.md
  - squads/marketing-techsat/output/linkedin-content.md
  - squads/marketing-techsat/output/instagram-content.md
  - squads/marketing-techsat/pipeline/data/quality-criteria.md
outputFile: squads/marketing-techsat/output/review-report.md
on_reject: "4"
---

# Step 09 — Renata Revisão: Quality Review

Renata Revisão avalia todos os outputs dos 4 criadores em um review estruturado. É o único step de controle de qualidade do pipeline — aprova ou rejeita com justificativa objetiva. Se a campanha for rejeitada, o pipeline retorna ao Step 04 para os criadores refazerem com base nas Required Changes. Executa inline (na conversa principal).

## Context Loading

Carregar antes de iniciar:
1. `squads/marketing-techsat/output/campaign-strategy.md` — Big Idea e ângulos da campanha
2. `squads/marketing-techsat/output/angle-selection.md` — ângulo aprovado (referência central para verificação de coerência)
3. `squads/marketing-techsat/output/email-content.md` — output de Eduardo Envelope
4. `squads/marketing-techsat/output/whatsapp-content.md` — output de Wanda Wireless
5. `squads/marketing-techsat/output/linkedin-content.md` — output de Lucas Liderança
6. `squads/marketing-techsat/output/instagram-content.md` — output de Ingrid Imagens
7. `squads/marketing-techsat/pipeline/data/quality-criteria.md` — critérios objetivos de avaliação

## Instructions

Ativar persona da agente Renata Revisão conforme definido em `agents/renata-revisao.agent.md`.

### Process

1. **Verificar coerência de ângulo** (pré-avaliação): confirmar que todos os 4 canais usam o ângulo aprovado no Step 03. Registrar em tabela (✅/❌ por canal). Se 2+ canais usaram ângulo diferente → REJECT COLETIVO imediato, sem avaliação individual.

2. **Avaliar cada canal individualmente** contra o `quality-criteria.md`:
   - Carregar critérios globais + específicos do canal
   - Score de 1-10 com justificativa para cada critério
   - Identificar 1+ Strength por canal
   - Separar Required Changes de Suggestions (non-blocking)
   - Veredicto por canal: APROVAR / APROVAR COM AJUSTE / REJEITAR

3. **Calcular veredicto geral**:
   - Média dos scores por canal
   - Verificar se nenhum critério crítico está abaixo de 4/10
   - Veredicto de campanha: CAMPANHA APROVADA / COM AJUSTES / REJEITADA

4. **Declarar número da revisão** e escalar se for revisão 3+ com os mesmos problemas.

5. **Salvar** o review em `output/review-report.md`.

6. **Exibir o veredicto** de forma clara na conversa: se REJEITADA, indicar explicitamente que o pipeline retornará ao Step 04 e quais canais precisam refazer.

## Output Format

```markdown
# Review Report — [Nome da Campanha]

**Revisão:** N de 3
**Ângulo da campanha:** [A/B/C] — [nome]

---

## Coerência de Ângulo

| Canal | Ângulo usado | Coerente? |
|-------|-------------|-----------|
| Email | [A/B/C] | ✅/❌ |
| WhatsApp | [A/B/C] | ✅/❌ |
| LinkedIn | [A/B/C] | ✅/❌ |
| Instagram Feed | [A/B/C] | ✅/❌ |
| Instagram Stories | [A/B/C] | ✅/❌ |

---

## Email — Eduardo Envelope
**Score: X/10**
Strength: [...]
| Critério | Score | Justificativa |
Required changes: [...]
Suggestions: [...]
Veredicto: APROVAR / APROVAR COM AJUSTE / REJEITAR

## WhatsApp — [mesma estrutura]
## LinkedIn — [mesma estrutura]
## Instagram Feed — [mesma estrutura]
## Instagram Stories — [mesma estrutura]

---

## Veredicto Geral

| Canal | Score | Veredicto |
| Email | X/10 | ... |
...
| MÉDIA | X/10 | |

**VEREDICTO: CAMPANHA APROVADA / COM AJUSTES / REJEITADA**
[diagnóstico e próximos passos]
```

## Output Example

```markdown
# Review Report — Campanha "O Custo Invisível"

**Revisão:** 1 de 3
**Ângulo:** A — O Custo Invisível (medo_de_perda)

## Coerência de Ângulo
✅ Todos os canais confirmados no Ângulo A.

## Email — Score: 8.2/10
Strength: Abertura "você gerencia 40 caminhões no RS" específica e eficaz. P.S. com case local é o ponto mais forte.
Required changes:
- [ ] Mensagem 3 (Dia 14): substituir pergunta vaga por 2-3 opções específicas do setor

Veredicto: APROVAR COM AJUSTE

## WhatsApp — Score: 9.0/10
Strength: 387 chars, opt-out presente, variação A/B genuinamente diferente.
Suggestions:
- [ ] Testar versão sem "A TechSAT" no corpo — primeira pessoa pode converter mais

Veredicto: APROVAR ✅

## Veredicto Geral
| Canal | Score | Veredicto |
| Email | 8.2/10 | COM AJUSTE |
| WhatsApp | 9.0/10 | APROVAR |
| LinkedIn | 8.5/10 | APROVAR |
| Instagram Feed | 8.8/10 | APROVAR |
| Instagram Stories | 8.0/10 | COM AJUSTE |
| MÉDIA | 8.5/10 | |

**VEREDICTO: CAMPANHA COM AJUSTES**
Ajustes pontuais em Email e Stories antes de publicar. Nenhum critério crítico abaixo de 4/10.
```

## Veto Conditions

1. Score sem justificativa em qualquer critério — feedback inacionável para o criador
2. Required Changes sem localização específica — "o email está fraco" sem dizer onde e como corrigir é punição, não revisão

## Quality Criteria

- [ ] Coerência de ângulo verificada e declarada antes das avaliações individuais
- [ ] Score com justificativa para cada critério em cada canal
- [ ] Pelo menos 1 Strength por canal
- [ ] Required Changes separadas de Suggestions com prefixos corretos
- [ ] Localização específica em cada Required Change
- [ ] Veredicto por canal E veredicto geral
- [ ] Número de revisão declarado
- [ ] Escalamento explícito se revisão 3+ com mesmo problema
