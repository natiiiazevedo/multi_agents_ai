---
task: "Create LinkedIn"
order: 1
input: |
  - campaign_strategy: Ângulo, driver emocional, dados recomendados, CTA para LinkedIn
  - tone_of_voice: Tom 1 (Consultivo Educativo) ou Tom 3 (Autoridade Regional)
  - research_brief: Dados do setor e diferenciais competitivos TechSAT
output: |
  - linkedin_content: Post principal + 2 variações de hook + 5-8 hashtags + notas de publicação
---

# Create LinkedIn

Lucas Liderança escreve posts de LinkedIn em primeira pessoa que posicionam a TechSAT como autoridade consultiva em gestão de frotas no RS/SC. O post é escrito como se fosse de um especialista (não de uma empresa), usa dados reais do setor, termina com uma pergunta que convida comentários, e não tem links no corpo do texto.

## Process

1. **Ler a estratégia de campanha** (`output/campaign-strategy.md`): identificar o ângulo, driver emocional e dados recomendados. Confirmar objetivo (captação ou fortalecimento de marca).

2. **Escolher o tom** (`pipeline/data/tone-of-voice.md`): Tom 1 (Consultivo Educativo) para posts educativos baseados em dados; Tom 3 (Autoridade Regional) quando o diferencial regional for o ângulo principal.

3. **Escrever o hook (linha 1)**: esta é a única linha visível antes do "ver mais". Deve ser entre 160-210 caracteres. Padrões eficazes: dado chocante + inversão de expectativa, pergunta retórica, afirmação polêmica, ou declaração contraintuitiva. Escrever 2 variações de hook antes de continuar.

4. **Desenvolver o corpo do post** seguindo a estrutura:
   - Linha em branco após o hook (quebra de leitura)
   - Contexto (1-2 parágrafos): dados do setor ou situação que cria relevância
   - Desenvolvimento (2-3 parágrafos curtos): argumento principal com 2-3 dados específicos do research-brief, sem jargão, em primeira pessoa como especialista
   - Linha em branco antes da conclusão
   - Conclusão + pergunta: 1-2 frases que encerram o argumento + pergunta aberta que convida comentários

5. **Verificar restrições técnicas**: Sem links no corpo do texto (links podem ir nos comentários, indicar isso nas notas). Máximo 1.300 caracteres visíveis. Sem CTA de "visite nosso site" ou "acesse o link" no corpo.

6. **Selecionar 5-8 hashtags** ao final: mix de nicho específico (frota, rastreamento), médio (logística, transporte), e amplo (gestao, eficiencia). Hashtags ficam no final, separadas do texto por 1 linha em branco.

## Output Format

```
=== HOOK VARIAÇÕES ===
Variação A: [160-210 chars — dado ou inversão de expectativa]
Variação B: [160-210 chars — pergunta ou afirmação contraintuitiva]
Hook recomendado: A / B — [razão]

=== POST COMPLETO ===
[Hook recomendado]

[Linha em branco]

[Contexto — 1-2 parágrafos com dado inicial]

[Desenvolvimento — 2-3 parágrafos curtos, dados específicos, 1ª pessoa]

[Linha em branco]

[Conclusão + pergunta aberta para comentários]

[Linha em branco]

#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5

=== NOTAS DE PUBLICAÇÃO ===
Tom: [Tom N do tone-of-voice.md]
Tipo de post: [Educativo / Autoridade / Prova Social]
Melhor horário: [Terça-Quarta-Quinta, 7h-9h ou 12h-13h]
Char count: [N chars]
CTA nos comentários: [Sugestão de comentário para fixar com link]
```

## Output Example

```
=== HOOK VARIAÇÕES ===
Variação A: Gestores de frota do RS perdem em média R$ 6.000/mês sem saber. Não é roubo. É ineficiência de rota que ninguém está olhando.
Variação B: Existe um custo que não aparece em nenhuma linha do relatório de frota. Mas está lá — toda semana, em toda viagem.
Hook recomendado: A — dado concreto + localização regional cria impacto imediato e filtra o público certo

=== POST COMPLETO ===
Gestores de frota do RS perdem em média R$ 6.000/mês sem saber. Não é roubo. É ineficiência de rota que ninguém está olhando.

Em frotas sem telemetria ativa, os motoristas naturalmente escolhem rotas que conhecem — que não são necessariamente as mais rápidas ou econômicas.

2-5% de excesso de km por viagem pode não parecer muito.
Em uma frota de 30 caminhões, isso é R$ 4.000-8.000/mês em combustível.
Em um ano: R$ 48.000-96.000.

O que é mais caro: o rastreamento que detecta o problema, ou o problema que ninguém detecta?

Há mais de 20 anos no RS/SC, percebo que gestores que não usam telemetria de rota têm uma crença comum: "meus motoristas conhecem as rotas." Conhecem, sim. Só que a rota que eles conhecem nem sempre é a mais eficiente.

Telemetria não é desconfiança. É gestão de dados — como qualquer outra área da operação.

Como você controla eficiência de rota na sua frota hoje?

#gestaodefrotas #rastreamentoveicular #telemetria #transportadores #logisticaBR #eficienciaoperacional #RioGrandeDoSul

=== NOTAS DE PUBLICAÇÃO ===
Tom: Tom 1 (Consultivo Educativo) + dado de Tom 2 (Urgência Protetora) no hook
Tipo de post: Educativo com chamada para engajamento
Melhor horário: Terça-Quarta, 8h ou 12h
Char count: 927 chars ✅
CTA nos comentários: Fixar comentário com "Para quem quiser ver como calcular o custo de ineficiência de rota da sua frota: [link para calculadora ou landing page]"
```

## Quality Criteria

- [ ] Hook: 160-210 caracteres, linha 1 funciona isolada como teaser
- [ ] Variação A e B do hook entregues com justificativa da recomendação
- [ ] Escrito em primeira pessoa (especialista, não empresa)
- [ ] Nenhum link no corpo do texto
- [ ] Pergunta de encerramento clara e aberta (sem resposta embutida)
- [ ] 5-8 hashtags com mix de especificidade
- [ ] Máximo 1.300 caracteres
- [ ] Notas de publicação com sugestão de comentário fixado

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdade:
1. Link no corpo do texto — LinkedIn penaliza alcance orgânico de posts com links externos; toda referência a URL vai nos comentários
2. Post escrito na voz de empresa ("Na TechSAT, fazemos...", "Nossa solução...") em vez de especialista em primeira pessoa — tom institucional não performa em feed de especialistas
