# Output Examples — Lovable ↔ WhatsApp Bridge

## Exemplo 1: App → WhatsApp (Alerta de frota)

### Configuração do Fluxo

```
Direção: App → WhatsApp
Tabela Supabase: frotas_alertas
Filtro: status = 'pendente'
Destino: +5551999887766
```

### Payload Preparado por Fábio Fluxo

```json
{
  "fonte": "supabase",
  "tabela": "frotas_alertas",
  "registros_lidos": 1,
  "registro": {
    "id": 142,
    "veiculo": "Truck-07",
    "placa": "ABC-1234",
    "alerta_tipo": "consumo_elevado",
    "desvio_percentual": 23,
    "periodo": "semana atual",
    "responsavel": "Carlos Oliveira"
  },
  "payload_whatsapp": {
    "numero": "+5551999887766",
    "texto": "Olá Carlos! 🚛\n\n*Alerta de frota:* Veículo Truck-07 (ABC-1234) com consumo 23% acima do esperado nesta semana.\n\nAcesse o app para ver o relatório detalhado e abrir uma ordem de verificação.\n— TechSAT\n\nResponda PARAR para sair."
  }
}
```

### Validação de Vera Validadora

```
==============================
 VALIDAÇÃO: APROVAR
==============================

Payload: App → WhatsApp (alerta de frota)
Revisão: 1 de 3

TABELA DE PONTUAÇÃO
| Critério                  | Nota   | Resumo                                                  |
|---------------------------|--------|---------------------------------------------------------|
| Campos obrigatórios       | 10/10  | número, texto presentes e não nulos                     |
| Segurança                 | 10/10  | Nenhuma credencial exposta                              |
| Tamanho da mensagem       |  9/10  | 198 chars — bem dentro do limite de 500                 |
| Greeting personalizado    | 10/10  | "Olá Carlos!" com nome real do responsável              |
| CTA único                 | 10/10  | Uma única ação: "Acesse o app"                          |
| Tom de marca (TechSAT)    |  9/10  | Técnico-direto com dado concreto (23%)                  |
| Opt-out                   | 10/10  | "Responda PARAR para sair" presente                     |
MÉDIA: 9.7/10

Strength: Dado concreto (23% de desvio) torna a mensagem imediatamente acionável.
Strength: Formato compacto, dentro do limite recomendado com espaço confortável.

VEREDICTO: APROVAR — payload pronto para execução.
```

### Resultado da Execução

```
==============================
 EXECUÇÃO: SUCESSO
==============================

Direção: App → WhatsApp
Destino: +5551999887766
Timestamp: 2026-06-02T14:32:07Z

Resposta da API WhatsApp:
  Status: 200 OK
  Message ID: 3EB0B0F1C5A42D9E7F12
  Status de entrega: SENT

Record Supabase atualizado:
  Tabela: frotas_alertas
  ID: 142
  Campo 'status' → 'enviado'
  Campo 'enviado_em' → '2026-06-02T14:32:07Z'

OPERAÇÃO COMPLETA.
```

---

## Exemplo 2: WhatsApp → App (Solicitação de manutenção)

### Configuração do Fluxo

```
Direção: WhatsApp → App
Fonte: mensagens WhatsApp recentes (últimas 10)
Tabela Supabase destino: solicitacoes
Filtro de novas mensagens: após última execução
```

### Payload Preparado por Fábio Fluxo

```json
{
  "fonte": "whatsapp",
  "mensagens_lidas": 3,
  "mensagens_novas": 1,
  "mensagem": {
    "from": "+5551999554433",
    "text": "Olá, preciso de manutenção no Truck-03. O motor está fazendo barulho estranho.",
    "timestamp": "2026-06-02T10:28:00Z"
  },
  "payload_supabase": {
    "tabela": "solicitacoes",
    "record": {
      "telefone": "+5551999554433",
      "descricao": "Preciso de manutenção no Truck-03. O motor está fazendo barulho estranho.",
      "veiculo_mencionado": "Truck-03",
      "tipo": "manutencao",
      "status": "pendente",
      "canal": "whatsapp",
      "recebido_em": "2026-06-02T10:28:00Z"
    }
  }
}
```

### Validação de Vera Validadora

```
==============================
 VALIDAÇÃO: APROVAR COM RESSALVAS
==============================

Payload: WhatsApp → Supabase (solicitação de manutenção)
Revisão: 1 de 3

TABELA DE PONTUAÇÃO
| Critério                  | Nota   | Resumo                                                    |
|---------------------------|--------|-----------------------------------------------------------|
| Campos obrigatórios       | 10/10  | telefone, descricao, recebido_em presentes e não nulos   |
| Segurança                 | 10/10  | Nenhuma credencial exposta                               |
| Formato do telefone       | 10/10  | +5551999554433 em formato internacional válido           |
| Formato do timestamp      | 10/10  | ISO 8601 correto                                         |
| Schema da tabela          |  7/10  | Campos corretos; campo 'veiculo_mencionado' é extra       |
| Deduplicação              |  8/10  | Nenhuma duplicata óbvia detectada                        |
MÉDIA: 9.2/10

Strength: Extração do veículo mencionado ("Truck-03") é um bom enriquecimento dos dados.
Suggestion (non-blocking): O campo 'veiculo_mencionado' pode não estar no schema da tabela
'solicitacoes'. Confirme com a estrutura do Supabase antes de inserir — se não existir, remover
do payload para evitar erro 400 na API.

VEREDICTO: APROVAR COM RESSALVAS — 1 sugestão não bloqueante. Payload pode ser executado.
```

### Resultado da Execução

```
==============================
 EXECUÇÃO: SUCESSO
==============================

Direção: WhatsApp → Supabase
Tabela: solicitacoes
Timestamp: 2026-06-02T10:35:42Z

Resposta da API Supabase:
  Status: 201 Created
  Record ID: 89
  Dados inseridos: { telefone, descricao, tipo, status, canal, recebido_em }
  Nota: campo 'veiculo_mencionado' removido (não presente no schema)

OPERAÇÃO COMPLETA.
```
