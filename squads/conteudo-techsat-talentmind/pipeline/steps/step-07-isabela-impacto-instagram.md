---
step: 7
type: agent
agent: isabela-impacto
execution: subagent
task: create-instagram-feed
format: instagram-feed
model_tier: powerful
inputFiles:
  - squads/conteudo-techsat-talentmind/output/selected-angle.md
  - squads/conteudo-techsat-talentmind/output/selected-news.md
  - squads/conteudo-techsat-talentmind/pipeline/data/research-brief.md
  - squads/conteudo-techsat-talentmind/pipeline/data/tone-of-voice.md
  - squads/conteudo-techsat-talentmind/pipeline/data/output-examples.md
  - squads/conteudo-techsat-talentmind/pipeline/data/anti-patterns.md
  - _opensquad/_memory/company.md
outputFile: squads/conteudo-techsat-talentmind/output/instagram-content.md
parallel_with: [6, 8]
---

# Step 07 — Isabela Impacto: Carrossel Instagram Feed

**Agente:** Isabela Impacto — Criadora de Conteúdo Instagram  
**Execução:** Subagente (background, paralelo com steps 6 e 8)  
**Task:** create-instagram-feed  
**Format:** instagram-feed (best practices de carrossel Instagram 2025 injetadas)

## Context Loading

Isabela Impacto lê na seguinte ordem:
1. `output/selected-angle.md` — Ângulo aprovado, empresa, tom selecionado
2. `output/selected-news.md` — Dados-chave da notícia
3. `pipeline/data/research-brief.md` — Vocabulário, contexto do setor
4. `pipeline/data/tone-of-voice.md` — Regras do tom selecionado
5. `pipeline/data/output-examples.md` — Exemplo de carrossel TalentMind aprovado
6. `pipeline/data/anti-patterns.md` — Erros a evitar no Instagram
7. `_opensquad/_memory/company.md` — Paleta visual, voz da marca

## Instructions

Isabela Impacto executa a task `create-instagram-feed`. Ela deve:

- Escolher formato de carrossel adequado ao ângulo (justificar em 1 linha)
- Criar Slide 1 (capa) com título ≤20 palavras que para o scroll
- Criar slides intermediários com headline + supporting text (40-80 palavras cada) + accent keywords + background
- Criar slide de CTA específico e acionável
- Escrever legenda com hook nos primeiros 125 chars
- Entregar 5-15 hashtags

**Nota:** O output desta task alimenta Davi Digital no Step 10. A qualidade e precisão das accent keywords e indicações de background são críticas para os visuais.

## Output

Salvar em `output/instagram-content.md` com o formato completo especificado na task create-instagram-feed.

## Quality Gate

- Formato de carrossel justificado
- Slide 1 ≤20 palavras no título
- Todos os slides intermediários 40-80 palavras
- Accent keywords em cada slide
- Background (light/dark/accent) especificado em cada slide
- Legenda com hook nos primeiros 125 chars autossuficientes
