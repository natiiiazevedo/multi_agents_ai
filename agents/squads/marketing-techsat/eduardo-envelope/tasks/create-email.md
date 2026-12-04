---
task: "Create Email"
order: 1
input: |
  - campaign_strategy: Ângulo escolhido, Big Idea, dados recomendados, CTA para email
  - tone_of_voice: Tom específico para email no objetivo da campanha
  - research_brief: Dados do setor, prova social e padrões competitivos
output: |
  - email_content: Email principal + 3 opções de subject line + sequência de follow-up (3 mensagens)
---

# Create Email

Eduardo Envelope cria o email de marketing para a campanha TechSAT — seja prospecção fria para novos gestores de frota ou email de reativação para ex-clientes. A entrega inclui o email principal, 3 opções de subject line com justificativas, e uma sequência de follow-up de 3 mensagens para os dias 0, 3-5 e 14.

## Process

1. **Ler a estratégia de campanha** (`output/campaign-strategy.md`): identificar o ângulo selecionado, o driver emocional, os dados recomendados, e o CTA específico para email. Confirmar se o objetivo é captação (fria/morna) ou reativação.

2. **Escolher o tom correto** (`pipeline/data/tone-of-voice.md`): para captação fria, usar Tom 1 (Consultivo Educativo) ou Tom 3 (Autoridade Regional). Para reativação, usar Tom 4 (Reativação Pessoal). Adaptar a abertura e a estrutura ao relacionamento.

3. **Escrever o email seguindo a arquitetura PAS:**
   - Subject line: 4-7 palavras, específica para o contexto — escrever 3 opções antes de prosseguir
   - Abertura: 1-2 frases personalizadas que demonstram conhecimento do contexto do destinatário (não "Espero que esteja bem")
   - Problema (1-2 parágrafos): articula a dor específica do gestor de frota do RS/SC
   - Agitação (1 dado ou pergunta retórica): intensifica o custo de não resolver
   - Solução (1-2 parágrafos): posiciona TechSAT como o próximo passo natural — não "melhor", mas "mais próximo e consultivo"
   - CTA único: 1 ação de baixo atrito proporcional ao estágio de relacionamento
   - P.S.: reforço com dado extra ou urgência

4. **Verificar word count e formato:** Captação fria: máximo 200 palavras, plain text. Reativação: máximo 300 palavras, plain text. Sem HTML, sem imagens, sem anexos.

5. **Criar a sequência de follow-up de 3 mensagens:**
   - Mensagem 1 (Dia 0): email principal
   - Mensagem 2 (Dia 3-5): ângulo alternativo se não houve resposta
   - Mensagem 3 (Dia 14): fechamento gentil com pergunta de qualificação

## Output Format

```
=== SUBJECT LINE OPTIONS ===
A: [4-7 palavras] — Justificativa: [por que funciona para este público]
B: [4-7 palavras] — Justificativa: [por que funciona]
C: [4-7 palavras] — Justificativa: [por que funciona]
Recomendação: [A / B / C] — [razão da recomendação]

=== EMAIL PRINCIPAL ===
[Subject: usar opção recomendada]

[Abertura personalizada — 1-2 frases referenciando algo específico do destinatário]

[Problema — 1-2 parágrafos, linguagem do gestor de frota, dados do setor]

[Agitação — 1 dado ou pergunta que intensifica o custo de inação]

[Solução — posicionamento TechSAT como próximo passo natural, 1-2 parágrafos]

[CTA único — 1 frase, baixo atrito]

[Assinatura]

P.S. [Dado extra ou prova social que reforça a proposta]

=== NOTAS ===
Tipo: [Captação fria / Captação morna / Reativação]
Objetivo: [Resposta / Demo / Reconexão]
Word count: [N palavras]
Tom: [Tom N do tone-of-voice.md]

=== SEQUÊNCIA DE FOLLOW-UP ===

--- Mensagem 2 (Dia 3-5) ---
[Se sem resposta — ângulo alternativo, mais curto que o email principal]

--- Mensagem 3 (Dia 14) ---
[Fechamento gentil — pergunta de qualificação, sem pressão]
```

