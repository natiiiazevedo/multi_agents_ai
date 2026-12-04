---
task: "Create Instagram Feed"
order: 1
input: |
  - selected_angle: Ângulo aprovado pelo usuário (de angles.md)
  - news_context: Dados da notícia (de research-brief-run.md)
  - tone: Tom selecionado
output: |
  - instagram_feed: Estrutura completa de slides do carrossel (headline, supporting text, accent keywords, background por slide) + legenda completa + hashtags
---

# Create Instagram Feed

Isabela Impacto cria a estrutura completa do carrossel Instagram Feed. O output inclui: o formato de carrossel escolhido e justificado, todos os slides com suas camadas de texto (headline, supporting text, accent keywords, background), a legenda completa e as hashtags. Esse output vai diretamente para Davi Digital, que o transforma em visuais HTML.

## Process

1. **Ler os inputs e confirmar a empresa:** TechSAT ou TalentMind? O ângulo aprovado vai guiar o formato de carrossel e o tom de cada slide.

2. **Escolher o formato de carrossel e justificar:** Com base no ângulo:
   - Medo → Problema → Solução ou Mito vs Realidade
   - Oportunidade → Editorial/Tese ou Antes e Depois
   - Educacional → Tutorial/Passo-a-passo ou Listicle
   - Contrário → Mito vs Realidade ou Editorial/Tese
   - Inspiracional → Storytelling/Narrativa ou Antes e Depois

3. **Escrever o Slide 1 (capa):** Título ≤20 palavras, provocativo, promessa bold ou curiosity gap. É a capa — deve parar o scroll.

4. **Escrever slides 2-N:** Seguir o arco narrativo do formato escolhido. Para cada slide: headline + supporting text (total 40-80 palavras), accent keywords para destaque de cor, indicação de background (light/dark/accent).

5. **Escrever o slide de CTA (último):** Indicação de imagem de fechamento, CTA específico e acionável (não "siga-nos").

6. **Escrever a legenda:** Primeiros 125 chars como hook autossuficiente. Body expandido. Pergunta final provocativa. Hashtags separadas no final.

7. **Verificar qualidade:** Todos os slides com 40-80 palavras? Slide 1 ≤20 palavras? Legenda com hook nos 125 chars? CTA específico? Se sim, entregar.

## Output Format

```
=== EMPRESA ===
[TechSAT / TalentMind]

=== FORMATO ===
[Nome do formato escolhido — justificativa em 1 linha]

=== SLIDES ===

Slide 1 (Capa):
  Título: [Texto bold — ≤20 palavras — para o scroll]
  Foto: [Descrição/direção da imagem]
  Background: [cover photo / cor sólida]

Slide 2 ([Papel narrativo]):
  Headline: [Texto grande — afirmação principal ou ponto central]
  Supporting text: [Texto menor — dado, contexto ou elaboração]
  Accent keywords: [Palavras para destacar em cor de acento]
  Background: light / dark / accent

[...slides intermediários no mesmo formato...]

Slide N (CTA):
  Foto: [Imagem de fechamento]
  Fonte: [Fonte da notícia, se aplicável]
  CTA: [Ação específica — comentar keyword, salvar, compartilhar]

=== LEGENDA ===
[Hook — primeiros 125 chars autossuficientes como gancho]

[Body expandido — 2-3 parágrafos com contexto e pontos principais]

[Pergunta provocativa de encerramento que gera comentários]

=== HASHTAGS ===
#hashtag1 #hashtag2 ... #hashtagN
[5-15 hashtags — mix nicho/mid-range/amplo]

=== WORD COUNT POR SLIDE ===
[Slide N: X palavras]
```

## Output Example

