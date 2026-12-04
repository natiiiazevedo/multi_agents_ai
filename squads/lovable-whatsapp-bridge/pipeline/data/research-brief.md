# Research Brief — Lovable ↔ WhatsApp Bridge

## Visão Geral do Domínio

Este squad automatiza o fluxo bidirecional de dados entre um app construído com Lovable (backend Supabase) e o WhatsApp. O foco é integração de sistemas via REST API, transformação de dados e envio/recebimento de mensagens WhatsApp de forma confiável e auditável.

---

## Lovable / Supabase

### Arquitetura
- Apps Lovable usam Supabase como banco de dados e backend padrão
- Supabase gera automaticamente APIs REST para todas as tabelas definidas no projeto
- Endpoint base: `https://{project-ref}.supabase.co/rest/v1/{tabela}`
- Supabase Edge Functions disponíveis para lógica customizada e webhooks

### Autenticação Supabase
- **anon key** — acesso público (respeitando Row Level Security). Seguro para leitura de dados não-sensíveis
- **service role key** — acesso administrativo (ignora RLS). NUNCA expor no frontend; usar apenas em contexto servidor
- Header de autenticação: `Authorization: Bearer {chave}` + `apikey: {chave}`

### Operações REST Supabase
| Operação | Método | Endpoint |
|----------|--------|----------|
| Listar registros | GET | `/rest/v1/{tabela}?select=*` |
| Filtrar registros | GET | `/rest/v1/{tabela}?campo=eq.{valor}` |
| Criar registro | POST | `/rest/v1/{tabela}` |
| Atualizar registro | PATCH | `/rest/v1/{tabela}?id=eq.{valor}` |
| Deletar registro | DELETE | `/rest/v1/{tabela}?id=eq.{valor}` |

### Boas Práticas Supabase
- Usar variáveis de ambiente para `SUPABASE_URL` e `SUPABASE_ANON_KEY`
- Definir Row Level Security (RLS) para proteger tabelas sensíveis
- Supabase Realtime disponível para eventos em tempo real (se necessário no futuro)
- Edge Functions para transformações complexas que não devem expor a service role key

---

## WhatsApp Business API

### Provedores Disponíveis

**Evolution API (open-source)**
- Node.js server que mantém sessão WhatsApp Web ativa
- Expõe REST API com autenticação por API key
- Suporte a múltiplas instâncias simultâneas
- Webhooks para notificação de mensagens recebidas em tempo real
- Vantagem: não requer verificação de negócio na Meta
- Traction: crescimento 6x em 2025, popular em automações no Brasil com n8n

**Z-API (provedor brasileiro)**
- API paga, foco em facilidade de uso
- Documentação em português
- Suporte via WhatsApp

**Meta WhatsApp Cloud API (oficial)**
- API oficial da Meta para WhatsApp Business
- Requer verificação de negócio
- Desde julho 2025: cobrança por mensagem entregue (não mais por conversa de 24h)
- Maior confiabilidade e conformidade
- Webhook oficial para receber mensagens

### Operações WhatsApp API (Evolution API / padrão)
| Operação | Método | Endpoint |
|----------|--------|----------|
| Enviar mensagem de texto | POST | `/message/sendText/{instance}` |
| Enviar mídia | POST | `/message/sendMedia/{instance}` |
| Listar mensagens recebidas | GET | `/chat/fetchMessages/{instance}` |
| Verificar status | GET | `/instance/connectionState/{instance}` |

### Headers WhatsApp API
```
Content-Type: application/json
apikey: {WHATSAPP_API_KEY}
```

### Formatação de Mensagens (WhatsApp Business B2B)
- **Limite:** 4096 chars total; 500 chars recomendado para mensagens curtas
- **Formatting:** `*negrito*`, `_itálico_`, `~tachado~` via Markdown nativo do WhatsApp
- **Greeting personalizado:** "Olá {{nome}}!" — aumento significativo de abertura
- **Estrutura:** Greeting → Hook de valor → Corpo (1-3 parágrafos) → CTA único → Assinatura + Opt-out
- **Tom TechSAT:** técnico-acessível, dados concretos, orientado a ação

---

## Padrões de Integração Bidirecional

### Fluxo App → WhatsApp
1. Ler dados do Supabase (GET REST API)
2. Transformar em mensagem WhatsApp formatada
3. Validar formato e segurança
4. Enviar via WhatsApp API (POST)
5. Registrar resultado (ID da mensagem, timestamp, status)

### Fluxo WhatsApp → App
1. Ler mensagens recebidas do WhatsApp (GET ou webhook)
2. Parsear conteúdo (extrair campos relevantes: remetente, texto, timestamp)
3. Mapear para schema da tabela Supabase de destino
4. Validar tipos e campos obrigatórios
5. Gravar no Supabase (POST REST API)
6. Registrar resultado (ID do record, timestamp)

### Segurança
- Todas as credenciais em variáveis de ambiente (nunca hardcoded ou em outputs)
- `SUPABASE_URL`, `SUPABASE_ANON_KEY` (ou `SUPABASE_SERVICE_ROLE_KEY` quando necessário)
- `WHATSAPP_API_URL`, `WHATSAPP_API_KEY`
- Row Level Security no Supabase para proteção adicional

---

## Contexto de Marca — TechSAT (para mensagens WhatsApp)

**Tom de voz:** Profissional, técnico-acessível, orientado a resultados
**Dados concretos:** Usar métricas reais quando disponíveis (ex: "23% acima do esperado")
**CTAs:** "Acesse o app", "Fale com um especialista", "Agende um diagnóstico"
**Opt-out:** "Responda PARAR para sair"
**Assinatura:** "— TechSAT" ou "— Equipe TechSAT"

Referência: investigação em `_investigations/techsat.autotrac/pattern-analysis.md`
