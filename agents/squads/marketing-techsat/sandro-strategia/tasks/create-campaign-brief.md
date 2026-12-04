---
task: "Create Campaign Brief"
order: 1
input: |
  - briefing: Tema da campanha, objetivo (captação/reativação), público-alvo, período
  - research_brief: Dados competitivos e do setor (research-brief.md)
  - domain_framework: Framework CPCA e ângulos (domain-framework.md)
  - tone_of_voice: Mapa de tons por canal (tone-of-voice.md)
output: |
  - campaign_strategy: Estratégia completa com Big Idea, 3 ângulos, tom por canal, dados recomendados
---

# Create Campaign Brief

Sandro Stratégia transforma o briefing da campanha em uma estratégia coerente com 3 ângulos distintos, cada um com driver emocional único, exemplo de abertura e mapeamento de tom por canal. A estratégia serve como guia central para os 4 criadores do squad executarem com coerência.

## Process

1. **Ler o briefing completo** (`output/briefing.md`): identificar tema, objetivo (captação de novos clientes ou reativação de ex-clientes), público-alvo e qualquer restrição mencionada.

2. **Carregar o contexto competitivo** (`pipeline/data/research-brief.md`): identificar os 2-3 dados mais relevantes do setor para o tema do briefing. Verificar se algum padrão dos concorrentes (SASCAR, inFleet, Omnilink) é replicável com diferencial TechSAT.

3. **Formular a Big Idea**: em 1 frase, identificar o insight central que une a campanha. A Big Idea deve responder: "Por que o gestor de frota vai parar o que está fazendo para prestar atenção nesse conteúdo?" Se a frase puder ser dita por um concorrente sem mudança, não é uma Big Idea — é um tema genérico.

4. **Criar 3 ângulos distintos** usando o framework do `pipeline/data/domain-framework.md`:
   - Ângulo A: Driver emocional de medo de perda
   - Ângulo B: Driver emocional de oportunidade de ganho
   - Ângulo C: Driver emocional de autoridade consultiva
   Para cada ângulo: nome memorável, driver emocional, exemplo de abertura (1-2 frases), tom do tone-of-voice.md recomendado, dados sugeridos do research-brief.

5. **Mapear CTA por canal e objetivo**: para cada combinação canal × objetivo (captação/reativação), especificar o CTA proporcional ao estágio de relacionamento.

6. **Entregar a estratégia** em formato YAML + markdown e salvar em `output/campaign-strategy.md`.

## Output Format

```yaml
big_idea: "[Uma frase que resume o insight central da campanha]"

angles:
  - id: A
    name: "[Nome memorável]"
    driver: "[medo_de_perda | oportunidade_de_ganho | autoridade_consultiva]"
    opening_example: "[1-2 frases de exemplo de abertura]"
    tone: "[Tom N do tone-of-voice.md]"
    recommended_data:
      - "[dado 1 do research-brief]"
      - "[dado 2]"

  - id: B
    name: "[Nome memorável]"
    driver: "[...]"
    opening_example: "[...]"
    tone: "[...]"
    recommended_data:
      - "[...]"

  - id: C
    name: "[...]"
    driver: "[...]"
    opening_example: "[...]"
    tone: "[...]"
    recommended_data:
      - "[...]"

cta_map:
  email:
    captacao: "[CTA recomendado]"
    reativacao: "[CTA recomendado]"
  whatsapp:
    captacao: "[CTA recomendado]"
    reativacao: "[CTA recomendado]"
  linkedin:
    captacao: "[CTA recomendado]"
    reativacao: "[CTA recomendado]"
  instagram:
    captacao: "[CTA recomendado]"
    reativacao: "[CTA recomendado]"

notes: "[Observações importantes para os criadores]"
```

## Output Example

```yaml
big_idea: "O gestor de frota do RS/SC está pagando por ineficiências que só existem porque ninguém está olhando — e a TechSAT é o único parceiro regional que pode mostrar onde elas estão."

angles:
  - id: A
    name: "O Custo Invisível"
    driver: "medo_de_perda"
    opening_example: "Sua frota rodou quantos km fora do percurso autorizado essa semana? Se você não sabe a resposta, alguém na sua operação está desperdiçando combustível — e você está pagando."
    tone: "Tom 6 (Pergunta Provocativa) + Tom 2 (Urgência Protetora)"
    recommended_data:
      - "Frota de 30 caminhões perde em média R$ 4.000-8.000/mês em combustível por desvios não monitorados"
      - "90% dos acidentes com frotas são causados por comportamento do motorista — rastreável com telemetria"

  - id: B
    name: "O Retorno Calculado"
    driver: "oportunidade_de_ganho"
    opening_example: "Em 30 dias de monitoramento com telemetria Autotrac, nossos clientes no RS identificam em média 3 gargalos de eficiência. A maioria elimina o custo da mensalidade só com a economia de combustível."
    tone: "Tom 1 (Consultivo Educativo) + Tom 5 (Prova Social)"
    recommended_data:
      - "SASCAR: 15% de redução em combustível com telemetria completa"
      - "inFleet: -40% de custos de manutenção com monitoramento preventivo"

  - id: C
    name: "O Parceiro Local"
    driver: "autoridade_consultiva"
    opening_example: "Quando algo acontece com uma frota no RS, o suporte remoto de uma empresa de SP responde com ticket de chamado. A TechSAT tem 8 bases no RS/SC — ligação direta, sem fila."
    tone: "Tom 3 (Autoridade Regional)"
    recommended_data:
      - "TechSAT: parceiro Autotrac desde 2006, 8 bases no RS/SC"
      - "Concorrentes nacionais: suporte 100% remoto, sem presença regional"

cta_map:
  email:
    captacao: "Posso fazer uma análise gratuita da sua frota? Resposta em 24h."
    reativacao: "Posso te mostrar o que mudou na TechSAT em 15 minutos?"
  whatsapp:
    captacao: "Responde SIM que eu te mando uma análise sem compromisso."
    reativacao: "Manda mensagem — quero te contar o que mudou."
  linkedin:
    captacao: "Como você mede a eficiência de rota da sua frota hoje? (Comentários)"
    reativacao: "Link nos comentários para quem quiser ver os novos recursos."
  instagram:
    captacao: "Comenta CALCULAR que eu te mando uma análise gratuita."
    reativacao: "Salve para depois e manda no DM se quiser conversar."

notes: "Campanha focada em captação de frotas médias (20-100 veículos) no RS/SC. Para reativação, priorizar Ângulo C (Parceiro Local) — ex-clientes já conhecem as features, o diferencial que os traz de volta é o atendimento consultivo regional."
```

## Quality Criteria

- [ ] Big Idea formulada em 1 frase que NÃO pode ser dita por um concorrente sem mudança
- [ ] 3 ângulos com drivers emocionais distintos (medo, oportunidade, autoridade — nunca 2 do mesmo tipo)
- [ ] Cada ângulo tem exemplo de abertura concreto (não descrição do tom)
- [ ] CTAs mapeados para todos os canais e ambos os objetivos (captação + reativação)
- [ ] Dados recomendados são específicos e rastreáveis ao research-brief.md

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Dois ou mais ângulos usam o mesmo driver emocional — estratégia colapsada em 1 ângulo repetido
2. A Big Idea pode ser dita por SASCAR, inFleet ou Omnilink sem nenhuma mudança — não é diferenciada
