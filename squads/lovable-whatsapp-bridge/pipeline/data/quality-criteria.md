# Quality Criteria — Lovable ↔ WhatsApp Bridge

## Critérios de Validação de Payload

### Critérios Globais (aplicáveis a ambas as direções)

| # | Critério | Mínimo | Gatilho de Rejeição |
|---|---------|--------|---------------------|
| 1 | Nenhuma credencial exposta no payload | Obrigatório | Sim (nota < 4) |
| 2 | Todos os campos obrigatórios presentes e não nulos | Obrigatório | Sim (nota < 4) |
| 3 | Tipos de dados corretos para cada campo | Obrigatório | Sim se campo chave incorreto |
| 4 | Status HTTP da fonte foi 200 (confirmado) | Obrigatório | Sim |
| 5 | Payload estruturado como JSON válido | Obrigatório | Sim |

---

## Critérios: Fluxo App → WhatsApp

### Validação da Mensagem WhatsApp

| # | Critério | Threshold | Pontuação |
|---|---------|-----------|-----------|
| 1 | Greeting personalizado com {{nome}} ou nome real presente | Obrigatório | 0 se ausente |
| 2 | Corpo da mensagem ≤ 500 caracteres | Obrigatório | 0 se exceder 600 |
| 3 | Exatamente 1 CTA (não mais, não menos) | Obrigatório | -3 por CTA extra |
| 4 | Tom consistente com marca (técnico-acessível TechSAT) | Recomendado | -1 por violação |
| 5 | Opt-out incluído: "Responda PARAR para sair" | Recomendado | -1 se ausente |
| 6 | Número de destino no formato internacional (+55...) | Obrigatório | 0 se inválido |
| 7 | Dados concretos usados quando disponíveis (%, valores) | Recomendado | +1 se presente |

### Rubrica de Pontuação — Mensagens WhatsApp

| Pontuação | Classificação | Veredicto |
|-----------|--------------|-----------|
| 9-10 | Excelente | APROVAR |
| 7-8 | Bom | APROVAR |
| 5-6 | Aceitável | APROVAR COM RESSALVAS |
| 3-4 | Fraco | REJEITAR |
| 0-2 | Inaceitável | REJEITAR (hard) |

---

## Critérios: Fluxo WhatsApp → App

### Validação do Record Supabase

| # | Critério | Threshold | Pontuação |
|---|---------|-----------|-----------|
| 1 | Campo `telefone` presente e no formato +55... | Obrigatório | 0 se ausente/inválido |
| 2 | Campo `recebido_em` em formato ISO 8601 | Obrigatório | 0 se ausente/inválido |
| 3 | Campo `descricao` ou equivalente não vazio | Obrigatório | 0 se vazio |
| 4 | Tabela de destino correta (conforme configuração do fluxo) | Obrigatório | 0 se incorreta |
| 5 | Nenhum campo extra não previsto no schema | Recomendado | -1 por campo extra |
| 6 | Registro não duplicado (verificar por telefone + timestamp) | Recomendado | -2 se duplicata provável |

---

## Critérios de Execução (pós-API call)

| # | Critério | Pass | Fail |
|---|---------|------|------|
| 1 | Status HTTP do destino é 200 ou 201 | Pass | Fail — registrar e reportar |
| 2 | Resposta inclui ID do recurso criado/enviado | Pass | Warn — operação pode ter sido bem-sucedida sem ID |
| 3 | Timestamp de execução registrado | Pass | Warn — registrar manualmente |
| 4 | Nenhum campo de credencial na resposta logada | Pass | Fail — risco de segurança |

---

## Escala de Severidade

- **BLOQUEANTE (nota 0):** Credencial exposta, campo obrigatório nulo, tipo de dado inválido para campo chave → REJEITAR automaticamente
- **CRÍTICO (nota < 4):** Erro que causaria falha na API de destino → REJEITAR
- **MODERADO (nota 4-6):** Problema de qualidade que não quebra a integração → APROVAR COM RESSALVAS
- **LEVE (nota 7-8):** Melhoria recomendada → APROVAR, mencionar como sugestão
- **ÓTIMO (nota 9-10):** Nenhuma correção necessária → APROVAR
