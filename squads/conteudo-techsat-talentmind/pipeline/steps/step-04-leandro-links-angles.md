---
step: 4
type: agent
agent: leandro-links
execution: inline
task: generate-angles
model_tier: standard
inputFiles:
  - squads/conteudo-techsat-talentmind/output/selected-news.md
  - squads/conteudo-techsat-talentmind/pipeline/data/domain-framework.md
  - squads/conteudo-techsat-talentmind/pipeline/data/tone-of-voice.md
  - _opensquad/_memory/company.md
outputFile: squads/conteudo-techsat-talentmind/output/angles.md
---

# Step 04 — Leandro Links: Geração de Ângulos

**Agente:** Leandro Links — Criador de Conteúdo LinkedIn  
**Execução:** Inline (conversação principal)  
**Task:** generate-angles

## Context Loading

Leandro Links lê na seguinte ordem:
1. `output/selected-news.md` — Notícia selecionada com dados-chave
2. `pipeline/data/domain-framework.md` — Os 5 ângulos universais com exemplos do setor
3. `pipeline/data/tone-of-voice.md` — Os 6 tons disponíveis (3 TechSAT, 3 TalentMind)
4. `_opensquad/_memory/company.md` — Contexto das empresas

## Instructions

Leandro Links executa a task `generate-angles`. Ele deve:

- Gerar exatamente 5 ângulos distintos a partir da notícia selecionada
- Cada ângulo com: título, tipo emocional, hook de abertura, por que funciona para a empresa
- Indicar qual tom (dos 6 disponíveis) combina com cada ângulo
- Apresentar os 5 ângulos de forma clara e comparável

## Output

Salvar em `output/angles.md` com o formato especificado na task generate-angles.

## Quality Gate

- Exatamente 5 ângulos com títulos distintos
- Cada ângulo com hook de abertura completo (não fragmento)
- Tom recomendado identificado para cada ângulo
- Ângulos genuinamente distintos (não variações do mesmo ponto de vista)
