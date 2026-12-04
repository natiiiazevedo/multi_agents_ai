---
task: "Find and Rank News"
order: 1
input: |
  - research_focus: Tema e período solicitados pelo usuário (de research-focus.md)
output: |
  - research_brief_run: Brief estruturado com 3-7 notícias ranqueadas, fontes, confidence levels e potencial de ângulo por notícia
---

# Find and Rank News

Raul Radar pesquisa as notícias mais relevantes para TechSAT (logística, frotas, telemetria, ANTT, segurança de carga) e/ou TalentMind (RH, people analytics, mercado de trabalho, inteligência de pessoas) no período solicitado. Classifica por relevância e potencial de conteúdo. Entrega um brief estruturado pronto para o criador escolher a notícia que vai virar conteúdo.

## Process

1. **Ler research-focus.md:** Identificar o tema específico (ex: "roubo de carga", "people analytics", "tendências de frotas") e o período de tempo solicitado (24h, 7 dias, 30 dias, evergreen).

2. **Planejar as buscas:** Mapear 3-5 queries de pesquisa cobrindo: notícias recentes do tema, relatórios setoriais, dados de órgãos oficiais (ANTT, SHRM, ABAG, IBGE). Para TechSAT: usar termos como "rastreamento frotas", "roubo carga Brasil", "telemetria veicular", "logística transporte". Para TalentMind: usar "people analytics", "RH data-driven", "recrutamento inteligência artificial", "retenção de talentos".

3. **Executar buscas com WebSearch:** Lançar buscas priorizando fontes primárias. Para cada resultado relevante, usar WebFetch para extrair o conteúdo completo (título, data, fonte, dado principal). Confirmar datas — descartar conteúdo fora do período solicitado.

4. **Verificar e classificar:** Para cada notícia candidata, verificar: (a) data dentro do período, (b) fonte confiável (primária ou secundária rastreável), (c) relevância para TechSAT ou TalentMind, (d) potencial de ângulo. Atribuir Score 1-5. Selecionar as 3-7 melhores.

5. **Montar o research brief de execução:** Estruturar cada notícia com todos os campos obrigatórios. Adicionar seção de Gaps documentando o que não foi encontrado.

## Output Format

```yaml
RESEARCH BRIEF — EXECUÇÃO
Tema pesquisado: [Tema do research-focus.md]
Período: [Período solicitado]
Data de pesquisa: [YYYY-MM-DD]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTÍCIAS RANQUEADAS

#1 (Score: 5/5)
Título: [Título original da notícia]
Fonte: [Nome da publicação/órgão]
URL: [URL completa e acessível]
Data de publicação: [YYYY-MM-DD]
Acessado em: [YYYY-MM-DD]
Relevante para: TechSAT / TalentMind
Resumo: [2-3 frases descrevendo o fato central e por que é relevante]
Dado principal: [O número ou fato mais impactante da notícia]
Confidence: HIGH / MEDIUM / LOW + justificativa
Potencial de ângulo: Medo | Oportunidade | Educacional | Contrário | Inspiracional

#2 (Score: X/5)
[idem]

...

FONTES CONSULTADAS
| # | Fonte                | Tipo      | Relevância |
|---|----------------------|-----------|------------|
| 1 | [nome]               | Primária  | Alta       |
| 2 | [nome]               | Secundária| Média      |

GAPS IDENTIFICADOS
- [O que não foi encontrado e por quê]
- [Limitação de acesso ou disponibilidade de dados]
```

## Output Example

```
RESEARCH BRIEF — EXECUÇÃO
Tema pesquisado: Segurança de carga e roubo de frotas Brasil
Período: Últimos 7 dias
Data de pesquisa: 2026-05-07
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTÍCIAS RANQUEADAS

#1 (Score: 5/5)
Título: Roubos de carga no Brasil somam R$1,3 bilhão em 2024, maior alta em 5 anos
Fonte: NTC&Logística (Associação Nacional do Transporte de Carga)
URL: https://ntc.org.br/noticias/roubos-carga-2024-recorde
Data de publicação: 2026-05-03
Acessado em: 2026-05-07
Relevante para: TechSAT
Resumo: O relatório anual da NTC aponta R$1,3 bilhão em perdas por roubo de carga em 2024, crescimento de 18% em relação a 2023. O dado detalha os corredores com maior incidência (BR-116 e BR-101) e os produtos mais visados (eletrônicos, cigarros, alimentos).
Dado principal: R$1,3 bilhão em perdas — crescimento de 18% vs 2023
Confidence: HIGH — fonte primária, relatório oficial da NTC, publicado na última semana
Potencial de ângulo: Medo (loss aversion) | Oportunidade (diferencial competitivo para frotas monitoradas)

#2 (Score: 4/5)
Título: ANTT intensifica fiscalização de tacógrafos em 2026 — frotas sem conformidade terão multa dobrada
Fonte: ANTT (Agência Nacional de Transportes Terrestres)
URL: https://www.antt.gov.br/noticias/fiscalizacao-tacografos-2026
Data de publicação: 2026-05-01
Acessado em: 2026-05-07
Relevante para: TechSAT
Resumo: Resolução publicada pela ANTT em maio de 2026 dobra as multas por tacógrafo fora de conformidade e exige integração com sistema de monitoramento em tempo real para frotas acima de 10 veículos.
Dado principal: Multa dobrada + obrigatoriedade de monitoramento para frotas 10+ veículos
Confidence: HIGH — fonte primária, resolução publicada no DOU
Potencial de ângulo: Medo (compliance) | Oportunidade (diferencial para quem já tem sistema)

#3 (Score: 3/5)
Título: Startups de people analytics captam R$420 milhões em 2025 no Brasil
Fonte: Distrito (relatório de inovação em RH)
URL: https://distrito.me/reports/hrtech-brazil-2025
Data de publicação: 2026-04-28
Acessado em: 2026-05-07
Relevante para: TalentMind
Resumo: Relatório mostra crescimento de 67% no investimento em HRTechs no Brasil em 2025. People analytics lidera como categoria com maior número de novas empresas e rounds de captação.
Dado principal: R$420 milhões investidos em HRTechs no Brasil em 2025
Confidence: MEDIUM — fonte confiável, mas data ligeiramente fora do período de 7 dias solicitado
Potencial de ângulo: Oportunidade | Educacional | Inspiracional

FONTES CONSULTADAS
| # | Fonte                | Tipo      | Relevância |
|---|----------------------|-----------|------------|
| 1 | NTC&Logística        | Primária  | Alta       |
| 2 | ANTT                 | Primária  | Alta       |
| 3 | Distrito             | Secundária| Média      |
| 4 | ABAG                 | Primária  | Baixa      |

GAPS IDENTIFICADOS
- Dados específicos de roubo de carga no RS e SC não encontrados — relatório NTC agrega por BR, não por estado
- Dados de adoção de telemetria por porte de frota (PMEs vs. grandes operadores) não disponíveis publicamente
```

## Quality Criteria

- [ ] Mínimo de 3, máximo de 7 notícias no brief
- [ ] Todas as notícias publicadas dentro do período solicitado (exceções marcadas claramente como "contexto histórico")
- [ ] URL acessível e anotada para cada notícia
- [ ] Confidence level com justificativa para cada notícia
- [ ] Score 1-5 com justificativa de uma linha para cada notícia
- [ ] Potencial de ângulo identificado para cada notícia
- [ ] Seção de Gaps presente

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. O brief contém notícia com data fora do período solicitado sem marcação explícita como "contexto histórico"
2. Qualquer notícia inclui URL inválida ou inacessível no momento da pesquisa
