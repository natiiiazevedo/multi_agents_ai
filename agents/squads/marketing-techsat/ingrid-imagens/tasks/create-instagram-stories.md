---
task: "Create Instagram Stories"
order: 2
input: |
  - campaign_strategy: Ângulo e Big Idea da campanha (lido do feed já criado)
  - instagram_feed: Carrossel criado na task anterior (para criar Stories complementares)
  - tone_of_voice: Tom 1 ou Tom 2 para Stories de conversão
output: |
  - instagram_stories: Sequência de 4-6 frames com texto, elementos interativos e orientações de design
---

# Create Instagram Stories

Ingrid Imagens cria a sequência de Instagram Stories complementar ao carrossel de feed já produzido. Stories têm função diferente: engajamento de seguidores existentes, direcionamento para o feed, e geração de respostas via elementos interativos. A entrega inclui 4-6 frames com texto completo, tipo de elemento interativo por frame, e orientações de design.

## Process

1. **Ler o carrossel de feed já criado** (`output/instagram-content.md`, seção Feed): entender o tema, ângulo e CTA do carrossel. Os Stories devem complementar — não repetir — o conteúdo do carrossel.

2. **Definir o arco narrativo da sequência**: Stories têm 24h de vida e devem criar urgência ou curiosidade imediata. Estrutura padrão de 5 frames:
   - Frame 1 (Opener): hook que prende nos primeiros 3 segundos
   - Frame 2 (Contexto): dado ou situação que cria relevância
   - Frame 3 (Interativo): elemento que pede resposta do seguidor (poll, quiz, pergunta)
   - Frame 4 (Reveal/Resultado): continuidade do frame interativo ou aprofundamento
   - Frame 5 (CTA): direcionamento para ação (ver carrossel, responder no DM, comentar)
   
   Para sequências de 4 frames: combinar Contexto + Interativo em 1 frame. Para 6 frames: adicionar um frame extra de "prova social" ou "depoimento".

3. **Criar cada frame** com:
   - Texto principal: máximo 15-20 palavras por frame (Stories são lidas em 3-5 segundos)
   - Tipo de elemento interativo (quando aplicável): Poll, Quiz, Slider de emoji, Caixa de perguntas, ou Contagem regressiva
   - Pergunta ou opção do elemento interativo (texto exato)
   - Notas de design: background, stickers sugeridos, orientação de vídeo vs. estático

4. **Garantir 1 frame interativo mínimo**: o algoritmo do Instagram Stories prioriza sequências que geram respostas. Poll é o mais simples; Quiz funciona para conteúdo educativo.

5. **Verificar coerência com o carrossel**: o CTA do último frame deve direcionar para o carrossel de feed ou para uma ação complementar — não duplicar o CTA do carrossel.

## Output Format

```
=== ARCO DA SEQUÊNCIA ===
Total de frames: [4 / 5 / 6]
Estrutura: [Opener → Contexto → Interativo → Reveal → CTA]
Objetivo: [Engajamento de seguidores / Direcionamento para feed / Geração de DMs]

=== FRAMES ===

--- Frame 1 (Opener) ---
Texto: [máx. 15-20 palavras]
Elemento interativo: Nenhum
Notas de design: [background, estilo, animação se aplicável]

--- Frame 2 (Contexto) ---
Texto: [máx. 15-20 palavras]
Elemento interativo: Nenhum / [tipo]
Notas de design: [...]

--- Frame 3 (Interativo) ---
Texto: [máx. 15-20 palavras — pergunta ou setup do interativo]
Elemento interativo: [Poll / Quiz / Slider / Caixa de perguntas]
  → Opção A: [texto]
  → Opção B: [texto]
  (ou pergunta exata para caixa de perguntas)
Notas de design: [...]

--- Frame 4 (Reveal) ---
Texto: [reveal da resposta certa ou dado complementar]
Elemento interativo: Nenhum
Notas de design: [...]

--- Frame 5 (CTA) ---
Texto: [CTA claro e específico]
Elemento interativo: [Link de swipe up / sticker de link / nenhum]
Notas de design: [...]
```

## Output Example

```
=== ARCO DA SEQUÊNCIA ===
Total de frames: 5
Estrutura: Opener → Dado + Poll → Reveal → Prova Social → CTA para feed
Objetivo: Engajamento de seguidores existentes + direcionamento para o carrossel

=== FRAMES ===

--- Frame 1 (Opener) ---
Texto: Você sabe quanto a sua frota desperdiça em rotas ineficientes? 🚛
Elemento interativo: Nenhum
Notas de design: Background azul escuro TechSAT, texto em branco bold, emoji de caminhão estilizado. Animação de texto "entrada da esquerda" (Stories nativo). Mostrar por 5s antes de cortar para próximo.

--- Frame 2 (Poll) ---
Texto: Sua frota usa telemetria de rota atualmente?
Elemento interativo: Poll
  → Opção A: ✅ Sim, monitoramos
  → Opção B: ❌ Ainda não
Notas de design: Background com gradiente azul/branco suave. Poll centralizado. Texto da pergunta acima do poll em negrito. Sticker de localização (GPS pin) no canto superior direito.

--- Frame 3 (Reveal) ---
Texto: 68% dos gestores que respondem "ainda não" descobrem ineficiências nos primeiros 30 dias de monitoramento
Elemento interativo: Nenhum
Notas de design: Background branco/claro. "68%" em destaque grande (2x tamanho normal), accent color amarelo. Resto do texto menor abaixo. Ícone de gráfico de pizza parcial.

--- Frame 4 (Prova Social) ---
Texto: "Em 2 semanas identificamos R$ 1.200 de economia mensal. A análise foi gratuita." — Cliente TechSAT, Novo Hamburgo/RS
Elemento interativo: Slider de emoji
  → Emoji: 🚀  (deslize se isso te interessa)
Notas de design: Background levemente diferente (cinza claro) para indicar mudança de voz. Aspas em destaque. Nome da cidade em accent. Slider de emoji embaixo do depoimento.

--- Frame 5 (CTA) ---
Texto: Ver os 8 sinais de ineficiência no feed ⬆️
Elemento interativo: Sticker de link → direciona para o carrossel fixado
Notas de design: Background azul TechSAT. "Ver no feed" com seta apontando para cima (Stories direciona para feed assim). Logo TechSAT visível. CTA "CALCULAR" em texto menor abaixo: "Comenta CALCULAR no post para análise gratuita".

=== NOTAS ===
Complementa: Carrossel "8 sinais de ineficiência invisível"
KPI esperado: Taxa de resposta do poll (sinaliza interesse qualificado) + cliques no sticker de link para o feed
Frequência recomendada: Postar Stories 30-60 minutos após publicar o carrossel de feed — aproveita pico de alcance inicial
```

## Quality Criteria

- [ ] 4-6 frames no total (não menos, não mais)
- [ ] Máximo 20 palavras por frame de texto principal
- [ ] Pelo menos 1 elemento interativo (poll, quiz, slider ou caixa de perguntas)
- [ ] Arco narrativo definido e seguido
- [ ] Stories complementam o carrossel de feed — não repetem o mesmo conteúdo
- [ ] CTA do último frame direciona para uma ação diferente do CTA do carrossel
- [ ] Notas de design em todos os frames

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Nenhum elemento interativo na sequência — Stories sem interação perdem prioridade no algoritmo e desperdiçam o formato
2. Stories repetem o conteúdo do carrossel frame a frame — sem valor adicional para seguidores que já viram o post
