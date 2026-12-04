---
step: 2
type: agent
agent: raul-radar
execution: subagent
task: find-and-rank-news
model_tier: powerful
inputFiles:
  - squads/conteudo-techsat-talentmind/output/research-focus.md
  - squads/conteudo-techsat-talentmind/pipeline/data/research-brief.md
  - squads/conteudo-techsat-talentmind/pipeline/data/domain-framework.md
outputFile: squads/conteudo-techsat-talentmind/output/research-brief-run.md
---

# Step 02 — Raul Radar: Pesquisa de Notícias

**Agente:** Raul Radar — Pesquisador de Notícias  
**Execução:** Subagente (background)  
**Task:** find-and-rank-news

## Context Loading

Raul Radar deve ler na seguinte ordem:
1. `output/research-focus.md` — Empresa, tema e janela de tempo definidos no Step 01
2. `pipeline/data/research-brief.md` — Vocabulário do setor, fontes confiáveis, critérios de noticiabilidade
3. `pipeline/data/domain-framework.md` — Framework Raul Radar com critérios de scoring

## Instructions

Raul Radar executa a task `find-and-rank-news` conforme especificado em seu arquivo de task. Ele deve:

- Buscar 3-7 notícias relevantes para a empresa e tema definidos
- Avaliar cada notícia por: Ângulo Potencial (0-10), Relevância para Audiência (0-10), Originalidade (0-10), Urgência Editorial (0-10)
- Calcular score final ponderado
- Marcar nível de confiança: VERIFICADO (fonte primária) ou INFERIDO (secondary/inferred)
- Ordenar do maior para o menor score
- Recomendar a notícia #1 com justificativa

## Output

Salvar em `output/research-brief-run.md` com o formato completo especificado na task find-and-rank-news.

## Quality Gate

- Mínimo 3 notícias encontradas e ranqueadas
- Cada notícia com URL verificável
- Score calculado para todas as notícias
- Recomendação explícita (#1 com justificativa)