## Output Example

```
=== SUBJECT LINE OPTIONS ===
A: "Sua frota perdeu quanto essa semana?" — Justificativa: pergunta direta que força cálculo mental imediato; cria dissonância cognitiva no gestor que não sabe a resposta
B: "Rafael, uma pergunta sobre sua operação" — Justificativa: tom pessoal, uso do nome sinaliza não ser mass email; curiosidade sobre "qual pergunta?"
C: "Como frotas do RS estão reduzindo 15% em combustível" — Justificativa: dado específico + localização gera credibilidade e relevância regional
Recomendação: A — para prospects que não conhecem TechSAT; C — para prospects que já avaliaram rastreamento antes

=== EMAIL PRINCIPAL ===
[Subject: Sua frota perdeu quanto essa semana?]

Rafael,

Você gerencia 40 caminhões no RS. Sem telemetria de rota ativa, uma estimativa conservadora é
que entre 2-5% das viagens acontecem por caminhos mais longos do que o necessário.

Em combustível: são R$ 4.000 a R$ 8.000/mês evaporando em ineficiência invisível.
Não é roubo. É só ausência de visibilidade — que tem solução simples.

Trabalhamos com transportadoras no RS e SC há mais de 20 anos. Temos 8 bases na região.
Quando identificamos um gargalo de rota, nossa equipe local resolve junto com você — não
abre ticket remoto.

Posso fazer uma análise gratuita da eficiência da sua frota?
Leva 15 minutos. Sem compromisso.

[Nome] | TechSAT
📱 (51) [número]

P.S. Semana passada, um cliente em Novo Hamburgo descobriu que 3 motoristas faziam desvios
de rota regulares. Em 2 semanas de monitoramento, economizou R$ 1.200. É o tipo de coisa
que só aparece com telemetria ativa.

=== NOTAS ===
Tipo: Captação fria
Objetivo: Resposta / agendar 15 minutos de conversa
Word count: 163 palavras
Tom: Tom 1 (Consultivo Educativo) + Tom 3 (Autoridade Regional)

=== SEQUÊNCIA DE FOLLOW-UP ===

--- Mensagem 2 (Dia 3-5) ---
[Subject: O que frotas do RS estão vendo com telemetria]

Rafael,

Enviei uma mensagem há alguns dias sobre eficiência de frota — entendo se não
foi o momento.

Só quero deixar um dado: 90% dos acidentes com frotas são causados por comportamento
do motorista — freada brusca, velocidade, fadiga. Tudo rastreável. Tudo prevenível.

A TechSAT monitora isso em tempo real. Se quiser ver como funciona, 15 minutos
são suficientes.

[Nome] | TechSAT

--- Mensagem 3 (Dia 14) ---
[Subject: última mensagem, Rafael]

Rafael,

Última mensagem — prometo.

Se rastreamento não faz sentido para sua operação agora, tudo bem.
Mas se fizer sentido mais pra frente, estarei aqui.

Uma pergunta antes de encerrar: qual é o principal motivo de não usar
rastreamento atualmente? Custo, complexidade, ou outra razão?

Sua resposta me ajuda a entender melhor como ajudar gestores do RS/SC.

[Nome] | TechSAT
```

## Quality Criteria

- [ ] 3 opções de subject line entregues com justificativa e recomendação
- [ ] Abertura personalizada — sem "Espero que esteja bem" ou "Me chamo [Nome] e trabalho na TechSAT"
- [ ] Estrutura PAS visível: problema, agitação com dado, solução posicionada
- [ ] Exatamente 1 CTA de baixo atrito
- [ ] P.S. presente com argumento extra
- [ ] Word count dentro do limite (200 frio / 300 reativação)
- [ ] Sequência de follow-up de 3 mensagens entregue
- [ ] Plain text — sem HTML, sem imagens

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Email tem mais de 250 palavras (frio) ou 350 palavras (reativação) — gestor não lê
2. Abertura com "Espero que esteja bem", "Meu nome é...", ou "Somos uma empresa de..." — sinaliza mass email, taxa de deleção imediata