```
=== EMPRESA ===
TalentMind

=== FORMATO ===
Mito vs Realidade — escolhido porque o ângulo contrário funciona melhor nesse formato, que estrutura a contraposição visualmente e gera debate nos comentários

=== SLIDES ===

Slide 1 (Capa):
  Título: "5 Crenças sobre Contratação que Estão Custando Caro"
  Foto: Pessoa olhando para relatório com expressão de surpresa, fundo neutro escuro
  Background: Cor escura da paleta TalentMind

Slide 2 (Mito 1):
  Headline: "Mito: A entrevista é o melhor jeito de avaliar alguém"
  Supporting text: Pesquisa da Cornell University com 600 empresas mostrou que entrevistas estruturadas preveem performance com apenas 14% de precisão. Avaliações cognitivas chegam a 38%. A intuição do entrevistador falha sistematicamente em pontos cegos de viés.
  Accent keywords: "14% de precisão", "38%"
  Background: light

Slide 3 (Mito 2):
  Headline: "Mito: Experiência no currículo garante performance no cargo"
  Supporting text: Anos de experiência têm correlação estatisticamente próxima de zero com resultados no novo papel. O que prediz é o perfil comportamental para aquele contexto específico. Não o que a pessoa fez — como ela pensa e age sob pressão.
  Accent keywords: "correlação próxima de zero", "perfil comportamental"
  Background: dark

Slide 4 (Mito 3):
  Headline: "Mito: Candidatos de empresas conhecidas são mais seguros"
  Supporting text: O efeito halo de marca empregadora cria viés de confirmação nos recrutadores. Estudo SHRM aponta: 27% das demissões nos primeiros 6 meses são de candidatos de empresas consideradas "premium" na seleção.
  Accent keywords: "27% das demissões", "6 meses"
  Background: accent

Slide 5 (Mito 4):
  Headline: "Mito: Erro de contratação se resolve no período de experiência"
  Supporting text: O custo real surge entre 6 e 18 meses depois: horas de gestores, queda de moral do time, curva de retrabalho com a reposição. O SHRM estima o impacto em 30% do salário anual do cargo. Por erro.
  Accent keywords: "30% do salário anual"
  Background: light

Slide 6 (Síntese):
  Headline: "O que a ciência realmente aponta como preditores confiáveis"
  Supporting text: Avaliações cognitivas + mapeamento comportamental + alinhamento ao contexto do cargo. Esses três fatores têm evidência sólida na literatura. Intuição complementa dados — mas não os substitui como critério primário.
  Accent keywords: "evidência sólida", "não os substitui"
  Background: dark

Slide 7 (CTA):
  Foto: Interface TalentMind com dados estruturados de candidatos
  Fonte: SHRM 2025, Cornell University, APA
  CTA: "Qual mito mais te surpreendeu? Comenta abaixo 👇 Salve para compartilhar com o time de RH."

=== LEGENDA ===
Sua empresa ainda contrata pelo feeling? Não é crítica — é um sistema que ninguém te ensinou a questionar.

Mas a conta chega: em média 30% do salário anual por erro de contratação, segundo o SHRM.

Deslize para ver os 5 mitos que mais custam caro às empresas brasileiras hoje. Alguns vão te surpreender.

[Conteúdo baseado em pesquisas SHRM 2025 e Cornell University]

Qual desses mitos você ainda encontra mais na sua empresa? 👇

=== HASHTAGS ===
#peopleanalytics #recrutamento #hrtech #gestaodetalentos #rh #liderança #decisaodados #talentmind #culturaorganizacional #recursoshumanos

=== WORD COUNT POR SLIDE ===
Slide 1: 9 palavras (título) ✓
Slide 2: 51 palavras ✓
Slide 3: 48 palavras ✓
Slide 4: 46 palavras ✓
Slide 5: 52 palavras ✓
Slide 6: 47 palavras ✓
Slide 7: CTA
```

## Quality Criteria

- [ ] Formato de carrossel identificado e justificado em 1 linha antes dos slides
- [ ] Slide 1 (capa) com título ≤ 20 palavras
- [ ] Todos os slides intermediários com 40-80 palavras (headline + supporting text)
- [ ] Accent keywords identificados em cada slide
- [ ] Background (light/dark/accent) especificado em cada slide
- [ ] Slide final com CTA específico e acionável
- [ ] Legenda com hook nos primeiros 125 chars funcionando sozinhos
- [ ] 5-15 hashtags entregues
- [ ] Word count verificado para cada slide

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Qualquer slide intermediário tem menos de 40 palavras sem instrução explícita do usuário para slides mais curtos
2. Slide 1 tem mais de 20 palavras no título
