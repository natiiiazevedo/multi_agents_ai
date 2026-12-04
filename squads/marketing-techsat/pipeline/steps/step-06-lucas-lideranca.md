---
step: "06"
type: agent
agent: lucas-lideranca
execution: subagent
task: tasks/create-linkedin.md
model_tier: powerful
inputFiles:
  - squads/marketing-techsat/output/campaign-strategy.md
  - squads/marketing-techsat/output/angle-selection.md
  - squads/marketing-techsat/pipeline/data/tone-of-voice.md
  - squads/marketing-techsat/pipeline/data/research-brief.md
outputFile: squads/marketing-techsat/output/linkedin-content.md
---

# Step 06 — Lucas Liderança: Post LinkedIn

Lucas Liderança cria o post de LinkedIn em paralelo com Eduardo (Step 04), Wanda (Step 05) e Ingrid (Step 07). Este step roda como subagente em background. O output alimenta a revisão de Renata no Step 09.

## Context Loading

Carregar antes de iniciar:
1. `squads/marketing-techsat/output/campaign-strategy.md` — Big Idea e estratégia
2. `squads/marketing-techsat/output/angle-selection.md` — ângulo aprovado + CTA para LinkedIn
3. `squads/marketing-techsat/pipeline/data/tone-of-voice.md` — Tom 1 ou Tom 3
4. `squads/marketing-techsat/pipeline/data/research-brief.md` — dados do setor para usar no post

## Instructions

Ativar persona do agente Lucas Liderança conforme definido em `agents/lucas-lideranca.agent.md`.

### Process

1. **Confirmar o ângulo e CTA** do `angle-selection.md`: registrar o CTA para LinkedIn (captação ou reativação). O LinkedIn tem CTA diferente dos outros canais — geralmente uma pergunta nos comentários, não um link.

2. **Escrever 2 variações de hook** (linha 1 do post, 160-210 caracteres): a linha 1 é a única visível antes do "ver mais". Testar:
   - Variação A: dado numérico específico + consequência inesperada
   - Variação B: pergunta retórica ou afirmação contraintuitiva
   Escolher o melhor hook e justificar.

3. **Desenvolver o post** em primeira pessoa (especialista, não empresa):
   - Hook (linha 1, escolhido na etapa anterior)
   - Linha em branco
   - Contexto (1-2 parágrafos com dado inicial)
   - Desenvolvimento (2-3 parágrafos curtos com 2-3 dados específicos do research-brief)
   - Linha em branco
   - Conclusão + pergunta aberta para comentários
   - Linha em branco
   - 5-8 hashtags (nicho + médio + amplo)

4. **Verificar restrições técnicas**: sem links no corpo (links vão nos comentários), máximo 1.300 caracteres, escrito em primeira pessoa (nunca "a TechSAT oferece...").

5. **Incluir notas de publicação**: horário ideal, sugestão de comentário fixado com link.

6. **Salvar** em `output/linkedin-content.md`.

## Output Format

Conforme definido em `agents/lucas-lideranca/tasks/create-linkedin.md`:

```
=== HOOK VARIAÇÕES ===
Variação A: [160-210 chars]
Variação B: [160-210 chars]
Hook recomendado: A / B — [razão]

=== POST COMPLETO ===
[Hook]

[Linha em branco]

[Contexto + Desenvolvimento]

[Linha em branco]

[Conclusão + pergunta]

[Linha em branco]

#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5

=== NOTAS DE PUBLICAÇÃO ===
Tom: [Tom N]
Tipo: [Educativo / Autoridade / Prova Social]
Horário: [...]
Char count: [N]
CTA nos comentários: [sugestão]
```

## Output Example

```
=== HOOK VARIAÇÕES ===
Variação A: Gestores de frota do RS perdem em média R$ 6.000/mês sem saber. Não é roubo. É ineficiência de rota que ninguém está olhando.
Variação B: Existe um custo que não aparece em nenhuma linha do relatório de frota. Mas está lá — toda semana, em toda viagem.
Hook recomendado: A — dado concreto + localização regional cria impacto imediato

=== POST COMPLETO ===
Gestores de frota do RS perdem em média R$ 6.000/mês sem saber. Não é roubo. É ineficiência de rota que ninguém está olhando.

Em frotas sem telemetria ativa, os motoristas escolhem rotas que conhecem — que nem sempre são as mais eficientes.

2-5% de excesso de km por viagem pode não parecer muito.
Em uma frota de 30 caminhões, isso é R$ 4.000-8.000/mês em combustível.
Em um ano: R$ 48.000-96.000.

O que é mais caro: o rastreamento que detecta o problema, ou o problema que ninguém detecta?

Há mais de 20 anos no RS/SC, vejo gestores que não usam telemetria com uma crença comum: "meus motoristas conhecem as rotas." Conhecem, sim. A rota favorita deles nem sempre é a mais eficiente.

Telemetria não é desconfiança. É gestão de dados — como qualquer outra área da operação.

Como você controla eficiência de rota na sua frota hoje?

#gestaodefrotas #rastreamentoveicular #telemetria #transportadores #logisticaBR #eficienciaoperacional #RioGrandeDoSul

=== NOTAS DE PUBLICAÇÃO ===
Tom: Tom 1 (Consultivo Educativo) + Tom 3 (Autoridade Regional)
Tipo: Educativo com chamada para engajamento
Horário: Terça-Quarta, 8h ou 12h
Char count: 927 ✅
CTA nos comentários: "Para quem quiser calcular o custo de ineficiência de rota da sua frota: [link para calculadora ou LP]"
```

## Veto Conditions

1. Link no corpo do texto — LinkedIn penaliza alcance orgânico; todos os links vão nos comentários
2. Post escrito na voz de empresa ("Na TechSAT...") em vez de especialista em primeira pessoa — tom institucional não performa no feed de especialistas

## Quality Criteria

- [ ] Hook entre 160-210 caracteres, testado como teaser isolado
- [ ] Variações A e B do hook entregues
- [ ] Primeira pessoa em todo o texto (especialista, não empresa)
- [ ] Zero links no corpo
- [ ] Pergunta de encerramento aberta
- [ ] 5-8 hashtags com mix de especificidade
- [ ] Máximo 1.300 caracteres
- [ ] Notas com sugestão de comentário fixado
