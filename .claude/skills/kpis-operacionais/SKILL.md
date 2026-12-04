---
name: kpis-operacionais
description: Acesso a indicadores operacionais (SLA de atendimento, produtividade por base, tempo de resposta) da TechSAT. Use quando precisar consultar dados brutos de desempenho operacional por base ou equipe.
env:
  - name: KPIS_SOURCE
    label: "Fonte (ex: Google Sheets, BI interno)"
    secret: false
  - name: KPIS_API_URL
    label: "URL da API ou ID da planilha"
    secret: false
  - name: KPIS_API_KEY
    label: "API Key (se aplicável)"
    secret: true
---

# KPIs Operacionais — status: placeholder (sem integração real configurada)

Nenhuma fonte de dados operacionais real está conectada ainda. Não existe `KPIS_API_URL`/planilha automatizada nem credencial configurada em `.env`.

## O que fazer enquanto não há integração real

- Nunca invente número de SLA, tempo de resposta ou produtividade de uma base/equipe.
- Peça à usuária para fornecer a planilha/export com os dados brutos.
- Deixe claro que a análise é baseada no que foi fornecido manualmente.

## Quando a integração real for configurada

Preencher aqui, ao conectar uma fonte de dados real:
- Fonte (ex: planilha Google Sheets, sistema interno de gestão das bases, BI)
- `KPIS_API_URL` e método de autenticação, ou caminho/ID da planilha
- Variáveis de ambiente necessárias em `.env`
- Quais indicadores ficam disponíveis e sua granularidade (por base, por equipe, por período)

## Usado por

- `.claude/agents/analista-de-desempenho.md` — SLA, produtividade, metas operacionais
