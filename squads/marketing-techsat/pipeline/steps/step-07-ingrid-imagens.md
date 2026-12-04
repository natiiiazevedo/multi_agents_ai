---
step: "07"
type: agent
agent: ingrid-imagens
execution: subagent
task: tasks/create-instagram-feed.md
model_tier: powerful
inputFiles:
  - squads/marketing-techsat/output/campaign-strategy.md
  - squads/marketing-techsat/output/angle-selection.md
  - squads/marketing-techsat/pipeline/data/tone-of-voice.md
  - squads/marketing-techsat/pipeline/data/research-brief.md
outputFile: squads/marketing-techsat/output/instagram-content.md
---

# Step 07 — Ingrid Imagens: Instagram Feed + Stories

Ingrid Imagens cria o conteúdo completo de Instagram em paralelo com Eduardo (Step 04), Wanda (Step 05) e Lucas (Step 06). Este step roda como subagente em background e gera tanto o carrossel de Feed quanto a sequência de Stories em um único output. O output alimenta a revisão de Renata no Step 09.

## Context Loading

Carregar antes de iniciar:
1. `squads/marketing-techsat/output/campaign-strategy.md` — Big Idea e dados visuais recomendados
2. `squads/marketing-techsat/output/angle-selection.md` — ângulo aprovado + CTA para Instagram
3. `squads/marketing-techsat/pipeline/data/tone-of-voice.md` — Tom 1 ou Tom 5
4. `squads/marketing-techsat/pipeline/data/research-brief.md` — dados do setor para slides

## Instructions

Ativar persona da agente Ingrid Imagens conforme definido em `agents/ingrid-imagens.agent.md`.

### Process

1. **Executar task `create-instagram-feed.md` (ordem 1)**:
   - Confirmar o ângulo do `angle-selection.md`
   - Escolher o formato de carrossel (Problema→Solução, Listicle, Mito vs Realidade, ou Antes×Depois) com base no ângulo
   - Criar Slide 1 (capa — máx. 20 palavras, para o scroll)
   - Criar Slides 2-N (cada um: headline + suporte, 40-80 palavras, notas de design)
   - Criar Slide CTA final (ação específica rastreável)
   - Escrever caption (hook de 125 chars + corpo + pergunta + hashtags)
   Total: 8-12 slides.

2. **Executar task `create-instagram-stories.md` (ordem 2)**:
   - Criar 4-6 frames que COMPLEMENTAM o carrossel (não repetem)
   - Garantir pelo menos 1 frame interativo (poll, quiz ou slider)
   - CTA do último frame diferente do CTA do carrossel
   - Máximo 20 palavras por frame

3. **Salvar ambos os outputs** em `output/instagram-content.md` em seções separadas:
   - Seção 1: `## Instagram Feed — Carrossel`
   - Seção 2: `## Instagram Stories — Sequência`

## Output Format

Arquivo único com 2 seções:

```markdown
## Instagram Feed — Carrossel

=== FORMATO ESCOLHIDO ===
[formato + justificativa]

=== SLIDES ===
--- Slide 1 (CAPA) ---
Headline: [máx. 20 palavras]
...

[slides 2-N]

--- Slide [N] (CTA) ---
...

=== CAPTION ===
[125 char hook]

[corpo]

[pergunta + CTA]

#hashtags

---

## Instagram Stories — Sequência

=== ARCO DA SEQUÊNCIA ===
[total de frames + estrutura + objetivo]

=== FRAMES ===
--- Frame 1 (Opener) ---
Texto: [máx. 20 palavras]
Elemento interativo: [...]
Notas de design: [...]

[frames 2-5]
```

## Output Example

```markdown
## Instagram Feed — Carrossel

=== FORMATO ESCOLHIDO ===
Formato: Problema → Diagnóstico → Solução
Justificativa: Ângulo A (medo de perda) — expõe o problema invisível, mostra como detectar, posiciona TechSAT como solução. Formato ideal para conteúdo que será salvo.

=== SLIDES ===
--- Slide 1 (CAPA) ---
Headline: Sua frota está desperdiçando combustível toda semana — e você provavelmente não sabe
Subtítulo: 8 sinais de ineficiência invisível na sua operação
Notas de design: Background azul escuro TechSAT, texto em branco bold, accent yellow em "toda semana".

--- Slide 2 ---
Headline: O problema tem nome: desvio de rota não monitorado
Texto de suporte: Sem telemetria, cada motorista escolhe a rota que conhece — não a mais eficiente. Em uma frota de 30 veículos, 2-5% a mais em km por viagem. Parece pouco. Não é.
Accent keywords: "desvio de rota", "2-5%"

--- Slide 8 (CTA) ---
Headline: Comenta CALCULAR que eu te mando uma análise gratuita da sua frota
Texto de suporte: Análise específica para frotas do RS/SC. Sem compromisso. Resposta em 24h.
Notas de design: Background azul TechSAT escuro, "CALCULAR" em accent yellow.

=== CAPTION ===
Sua frota está desperdiçando combustível toda semana — e os sinais estão lá se você souber onde olhar 👇

8 sinais que identificamos em frotas do RS e SC ao longo de 20+ anos de operação.

O mais curioso: a maioria dos gestores já suspeitava de 1-2 desses sinais. Sem rastreamento, eram só suspeitas.

Você reconhece algum na sua frota?

Comenta CALCULAR para receber uma análise gratuita 👇

#gestaodefrotas #rastreamentoveicular #telemetria #frotas #combustivel #logistica #transportadores #RioGrandeDoSul #SantaCatarina #roteirizacao

---

## Instagram Stories — Sequência

=== ARCO DA SEQUÊNCIA ===
Total de frames: 5
Estrutura: Opener → Poll → Reveal → Prova Social → CTA para feed

=== FRAMES ===
--- Frame 1 (Opener) ---
Texto: Você sabe quanto sua frota desperdiça em rotas ineficientes? 🚛
Elemento interativo: Nenhum
Notas de design: Background azul escuro TechSAT, texto bold branco.

--- Frame 3 (Interativo) ---
Texto: Sua frota usa telemetria de rota atualmente?
Elemento interativo: Poll
  → Opção A: ✅ Sim, monitoramos
  → Opção B: ❌ Ainda não
Notas de design: Poll centralizado, GPS sticker no canto superior.
```

## Veto Conditions

1. Slide de capa com mais de 20 palavras — não para o scroll no feed mobile
2. Stories sem elemento interativo — perde prioridade no algoritmo e o principal benefício do formato

## Quality Criteria

- [ ] Feed: 8-12 slides entregues
- [ ] Slide 1 (capa): máx. 20 palavras
- [ ] Slides: 40-80 palavras por slide
- [ ] Slide CTA: ação específica rastreável
- [ ] Caption: primeiros 125 chars funcionam como hook
- [ ] 5-15 hashtags
- [ ] Stories: 4-6 frames com arco narrativo
- [ ] Stories: pelo menos 1 elemento interativo
- [ ] Stories: CTA diferente do carrossel
