---
step: "04"
type: agent
agent: eduardo-envelope
execution: subagent
task: tasks/create-email.md
model_tier: powerful
inputFiles:
  - squads/marketing-techsat/output/campaign-strategy.md
  - squads/marketing-techsat/output/angle-selection.md
  - squads/marketing-techsat/pipeline/data/tone-of-voice.md
  - squads/marketing-techsat/pipeline/data/research-brief.md
outputFile: squads/marketing-techsat/output/email-content.md
---

# Step 04 — Eduardo Envelope: Email Marketing

Eduardo Envelope cria o email de campanha TechSAT em paralelo com Wanda (Step 05), Lucas (Step 06) e Ingrid (Step 07). Este step roda como subagente em background. O output alimenta a revisão de Renata Revisão no Step 09.

## Context Loading

Carregar antes de iniciar:
1. `squads/marketing-techsat/output/campaign-strategy.md` — Big Idea e estratégia completa
2. `squads/marketing-techsat/output/angle-selection.md` — ângulo aprovado + CTA específico para email
3. `squads/marketing-techsat/pipeline/data/tone-of-voice.md` — tom específico para email
4. `squads/marketing-techsat/pipeline/data/research-brief.md` — dados do setor para usar no corpo

## Instructions

Ativar persona do agente Eduardo Envelope conforme definido em `agents/eduardo-envelope.agent.md`.

### Process

1. **Confirmar o ângulo e CTA** do `angle-selection.md`: registrar qual ângulo (A/B/C) foi aprovado, o driver emocional, o dado recomendado, e o CTA específico para email.

2. **Determinar o tipo de email**: se o briefing indicou "captação" → email frio (máx. 200 palavras); se "reativação" → email de reconexão (máx. 300 palavras). Se "ambos" → criar versão de captação (principal) + notas sobre adaptação para reativação.

3. **Escrever o email seguindo arquitetura PAS**:
   - 3 opções de subject line (4-7 palavras cada) com justificativa e recomendação
   - Abertura sem as frases vetadas ("Espero que esteja bem", "Meu nome é...")
   - Problema (1-2 parágrafos) + agitação (1 dado) + solução (1-2 parágrafos)
   - CTA único de baixo atrito + assinatura + P.S.

4. **Criar sequência de follow-up**: Dia 0 (email principal), Dia 3-5 (ângulo alternativo), Dia 14 (fechamento).

5. **Verificar e salvar** em `output/email-content.md`.

## Output Format

Conforme definido em `agents/eduardo-envelope/tasks/create-email.md`:

```
=== SUBJECT LINE OPTIONS ===
A: [4-7 palavras] — Justificativa: [...]
B: [4-7 palavras] — Justificativa: [...]
C: [4-7 palavras] — Justificativa: [...]
Recomendação: [A/B/C] — [razão]

=== EMAIL PRINCIPAL ===
[Subject]

[Abertura personalizada]

[Problema + Agitação]

[Solução]

[CTA único]

[Assinatura]

P.S. [Dado extra]

=== NOTAS ===
Tipo: [Captação fria / Reativação]
Word count: [N]
Tom: [Tom N]

=== SEQUÊNCIA DE FOLLOW-UP ===
--- Mensagem 2 (Dia 3-5) ---
[...]
--- Mensagem 3 (Dia 14) ---
[...]
```

## Output Example

```
=== SUBJECT LINE OPTIONS ===
A: "Sua frota perdeu quanto essa semana?" — Justificativa: força cálculo mental imediato
B: "Rafael, uma pergunta sobre sua operação" — Justificativa: tom pessoal, curiosidade
C: "Como frotas do RS reduzem 15% em combustível" — Justificativa: dado + localização
Recomendação: A — para prospects sem rastreamento; C — para prospects que já avaliaram

=== EMAIL PRINCIPAL ===
[Subject: Sua frota perdeu quanto essa semana?]

Rafael,

Você gerencia 40 caminhões no RS. Sem telemetria de rota ativa, entre 2-5% das viagens
acontecem por caminhos mais longos do que o necessário.

Em combustível: R$ 4.000 a R$ 8.000/mês evaporando em ineficiência invisível.

Trabalhamos com transportadoras no RS e SC há mais de 20 anos. Temos 8 bases na região.
Quando identificamos um gargalo, nossa equipe local resolve junto — sem ticket remoto.

Posso fazer uma análise gratuita da eficiência da sua frota?
Leva 15 minutos. Sem compromisso.

[Nome] | TechSAT

P.S. Semana passada, um cliente em Novo Hamburgo identificou 3 motoristas com desvios
regulares. Em 2 semanas, economizou R$ 1.200/mês. Só aparece com telemetria ativa.

=== NOTAS ===
Tipo: Captação fria
Word count: 163 palavras ✅
Tom: Tom 1 (Consultivo Educativo) + Tom 3 (Autoridade Regional)
```

## Veto Conditions

1. Email frio com mais de 250 palavras — gestor de frota não lê email longo de desconhecido
2. Abertura com "Espero que esteja bem" ou "Meu nome é..." — sinaliza mass email automaticamente

## Quality Criteria

- [ ] 3 subject lines com justificativa e recomendação
- [ ] Abertura personalizada sem frases vetadas
- [ ] Estrutura PAS clara e rastreável
- [ ] 1 CTA único + P.S. com dado extra
- [ ] Word count dentro do limite por tipo
- [ ] Plain text sem HTML
- [ ] Sequência de 3 follow-ups entregue
