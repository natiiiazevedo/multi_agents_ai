---
task: "Create LinkedIn Post"
order: 2
input: |
  - selected_angle: Ângulo escolhido pelo usuário (de angles.md)
  - news_context: Dados e contexto da notícia selecionada (de research-brief-run.md)
  - tone: Tom selecionado pelo usuário (de tone-of-voice.md)
output: |
  - linkedin_post: Post LinkedIn completo em formato estruturado, salvo em linkedin-content.md
---

# Create LinkedIn Post

Leandro Links cria o post LinkedIn completo baseado no ângulo aprovado. O processo segue obrigatoriamente a sequência: seleção de tom → diagnóstico de consciência da audiência → hook (com 3 opções para o usuário ou seguindo o hook do ângulo aprovado) → body com framework → insights numerados → CTA genuíno → hashtags.

## Process

1. **Ler os inputs:** Confirmar a empresa (TechSAT ou TalentMind), o ângulo aprovado e o tom selecionado. Ler tone-of-voice.md para entender os parâmetros exatos do tom escolhido.

2. **Diagnóstico pré-escrita (silencioso):**
   - Nível de consciência da audiência (Schwartz): problem-aware vs. solution-aware vs. most-aware
   - Driver emocional dominante do ângulo: medo, oportunidade, curiosidade, dissonância ou identidade
   - Framework mais adequado: AIDA (awareness), PAS (pain point), BAB (transformação), Star-Story-Solution (narrativa pessoal)

3. **Escrever o hook baseado no ângulo aprovado:** O hook do ângulo é o ponto de partida. Refinar para caber em ≤210 chars. Verificar: se eu estivesse rolando o LinkedIn, essa frase me faria parar? Se não, reescrever.

4. **Escrever o body com o framework selecionado:** Parágrafos de 1-2 frases. Espaçamento entre cada bloco. Antes do CTA: inserir "objection neutralizer" — a única objeção que o leitor teria nesse momento, respondida em 1-2 linhas.

5. **Criar 3-5 insights acionáveis:** Numerados. Concretos. Baseados nos dados da notícia. Cada insight em 1 frase clara e específica.

6. **Escrever o CTA:** Pergunta genuína e específica. Não retórica. O leitor deve conseguir responder a partir da própria experiência. Verificar: a pergunta convida a um comentário real?

7. **Adicionar hashtags:** 3-5 hashtags. Na última linha do post, separada do body por uma linha em branco. Mix: 1-2 amplas do setor + 2-3 específicas.

8. **Stress test:** Verificar: total de chars < 3.000? Nenhum link no corpo? Hook ≤210 chars? Voz em 1ª pessoa? Verificado — entregar.

## Output Format

```
=== EMPRESA ===
[TechSAT ou TalentMind]

=== TOM SELECIONADO ===
[Tom X — nome e descrição curta]

=== FRAMEWORK ===
[AIDA / PAS / BAB / Star-Story-Solution]

=== DIAGNÓSTICO ===
Nível de consciência: [stage]
Driver emocional: [medo / oportunidade / curiosidade / dissonância / identidade]

=== HOOK ===
[Primeiras 1-3 linhas do post — máx ~210 chars. Pára o scroll. Base no ângulo aprovado.]

=== BODY ===
[Story ou contexto — 2-3 parágrafos curtos, voz em 1ª pessoa]

[Transição para insights]

=== INSIGHTS ===
1. [Insight acionável — uma frase]
2. [Insight acionável — uma frase]
3. [Insight acionável — uma frase]
4. [Insight acionável — uma frase]
5. [Insight acionável — uma frase]

=== OBJECTION NEUTRALIZER ===
[1-2 linhas respondendo a principal objeção do leitor antes do CTA]

=== CTA ===
[Resumo em 1 frase. Pergunta genuína e específica para gerar comentário.]

=== HASHTAGS ===
#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5

=== STATS ===
Total chars: [X]
Hook chars: [Y]
```

## Output Example

```
=== EMPRESA ===
TechSAT

=== TOM SELECIONADO ===
Tom 1 — Técnico Confiante: dados concretos, voz assertiva, orienta decisões operacionais

=== FRAMEWORK ===
PAS (Problem-Agitate-Solution)

=== DIAGNÓSTICO ===
Nível de consciência: problem-aware (sabe que existe roubo de carga, não sabe a escala)
Driver emocional: Medo — loss aversion em relação à operação e ao custo

=== HOOK ===
R$1,3 bilhão em cargas roubadas em 2024.

Seu concorrente que rastreia em tempo real ficou sabendo em 4 minutos.
Você levaria quanto tempo?

=== BODY ===
Levantamento da NTC publicado esta semana mostra crescimento de 18% nos roubos de carga no Brasil — maior alta em 5 anos.

O dado que me chamou atenção não é o número total. É a concentração:

78% dos incidentes aconteceram em corredores previamente mapeados, em janelas horárias previsíveis.

Ou seja: não é azar. É informação que operações sem telemetria simplesmente não têm.

Implementamos monitoramento em tempo real em 12 operações de médio porte no último ano. O padrão é sempre o mesmo:

=== INSIGHTS ===
1. Alertas de desvio de rota chegam em média 2 minutos após a ocorrência — não na entrega
2. Histogramas de parada não programada viram evidência em caso de sinistro com a seguradora
3. Gestores de frota que têm dados por corredor negociaram prêmios de seguro até 35% menores
4. Motoristas sabem que há monitoramento — isso por si só reduz incidentes internos em 22%
5. Integração com ANTT permite conformidade automática de jornada, eliminando um vetor de multa

=== OBJECTION NEUTRALIZER ===
Se você acha que "já tenho GPS" é o mesmo que telemetria em tempo real — essa é exatamente a brecha que o mercado não consegue ver.

=== CTA ===
A proteção mais cara é a que você percebe que precisava depois do incidente.

Como sua frota detecta desvio de rota hoje — e em quanto tempo você recebe o alerta?

=== HASHTAGS ===
#gestaodefrotas #logistica #segurancadecarga #telemetria #techsat

=== STATS ===
Total chars: 1.847
Hook chars: 174
```

## Quality Criteria

- [ ] Hook ≤ 210 chars e passa o scroll-stop test
- [ ] Post inteiramente em 1ª pessoa
- [ ] Parágrafos de 1-2 frases com espaçamento entre blocos
- [ ] 3-5 insights acionáveis e numerados
- [ ] Objection neutralizer presente antes do CTA
- [ ] CTA é pergunta genuína e específica (não retórica)
- [ ] Nenhum link no corpo do post
- [ ] 3-5 hashtags na última linha, separados do body
- [ ] Total < 3.000 chars
- [ ] Tom selecionado mantido do hook ao CTA

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Hook começa com "Num mundo cada vez mais...", "Em tempos de transformação..." ou qualquer clichê de abertura
2. Há um link URL no corpo do post (não nos comentários)
