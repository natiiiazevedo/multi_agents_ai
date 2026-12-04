---
task: "Create Instagram Feed"
order: 1
input: |
  - campaign_strategy: Ângulo, Big Idea, dados recomendados para slides
  - tone_of_voice: Tom 1 (Consultivo Educativo) ou Tom 5 (Prova Social)
  - research_brief: Dados do setor para slides informativos
output: |
  - instagram_feed: Carrossel completo (8-12 slides com texto + notas de design) + caption + hashtags
---

# Create Instagram Feed

Ingrid Imagens cria a especificação completa de um carrossel de Instagram Feed para a TechSAT — formato mais eficaz para conteúdo técnico-educativo sobre gestão de frotas. A entrega inclui o texto completo de cada slide (headline + texto de suporte), notas de design para o criador visual, a caption completa, e as hashtags.

## Process

1. **Ler a estratégia de campanha** (`output/campaign-strategy.md`): identificar o ângulo, os dados recomendados e o objetivo (captação ou branding). O ângulo define o formato narrativo do carrossel.

2. **Escolher o formato de carrossel** com base no ângulo:
   - Ângulo A (medo de perda): **Problema → Diagnóstico → Solução** — expõe o problema, mostra como diagnosticar, apresenta a solução
   - Ângulo B (oportunidade): **Listicle de benefícios** — "X razões / X sinais / X erros comuns"
   - Ângulo C (autoridade): **Mito vs Realidade** ou **Antes × Depois** — desfaz crença comum, posiciona TechSAT

3. **Criar o slide de capa (Slide 1)**: teste a capa contra "isso me faria parar o scroll a 60%?". Máximo 20 palavras. Deve ter uma promessa ou dado imediato que cria tensão informacional.

4. **Criar slides de corpo (Slides 2-N)**: cada slide deve ter:
   - Headline: frase curta e impactante (5-12 palavras)
   - Texto de suporte: desenvolvimento do headline (2-4 frases, 30-60 palavras adicionais)
   - Notas de design: accent keywords (negrito), sugestão de background (claro/escuro), orientação de foto quando relevante
   - Total por slide: 40-80 palavras
   
5. **Criar o slide de CTA final (último slide)**: não usar "siga o perfil". Usar CTA específico alinhado com o objetivo da campanha (comenta palavra-chave, salve, DM, ou ação offline).

6. **Escrever a caption completa**: primeiros 125 caracteres = hook independente que funciona sem ver o carrossel. Corpo: explora o tema com mais profundidade. Final: pergunta + CTA. Seguido de 5-15 hashtags.

## Output Format

```
=== FORMATO ESCOLHIDO ===
Formato: [Problema→Diagnóstico→Solução / Listicle / Mito vs Realidade / Antes×Depois]
Justificativa: [Por que esse formato serve ao ângulo da campanha]

=== SLIDES ===

--- Slide 1 (CAPA) ---
Headline: [máx. 20 palavras — promessa ou dado que para o scroll]
Subtítulo: [opcional — contexto em 5-10 palavras]
Notas de design: [background escuro/claro, accent color nas palavras-chave, foto se aplicável]

--- Slide 2 ---
Headline: [5-12 palavras]
Texto de suporte: [2-4 frases, ~40-60 palavras]
Accent keywords: [palavras a destacar em cor de destaque]
Notas de design: [orientações de visual]

[... slides 3-N no mesmo formato ...]

--- Slide [N] (CTA) ---
Headline: [CTA específico]
Texto de suporte: [contexto do CTA]
Notas de design: [destaque especial — este é o slide de conversão]

=== CAPTION ===
[Primeiros 125 chars = hook independente]

[Corpo da caption — 3-5 parágrafos, perspectiva adicional ao carrossel]

[Pergunta aberta + CTA]

[Linha em branco]
#hashtag1 #hashtag2 ... (5-15 hashtags)

=== NOTAS ===
Total de slides: [N]
Formato: [escolhido]
Tom: [Tom N do tone-of-voice.md]
KPI alvo: [saves / compartilhamentos / comentários]
```

## Output Example

