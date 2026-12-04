---
step: "03"
type: checkpoint
title: "Escolha do Ângulo"
outputFile: "squads/marketing-techsat/output/angle-selection.md"
---

# Step 03 — Escolha do Ângulo

Checkpoint de revisão estratégica. Apresenta os 3 ângulos gerados por Sandro Stratégia para o usuário aprovar qual seguirá para os 4 criadores. O ângulo escolhido aqui é vinculante — todos os criadores nos Steps 04-07 devem usá-lo.

## Checkpoint Questions

Ler `output/campaign-strategy.md` para extrair os 3 ângulos antes de apresentar.

Apresentar ao usuário usando `AskUserQuestion`:

**Pergunta: Qual ângulo você quer usar para esta campanha?**

Opções dinâmicas (extraídas da strategy):
- **Ângulo A — [nome]:** [opening_example dos primeiros 15 palavras...]
- **Ângulo B — [nome]:** [opening_example dos primeiros 15 palavras...]
- **Ângulo C — [nome]:** [opening_example dos primeiros 15 palavras...]

## Output Format

```markdown
# Ângulo Selecionado

**Ângulo:** [A / B / C]
**Nome:** [nome do ângulo]
**Driver:** [medo_de_perda | oportunidade_de_ganho | autoridade_consultiva]
**Tom recomendado:** [Tom N do tone-of-voice.md]
**Dados a usar:** [lista dos recommended_data do ângulo escolhido]
**CTA por canal:**
  - Email (captação): [...]
  - Email (reativação): [...]
  - WhatsApp (captação): [...]
  - WhatsApp (reativação): [...]
  - LinkedIn (captação): [...]
  - Instagram (captação): [...]
```

## Output Example

```markdown
# Ângulo Selecionado

**Ângulo:** A
**Nome:** O Custo Invisível
**Driver:** medo_de_perda
**Tom recomendado:** Tom 6 (Pergunta Provocativa) + Tom 2 (Urgência Protetora)
**Dados a usar:**
  - Frota de 30 caminhões perde R$ 4.000-8.000/mês em combustível por desvios não monitorados
  - 90% dos acidentes com frotas são causados por comportamento do motorista — rastreável com telemetria
**CTA por canal:**
  - Email (captação): "Posso fazer uma análise gratuita da sua frota? Resposta em 24h."
  - Email (reativação): "Posso te mostrar o que mudou na TechSAT em 15 minutos?"
  - WhatsApp (captação): "Responde SIM que eu te mando uma análise sem compromisso."
  - WhatsApp (reativação): "Manda mensagem — quero te contar o que mudou."
  - LinkedIn (captação): "Como você mede a eficiência de rota da sua frota hoje?"
  - Instagram (captação): "Comenta CALCULAR que eu te mando uma análise gratuita."
```
