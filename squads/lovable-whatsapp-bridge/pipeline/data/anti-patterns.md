# Anti-Patterns — Lovable ↔ WhatsApp Bridge

## Erros de Segurança

### 1. Credenciais hardcoded no código ou output
**O que é:** Escrever API keys, tokens ou service role keys diretamente no payload, nos logs ou nos arquivos do squad.
**Por que é perigoso:** Qualquer pessoa que acesse o output/ ou os logs terá acesso pleno às APIs, podendo apagar dados do Supabase ou enviar mensagens em nome da empresa.
**Como evitar:** Sempre carregar credenciais de variáveis de ambiente (`process.env.SUPABASE_ANON_KEY`). Nunca incluir valores de credenciais em payloads, comentários ou exemplos.

### 2. Usar service role key quando anon key é suficiente
**O que é:** Usar a chave administrativa do Supabase para operações de leitura ou escrita simples que poderiam ser feitas com Row Level Security habilitado.
**Por que é perigoso:** Service role key ignora RLS, expondo todos os dados do projeto caso vaze.
**Como evitar:** Usar anon key por padrão. Usar service role key apenas quando RLS impede a operação necessária, e apenas em contexto servidor seguro.

---

## Erros de Transformação de Dados

### 3. Avançar sem validar resposta da fonte
**O que é:** Receber qualquer resposta da API de origem (Supabase ou WhatsApp) e imediatamente tentar transformar, sem verificar status HTTP, campos esperados ou se o array está vazio.
**Por que é perigoso:** Uma resposta 200 com array vazio ou uma resposta 401 silenciosa pode fazer o agente transformar dados nulos e gravar registros corrompidos no destino.
**Como evitar:** Verificar explicitamente: status === 200, resposta não é null, array não é vazio, campos esperados existem.

### 4. Assumir que campos do schema são sempre os mesmos
**O que é:** Construir o payload de destino sem verificar a estrutura atual da tabela Supabase ou os campos retornados pela API WhatsApp.
**Por que é perigoso:** Schemas evoluem. Um campo renomeado ou removido causa erro 400 silencioso na gravação.
**Como evitar:** Incluir na configuração do fluxo os campos esperados. Se um campo extra for detectado no payload, avisar o usuário antes de executar.

### 5. Converter timestamps sem especificar timezone
**O que é:** Transformar timestamp Unix (WhatsApp) para string sem converter explicitamente para UTC ou para o timezone do banco.
**Por que é perigoso:** Registros com timezone incorreto causam ordenação errada, cálculos de data errados e confusão operacional.
**Como evitar:** Sempre converter para ISO 8601 UTC: `new Date(timestamp * 1000).toISOString()`.

---

## Erros de Mensagem WhatsApp

### 6. Enviar múltiplos CTAs na mesma mensagem
**O que é:** Incluir "Acesse o app" E "Ligue para o suporte" E "Responda com seu número de frota" na mesma mensagem.
**Por que é perigoso:** Cria paralisia de decisão. Em B2B via WhatsApp, mensagens com múltiplas ações têm taxa de resposta significativamente menor. Também sinaliza spam.
**Como evitar:** Uma mensagem, uma ação. Se múltiplas ações são necessárias, enviar mensagens separadas.

### 7. Mensagem sem greeting personalizado
**O que é:** Iniciar a mensagem com "Olá!" genérico ou diretamente com o conteúdo, sem usar o nome do destinatário.
**Por que é perigoso:** Mensagens impessoais em WhatsApp (canal íntimo) aumentam taxa de bloqueio. No contexto B2B TechSAT, o cliente espera ser tratado pelo nome.
**Como evitar:** Sempre incluir `Olá {{nome}}!` ou o nome real do responsável quando disponível no Supabase.

### 8. Mensagem sem opt-out
**O que é:** Enviar mensagem promocional ou de broadcast sem incluir opção de descadastramento.
**Por que é perigoso:** Viola regulamentações em várias jurisdições (LGPD no Brasil). Usuários sem opt-out reportam o número, degradando o sender score.
**Como evitar:** Incluir "Responda PARAR para sair" em toda mensagem não-transacional.

---

## Erros de Execução

### 9. Ignorar erros HTTP e registrar como sucesso
**O que é:** Fazer a chamada de API, receber 400 ou 500, e reportar "operação concluída" sem verificar o status.
**Por que é perigoso:** Mensagens nunca enviadas ou registros nunca gravados aparecem como bem-sucedidos, gerando confiança falsa na integração.
**Como evitar:** Sempre verificar status HTTP. 2xx = sucesso, 4xx = erro de payload (corrigível), 5xx = erro de servidor (tentar novamente ou escalar).

### 10. Não registrar resultado da execução
**O que é:** Executar a integração e não salvar no output: ID do recurso criado/enviado, timestamp, status HTTP.
**Por que é perigoso:** Sem auditoria, é impossível verificar se uma mensagem foi enviada ou quando um registro foi criado. Causa duplicatas em re-execuções.
**Como evitar:** Sempre registrar no output/resultado-execucao.md: ID retornado, status HTTP, timestamp de execução.

---

## Sempre Fazer

1. **Carregar credenciais de variáveis de ambiente** — nunca hardcoded. Reportar ao usuário se uma variável de ambiente estiver ausente antes de tentar qualquer chamada.

2. **Validar resposta da fonte antes de transformar** — status 200 + campos não nulos + array não vazio são pré-requisitos.

3. **Passar por Vera Validadora antes de qualquer escrita** — nenhum payload vai para o destino sem validação explícita.

4. **Registrar resultado completo** — ID, status HTTP, timestamp em todo output de execução.

5. **Reportar falhas com contexto** — quando uma API retorna erro, incluir: qual endpoint, qual status, qual mensagem de erro, o que pode ter causado.