```
=== FORMATO ESCOLHIDO ===
Formato: Problema → Diagnóstico → Solução
Justificativa: Ângulo A (medo de perda) precisa de estrutura que primeiro cria consciência do problema, depois mostra como identificá-lo, e só então posiciona a solução — carrossel que vai ser salvo para "mostrar para o chefe"

=== SLIDES ===

--- Slide 1 (CAPA) ---
Headline: Sua frota está desperdiçando combustível toda semana — e você provavelmente não sabe
Subtítulo: 8 sinais de ineficiência invisível na sua operação
Notas de design: Background escuro (azul marinho TechSAT), headline em branco bold, subtítulo em cinza claro, ícone de caminhão accent. Peso visual no "toda semana" — accent yellow.

--- Slide 2 ---
Headline: O problema tem nome: desvio de rota não monitorado
Texto de suporte: Sem telemetria ativa, cada motorista escolhe a rota que conhece — não a mais eficiente. Em uma frota de 30 veículos, essa diferença representa 2-5% a mais em km por viagem. Parece pouco. Não é.
Accent keywords: "desvio de rota", "2-5%"
Notas de design: Background claro, headline em azul TechSAT, dado percentual em destaque grande (tamanho 2x), icone de rota divergente

--- Slide 3 ---
Headline: Quanto custa na prática?
Texto de suporte: Frota de 30 caminhões / 150 km/dia média: excesso de 3-7 km/viagem × 30 veículos × 22 dias úteis = 1.980-4.620 km a mais/mês. A R$ 2,20/km em combustível: R$ 4.356 a R$ 10.164 desperdiçados. Todo mês.
Accent keywords: "R$ 4.356 a R$ 10.164", "Todo mês"
Notas de design: Slide de dados pesados — usar tabela ou diagrama simples. Background branco. Número em vermelho para impacto de custo.

--- Slide 4 ---
Headline: Sinal 1: Seus motoristas têm "rotas favoritas" não mapeadas
Texto de suporte: Cada motorista tem um percurso que prefere — talvez por comodidade, talvez por hábito. Sem rastreamento de rota, você nunca sabe se o favorito deles é também o mais eficiente para a operação.
Accent keywords: "rotas favoritas"
Notas de design: Ícone de rota/GPS. Numeração "01/08" em destaque no canto.

--- Slide 5 ---
Headline: Sinal 2: Viagens com tempo acima do estimado sem explicação
Texto de suporte: Entrega prevista para 3h, chegou em 4h15. O motorista diz que teve trânsito. Talvez verdade. Mas sem dado de rota, você não sabe distinguir atraso legítimo de desvio não autorizado.
Accent keywords: "sem dado de rota"
Notas de design: Timeline visual simples mostrando 3h vs 4h15.

--- Slide 6 ---
Headline: Sinal 3: Consumo de combustível acima da média de mercado
Texto de suporte: A média de consumo de frotas similares no setor é referência pública. Se seus veículos consomem consistentemente acima da média, há uma causa — e desvio de rota é uma das mais comuns.
Accent keywords: "média de mercado", "causa"
Notas de design: Gráfico de barras simples: média do setor vs. frota hipotética acima.

--- Slide 7 ---
Headline: A TechSAT detecta esses 8 sinais em tempo real
Texto de suporte: Com telemetria Autotrac, você vê cada desvio, cada parada não planejada, cada variação de rota — no momento em que acontece. Não no próximo relatório mensal.
Accent keywords: "em tempo real", "no momento em que acontece"
Notas de design: Tela de dashboard mockup. Destaque em "tempo real" — bold e accent.

--- Slide 8 (CTA) ---
Headline: Comenta CALCULAR que eu te mando uma análise gratuita da sua frota
Texto de suporte: Desenvolvemos uma análise específica para frotas do RS/SC. Sem compromisso. Resposta em 24h.
Notas de design: Background azul TechSAT escuro. Texto em branco. "CALCULAR" em yellow accent — destaque máximo. Logo TechSAT visível.

=== CAPTION ===
Sua frota está desperdiçando combustível toda semana — e os sinais estão lá se você souber onde olhar 👇

Compartilhei aqui os 8 sinais mais comuns de ineficiência de rota que identificamos em frotas do RS e SC ao longo de mais de 20 anos de operação.

O mais curioso: a maioria dos gestores que conversam conosco já suspeitava de um ou dois desses sinais. Mas sem dado de rastreamento, eram só suspeitas.

Telemetria não é desconfiança dos motoristas. É gestão por dados — igual a qualquer outra área da sua operação.

Você reconhece algum desses sinais na sua frota? Comenta aqui 👇

Comenta CALCULAR que eu te mando uma análise de eficiência de rota da sua frota — sem custo.

#gestaodefrotas #rastreamentoveicular #telemetria #frotas #combustivel #logistica #transportadores #eficienciaoperacional #RioGrandeDoSul #SantaCatarina #roteirizacao #monitoramentodefrota

=== NOTAS ===
Total de slides: 8
Formato: Problema → Diagnóstico → Solução
Tom: Tom 6 (Pergunta Provocativa) na capa + Tom 1 (Consultivo Educativo) nos slides + Tom 3 (Autoridade Regional) no slide 7
KPI alvo: Saves (conteúdo de referência) + comentários "CALCULAR" para geração de leads
```

## Quality Criteria

- [ ] Formato narrativo explicitamente escolhido e seguido do slide 1 ao N
- [ ] Slide 1 (capa): máximo 20 palavras, testa positivo contra "para o scroll?"
- [ ] Todos os slides: 40-80 palavras totais (headline + suporte)
- [ ] Hierarquia visual 2 camadas em cada slide: headline + suporte
- [ ] 8-12 slides no total (sem exceder 12)
- [ ] Slide de CTA: ação específica e rastreável (não "siga o perfil")
- [ ] Caption: primeiros 125 chars funcionam como hook independente
- [ ] Caption termina com pergunta + CTA
- [ ] 5-15 hashtags com mix de nicho + médio + amplo
- [ ] Notas de design presentes em cada slide

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Slide de capa supera 20 palavras — título longo não para o scroll no feed mobile
2. Qualquer slide com mais de 80 palavras — muro de texto em tela pequena, gestor não lê nem salva
