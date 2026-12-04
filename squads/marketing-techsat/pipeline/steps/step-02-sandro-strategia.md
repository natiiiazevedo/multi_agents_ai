---
step: "02"
type: agent
agent: sandro-strategia
execution: inline
task: tasks/create-campaign-brief.md
model_tier: powerful
inputFiles:
  - squads/marketing-techsat/output/briefing.md
  - squads/marketing-techsat/pipeline/data/research-brief.md
  - squads/marketing-techsat/pipeline/data/domain-framework.md
  - squads/marketing-techsat/pipeline/data/tone-of-voice.md
outputFile: squads/marketing-techsat/output/campaign-strategy.md
---

# Step 02 — Sandro Stratégia: Estratégia de Campanha

Sandro Stratégia lê o briefing aprovado e gera a estratégia completa da campanha — Big Idea, 3 ângulos distintos, mapeamento de tom por canal e CTAs. O output alimenta o checkpoint do Step 03 e todos os criadores nos Steps 04-07.

## Context Loading

Carregar antes de iniciar:
1. `squads/marketing-techsat/output/briefing.md` — objetivo, tema e público-alvo da campanha
2. `squads/marketing-techsat/pipeline/data/research-brief.md` — dados competitivos e do setor
3. `squads/marketing-techsat/pipeline/data/domain-framework.md` — framework CPCA e estrutura de ângulos
4. `squads/marketing-techsat/pipeline/data/tone-of-voice.md` — mapa de tons por canal

## Instructions

Ativar persona do agente Sandro Stratégia conforme definido em `agents/sandro-strategia.agent.md`.

### Process

1. **Analisar o briefing** (`output/briefing.md`): identificar objetivo (captação/reativação), tema, e restrições. Se objetivo = "ambos", criar estratégia que possa ser adaptada para os 2 públicos, sinalizando diferenças onde relevante.

2. **Pesquisar dados relevantes** no `research-brief.md`: selecionar os 2-3 dados mais impactantes para o tema do briefing. Dados devem ser específicos (números, percentuais, localizações) — nunca genéricos.

3. **Formular a Big Idea**: 1 frase diferenciada que não pode ser dita pela SASCAR, inFleet ou Omnilink sem mudança. Deve incorporar o diferencial regional TechSAT (RS/SC, 8 bases, 20+ anos).

4. **Criar os 3 ângulos** usando o `domain-framework.md`:
   - Ângulo A: driver de medo de perda
   - Ângulo B: driver de oportunidade de ganho
   - Ângulo C: driver de autoridade consultiva
   Cada ângulo: nome memorável, driver, exemplo de abertura, tom recomendado, dados sugeridos.

5. **Mapear CTAs**: preencher a tabela de CTA por canal × objetivo (captação + reativação), garantindo proporcionalidade ao estágio de relacionamento.

6. **Salvar a estratégia** em `output/campaign-strategy.md` no formato YAML + markdown definido na task.

## Output Format

Conforme definido em `agents/sandro-strategia/tasks/create-campaign-brief.md`:

```yaml
big_idea: "..."
angles:
  - id: A
    name: "..."
    driver: "medo_de_perda"
    opening_example: "..."
    tone: "..."
    recommended_data: ["...", "..."]
  - id: B
    # ...
  - id: C
    # ...
cta_map:
  email:
    captacao: "..."
    reativacao: "..."
  # ... outros canais
notes: "..."
```

## Output Example

```yaml
big_idea: "O gestor de frota do RS/SC está pagando por ineficiências que só existem porque ninguém está olhando — e a TechSAT é o único parceiro regional que pode mostrar onde elas estão."

angles:
  - id: A
    name: "O Custo Invisível"
    driver: "medo_de_perda"
    opening_example: "Sua frota rodou quantos km fora do percurso autorizado essa semana? Se você não sabe, alguém está desperdiçando combustível — e você está pagando."
    tone: "Tom 6 (Pergunta Provocativa) + Tom 2 (Urgência Protetora)"
    recommended_data:
      - "Frota de 30 caminhões perde R$ 4.000-8.000/mês em combustível por desvios não monitorados"
      - "90% dos acidentes com frotas são causados por comportamento do motorista — rastreável com telemetria"

  - id: B
    name: "O Retorno Calculado"
    driver: "oportunidade_de_ganho"
    opening_example: "Em 30 dias de monitoramento Autotrac, nossos clientes no RS identificam em média 3 gargalos de eficiência."
    tone: "Tom 1 (Consultivo Educativo) + Tom 5 (Prova Social)"
    recommended_data:
      - "SASCAR: 15% de redução em combustível com telemetria completa"
      - "inFleet: -40% de custos de manutenção com monitoramento preventivo"

  - id: C
    name: "O Parceiro Local"
    driver: "autoridade_consultiva"
    opening_example: "Quando algo acontece com uma frota no RS, o suporte remoto de SP responde com ticket. A TechSAT tem 8 bases — ligação direta, sem fila."
    tone: "Tom 3 (Autoridade Regional)"
    recommended_data:
      - "TechSAT: parceiro Autotrac desde 2006, 8 bases no RS/SC"

cta_map:
  email:
    captacao: "Posso fazer uma análise gratuita da sua frota? Resposta em 24h."
    reativacao: "Posso te mostrar o que mudou na TechSAT em 15 minutos?"
  whatsapp:
    captacao: "Responde SIM que eu te mando uma análise sem compromisso."
    reativacao: "Manda mensagem — quero te contar o que mudou."
  linkedin:
    captacao: "Como você mede a eficiência de rota da sua frota hoje?"
    reativacao: "Link nos comentários para quem quiser ver os novos recursos."
  instagram:
    captacao: "Comenta CALCULAR que eu te mando uma análise gratuita."
    reativacao: "Salve para depois e manda no DM se quiser conversar."

notes: "Campanha focada em captação de frotas médias (20-100 veículos). Para reativação, priorizar Ângulo C."
```

## Veto Conditions

1. Big Idea pode ser dita por SASCAR, inFleet ou Omnilink sem mudança — não é diferenciada o suficiente para fundamentar a estratégia
2. Dois ângulos com o mesmo driver emocional — estratégia sem variedade de abordagem

## Quality Criteria

- [ ] Big Idea em 1 frase, específica para TechSAT (com diferencial regional)
- [ ] 3 ângulos com drivers distintos (medo / oportunidade / autoridade)
- [ ] Exemplos de abertura concretos (não descrições do tom)
- [ ] CTAs mapeados para 4 canais × 2 objetivos (8 CTAs total)
- [ ] Dados específicos e rastreáveis ao research-brief.md
