---
name: erp-estoque
description: Acesso a controle de estoque/inventário real (equipamentos de rastreamento, peças, acessórios) da TechSAT. Use quando precisar consultar quantidade em estoque, equipamento disponível para instalação, ou histórico de movimentação de inventário.
env:
  - name: ESTOQUE_SYSTEM
    label: "Sistema (ex: Bling, Tiny ERP, módulo de estoque do ERP financeiro)"
    secret: false
  - name: ESTOQUE_API_URL
    label: "URL da API"
    secret: false
  - name: ESTOQUE_API_KEY
    label: "API Key"
    secret: true
---

# ERP de Estoque — status: placeholder (sem integração real configurada)

Nenhum sistema de controle de estoque real está conectado ainda. Não existe `ESTOQUE_API_URL` nem credencial configurada em `.env`.

## O que fazer enquanto não há integração real

- Nunca invente quantidade em estoque, equipamento disponível ou histórico de movimentação.
- Peça à usuária para fornecer a planilha/export ou print do sistema de estoque atual.
- Deixe claro que a resposta é baseada no que foi fornecido manualmente, não numa consulta automática ao estoque real.

## Quando a integração real for configurada

Preencher aqui, ao conectar um sistema real:
- Nome do sistema e se é o mesmo ERP financeiro (módulo de estoque) ou um sistema separado
- `ESTOQUE_API_URL` e método de autenticação
- Variáveis de ambiente necessárias em `.env` (ex: `ESTOQUE_API_KEY`)
- Endpoints relevantes: consultar quantidade por SKU/equipamento, histórico de entrada/saída, alertas de estoque baixo

## Usado por

- Nenhum agente referencia esta skill ainda — adicionar ao `customer-success.md` ou a um futuro agente de logística/operações quando a integração real existir.
