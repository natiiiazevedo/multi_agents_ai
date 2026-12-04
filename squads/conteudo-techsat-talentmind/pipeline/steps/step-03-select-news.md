---
step: 3
type: checkpoint
title: "Select News"
inputFile: squads/conteudo-techsat-talentmind/output/research-brief-run.md
outputFile: squads/conteudo-techsat-talentmind/output/selected-news.md
---

# Step 03 — Seleção da Notícia

Raul Radar apresentou as notícias ranqueadas. Agora o usuário escolhe qual seguirá para produção de conteúdo.

## Apresentação

Exibir o ranking completo de `output/research-brief-run.md` com:
- Número, título, fonte, score, ângulo potencial
- Recomendação de Raul Radar destacada

## Checkpoint Question

**Qual notícia seguirá para produção de conteúdo?**

- Opções: Notícia #1 (recomendada), Notícia #2, Notícia #3... ou "Pesquisar mais"
- O usuário pode também pedir ajustes: "buscar mais sobre X", "trocar empresa de foco"

## Output

Salvar em `output/selected-news.md`:

```
NOTÍCIA SELECIONADA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Título: [título completo]
Fonte: [veículo]
URL: [link]
Score Raul Radar: [X/10]
Empresa-alvo: [TechSAT / TalentMind]
Resumo: [2-3 frases com os dados principais]
Dados-chave: [estatísticas, números, citações relevantes]
Selecionada pelo usuário em: [YYYY-MM-DD HH:MM]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
