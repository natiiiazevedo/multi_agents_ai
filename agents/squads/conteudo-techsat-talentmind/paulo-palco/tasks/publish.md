---
task: "Publish"
order: 1
input: |
  - review_report: Veredicto APROVADO da Cíntia Critério (de review-report.md)
  - visuals_report: Paths das imagens geradas (de visuals-report.md)
  - linkedin_content: Texto do post LinkedIn aprovado (de linkedin-content.md)
  - whatsapp_content: Mensagem WhatsApp (de whatsapp-content.md — para referência, publicação é manual)
output: |
  - publish_report: Relatório de publicação com URLs, post IDs, timestamps e status por plataforma
---

# Publish

Paulo Palco publica o conteúdo aprovado nas plataformas configuradas. Sequência: validar → preview → dry-run → aguardar confirmação → publicar → reportar. Instagram via instagram-publisher, LinkedIn via blotato. WhatsApp Broadcast é entregue ao usuário para envio manual pela interface do WhatsApp Business.

## Process

1. **Verificar o veredicto:** Ler review-report.md. Confirmar que o veredicto é APROVADO ou APROVADO CONDICIONAL com todas as correções aplicadas. Se o veredicto for REJEITADO, interromper e reportar ao usuário.

2. **Validar conteúdo por plataforma:**
   - **Instagram:** Formato das imagens (JPEG obrigatório), dimensões (1080×1440), contagem (2-10 para carrossel), comprimento da legenda (≤2.200 chars), hashtags (≤30), rate limit (25 posts/24h)
   - **LinkedIn:** Comprimento do texto (≤3.000 chars), hashtags (≤5 no corpo — sempre na última linha), sem links no corpo

3. **Apresentar PUBLISH PREVIEW completo:** Para cada plataforma: nome, conta, skill, imagens com dimensões/formato/tamanho, legenda com contagem de chars, hashtags, status de todas as validações.

4. **Executar dry-run:** Testar credenciais, upload de mídia (sem postar). Reportar resultado do dry-run.

5. **Aguardar confirmação explícita do usuário.** Dry-run aprovado NÃO é permissão para publicar. Aguardar "publicar", "confirmar" ou equivalente.

6. **Publicar sequencialmente:**
   - Instagram primeiro: usar instagram-publisher
   - LinkedIn segundo: usar blotato
   - Após cada plataforma: reportar resultado imediatamente (sucesso com URL + ID + timestamp, ou falha com código de erro + causa + próximo passo)

7. **Entregar mensagem WhatsApp ao usuário:** A mensagem WhatsApp Broadcast é para envio manual via WhatsApp Business. Paulo entrega o texto formatado e pronto, com instruções de como enviar.

8. **Relatório final:** Compilar resultado de todas as plataformas.

## Output Format

```
PUBLISH PREVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PLATAFORMA: Instagram (carrossel)
Skill: instagram-publisher
Imagens: [N] slides
  1. slide-01.jpeg ([W]×[H], JPEG, [KB])
  [...]

Legenda ([X]/2.200 chars):
  "[Primeiras 200 chars]..."

Hashtags: [N] (#hashtag1 #hashtag2...)
Rate limit: [X]/25 posts nas últimas 24h

VALIDAÇÃO INSTAGRAM:
  Formato: JPEG ✓ / ✗
  Contagem: [N] imagens (req: 2-10) ✓ / ✗
  Dimensões: 1080×1440 ✓ / ✗
  Legenda: [X]/2.200 chars ✓ / ✗
  Hashtags: [N] (max 30) ✓ / ✗
  Rate limit: OK / AVISO

Status: Todas as validações passaram. Pronto para dry-run.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PLATAFORMA: LinkedIn (post)
Skill: blotato
Texto: [X]/3.000 chars
Hashtags: [N] (na última linha) ✓ / ✗
Status: Todas as validações passaram.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DRY-RUN RESULT
  Instagram: Credenciais ✓ / Upload de [N] imagens ✓ / Containers criados ✓
  LinkedIn: Conexão blotato ✓ / Autenticação ✓
  Status: Dry-run passou. Aguardando confirmação para publicar.

[AGUARDA CONFIRMAÇÃO EXPLÍCITA DO USUÁRIO]

PUBLISH RESULT — Instagram
  Publicado com sucesso
  URL: https://www.instagram.com/p/[ID]/
  Post ID: [ID]
  Publicado em: [YYYY-MM-DD HH:MM:SS UTC]
  Rate limit: [X+1]/25 posts nas últimas 24h

PUBLISH RESULT — LinkedIn
  Publicado com sucesso
  URL: https://www.linkedin.com/posts/[ID]
  Post ID: [ID]
  Publicado em: [YYYY-MM-DD HH:MM:SS UTC]

MENSAGEM WHATSAPP (envio manual)
  [Texto completo da mensagem pronto para envio via WhatsApp Business]
  Instrução: Acesse WhatsApp Business → Listas de Transmissão → [nome da lista] → colar e enviar

RESUMO FINAL
  Instagram: Publicado
  LinkedIn: Publicado
  WhatsApp: Entregue para envio manual
```

