# Domain Framework — Integração Bidirecional Lovable ↔ WhatsApp

## Visão Geral

Este framework define o processo operacional para executar integrações bidirecionais entre o app Lovable (Supabase) e o WhatsApp. A estrutura é modular: cada direção de fluxo segue a mesma metodologia de 6 etapas, com validação antes de qualquer operação de escrita.

---

## Framework de 6 Etapas

### Etapa 1: Configuração do Fluxo
- Definir direção: `app→whatsapp` ou `whatsapp→app`
- Identificar fonte: tabela Supabase + filtros OU mensagens WhatsApp recentes
- Identificar destino: número/grupo WhatsApp OU tabela Supabase
- Carregar variáveis de ambiente: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `WHATSAPP_API_URL`, `WHATSAPP_API_KEY`
- Verificar conectividade: testar endpoint de saúde de cada API antes de prosseguir

### Etapa 2: Leitura da Fonte
**App → WhatsApp:**
- Construir query Supabase: `GET /rest/v1/{tabela}?select=*&{filtros}`
- Validar resposta: status 200, array não vazio, campos esperados presentes
- Registrar: quantos registros foram lidos e de qual tabela

**WhatsApp → App:**
- Listar mensagens recentes: `GET /chat/fetchMessages/{instance}?count={n}`
- Filtrar mensagens novas (timestamp > última execução)
- Validar: mensagens têm campo `from`, `message.conversation`, `messageTimestamp`

### Etapa 3: Transformação de Dados
**App → WhatsApp:**
- Mapear campos do record Supabase para variáveis da mensagem WhatsApp
- Aplicar template de mensagem com dados reais substituídos
- Formatar com Markdown WhatsApp: `*negrito*` para dados importantes
- Truncar se necessário para respeitar limite de 500 chars

**WhatsApp → App:**
- Extrair campos: `from` → `telefone`, `message.conversation` → `descricao`, `messageTimestamp` → `recebido_em`
- Converter tipos: timestamp Unix → ISO 8601, texto → string sanitizada
- Construir objeto JSON no schema da tabela Supabase de destino

### Etapa 4: Validação (Vera Validadora)
- Verificar todos os campos obrigatórios presentes e não nulos
- Verificar ausência de credenciais no payload
- Para mensagens WhatsApp: verificar formato, tamanho, greeting, CTA único
- Para records Supabase: verificar tipos de dados e campos obrigatórios
- Emitir veredicto: APROVAR / REJEITAR / APROVAR COM RESSALVAS

### Etapa 5: Confirmação do Usuário (Checkpoint)
- Apresentar payload completo ao usuário
- Mostrar veredicto de Vera e observações
- Aguardar aprovação explícita antes de executar

### Etapa 6: Execução
**App → WhatsApp:**
- POST `/message/sendText/{instance}` com payload aprovado
- Registrar: messageId retornado, status, timestamp de envio

**WhatsApp → App:**
- POST `/rest/v1/{tabela}` com record aprovado
- Registrar: id retornado, status 201, timestamp de criação

---

## Diagrama de Fluxo

```
[Checkpoint: Configurar Fluxo]
         ↓
[Fábio Fluxo: Ler Fonte] → (dados brutos)
         ↓
[Fábio Fluxo: Transformar] → (payload preparado)
         ↓
[Vera Validadora: Validar] → APROVAR ou REJEITAR
         ↓ (se REJEITAR → volta ao início)
[Checkpoint: Confirmar Execução]
         ↓
[Fábio Fluxo: Executar API] → (resultado registrado)
```

---

## Tratamento de Erros

| Cenário | Ação |
|---------|------|
| Fonte retorna 401 | Verificar variável de ambiente da chave de API; reportar ao usuário |
| Fonte retorna 404 | Verificar nome da tabela ou ID do instance WhatsApp |
| Fonte retorna array vazio | Informar usuário: "Nenhum dado encontrado com os filtros aplicados" |
| Destino retorna 4xx | Revisar payload (campos incorretos) e tentar novamente após correção |
| Destino retorna 5xx | Aguardar e tentar novamente; se persistir, reportar ao usuário |
| Timeout (>30s) | Registrar falha com timestamp; não tentar novamente automaticamente |

---

## Variáveis de Ambiente Necessárias

```bash
SUPABASE_URL=https://{project-ref}.supabase.co
SUPABASE_ANON_KEY=eyJ...
# ou para operações admin:
SUPABASE_SERVICE_ROLE_KEY=eyJ...

WHATSAPP_API_URL=https://{seu-servidor-evolution-api}
WHATSAPP_API_KEY=sua-chave-aqui
WHATSAPP_INSTANCE=nome-da-instancia
```
