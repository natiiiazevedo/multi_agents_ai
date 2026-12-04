---
step: 6
type: agent
agent: leandro-links
execution: subagent
task: create-linkedin-post
format: linkedin-post
model_tier: powerful
inputFiles:
  - squads/conteudo-techsat-talentmind/output/selected-angle.md
  - squads/conteudo-techsat-talentmind/output/selected-news.md
  - squads/conteudo-techsat-talentmind/pipeline/data/research-brief.md
  - squads/conteudo-techsat-talentmind/pipeline/data/tone-of-voice.md
  - squads/conteudo-techsat-talentmind/pipeline/data/output-examples.md
  - squads/conteudo-techsat-talentmind/pipeline/data/anti-patterns.md
  - _opensquad/_memory/company.md
outputFile: squads/conteudo-techsat-talentmind/output/linkedin-content.md
---

# Step 06 — Leandro Links: Post LinkedIn

**Agente:** Leandro Links — Criador de Conteúdo LinkedIn  
**Execução:** Subagente (background)  
**Task:** create-linkedin-post  
**Format:** linkedin-post (best practices de algoritmo LinkedIn 2025 injetadas)

## Context Loading

Leandro Links lê na seguinte ordem:
1. `output/selected-angle.md` — Ângulo aprovado, tom selecionado, empresa, formatos desta rodada
2. `output/selected-news.md` — Dados-chave da notícia (estatísticas, fontes)
3. `pipeline/data/research-brief.md` — Vocabulário do setor, contexto B2B
4. `pipeline/data/tone-of-voice.md` — Regras detalhadas do tom selecionado
5. `pipeline/data/output-examples.md` — Exemplos de post LinkedIn aprovados
6. `pipeline/data/anti-patterns.md` — Erros a evitar no LinkedIn
7. `_opensquad/_memory/company.md` — Tom de voz, audiência e posicionamento da empresa

## Instructions

Leandro Links executa a task `create-linkedin-post`. Ele deve:

- Usar exatamente o ângulo e o hook aprovados no Step 05
- Aplicar o tom selecionado com fidelidade
- Estruturar: hook de abertura (3 linhas máx) → setup → corpo com insights → CTA
- Hashtags no final (≤5, última linha)
- Sem links no corpo (LinkedIn penaliza)
- Total ≤3.000 chars

## Output

Salvar em `output/linkedin-content.md` com o formato completo especificado na task create-linkedin-post.

## Quality Gate

- Hook abre sem contexto prévio (funciona para não-seguidores)
- Tom consistente do início ao fim (sem mistura de tons)
- ≤5 hashtags na última linha
- Nenhum link no corpo do texto
- CTA específico e único