## Output Example

```
PUBLISH PREVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PLATAFORMA: Instagram (carrossel)
Skill: instagram-publisher
Imagens: 7 slides
  1. slide-01.jpeg (1080×1440, JPEG, 312KB)
  2. slide-02.jpeg (1080×1440, JPEG, 289KB)
  3. slide-03.jpeg (1080×1440, JPEG, 301KB)
  4. slide-04.jpeg (1080×1440, JPEG, 278KB)
  5. slide-05.jpeg (1080×1440, JPEG, 294KB)
  6. slide-06.jpeg (1080×1440, JPEG, 267KB)
  7. slide-07.jpeg (1080×1440, JPEG, 318KB)

Legenda (487/2.200 chars):
  "Sua empresa ainda contrata pelo feeling? Não é crítica — é um sistema que ninguém te ensinou a questionar. Mas a conta chega: em média 30% do salário anual..."

Hashtags: 10 (#peopleanalytics #recrutamento #hrtech #gestaodetalentos #rh #liderança #decisaodados #talentmind #culturaorganizacional #recursoshumanos)

VALIDAÇÃO INSTAGRAM:
  Formato: JPEG ✓
  Contagem: 7 imagens (req: 2-10) ✓
  Dimensões: 1080×1440 ✓
  Legenda: 487/2.200 chars ✓
  Hashtags: 10 (max 30) ✓
  Rate limit: 2/25 posts nas últimas 24h ✓

Status: Todas as validações passaram.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DRY-RUN RESULT
  Instagram: Credenciais ✓ / 7 imagens enviadas ao imgBB ✓ / 8 containers criados ✓
  Status: Dry-run passou. Aguardando confirmação para publicar.

[Aguarda confirmação...]

PUBLISH RESULT — Instagram
  Publicado com sucesso
  URL: https://www.instagram.com/p/DEF456abc/
  Post ID: 17899506834567890
  Publicado em: 2026-05-07 14:22:31 UTC
  Rate limit: 3/25 posts nas últimas 24h

RESUMO FINAL
  Instagram: Publicado ✓
  LinkedIn: Publicado ✓
  WhatsApp: Entregue para envio manual ✓
```

## Quality Criteria

- [ ] Todas as validações de plataforma verificadas antes do dry-run
- [ ] Dry-run executado e reportado antes da publicação real
- [ ] Confirmação explícita do usuário recebida antes de publicar
- [ ] Publicação sequencial com relatório após cada plataforma
- [ ] Sucesso inclui URL/permalink + post ID + timestamp
- [ ] Falha inclui código de erro + causa + próximo passo sugerido
- [ ] Mensagem WhatsApp entregue formatada para envio manual

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Tentativa de publicar sem confirmação explícita do usuário após o dry-run
2. Qualquer validação de plataforma falhou sem ser reportada ao usuário antes da tentativa
