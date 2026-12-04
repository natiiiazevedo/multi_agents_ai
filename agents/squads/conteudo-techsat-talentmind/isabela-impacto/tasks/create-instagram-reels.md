---
task: "Create Instagram Reels"
order: 2
input: |
  - selected_angle: Ângulo aprovado (de angles.md)
  - news_context: Dados da notícia (de research-brief-run.md)
  - tone: Tom selecionado
output: |
  - instagram_reel: Roteiro completo do Reel com hook (0-2s), setup (2-5s), delivery, CTA + legenda + hashtags + nota de áudio
---

# Create Instagram Reels

Isabela Impacto cria o roteiro completo do Instagram Reel baseado no ângulo aprovado. O Reel é o formato de descoberta do Instagram — ele alcança não-seguidores. O roteiro é estruturado segundo a segundo, com indicação de visual, fala e texto de overlay. O design de loop e os subtítulos são obrigatórios.

## Process

1. **Confirmar a empresa e o ângulo:** TechSAT ou TalentMind? Qual ângulo foi aprovado? Qual é o hook natural desse ângulo em formato de vídeo?

2. **Definir a duração-alvo:** Para máxima taxa de conclusão, mirar 15-30 segundos. Estimar o tempo de cada seção antes de escrever o script.

3. **Criar o HOOK (0-2s):** O que aparece na tela nos primeiros 2 segundos? Text overlay que gera curiosidade imediata ou promessa de valor. Fala que não precisa de contexto. Se a pessoa não sabe quem você é, o hook ainda funciona?

4. **Escrever SETUP (2-5s):** Contexto rápido e eficiente. 1-2 frases. O que o Reel vai mostrar e por que vale continuar assistindo.

5. **Escrever DELIVERY (5-30s):** A entrega de valor. Para cada segmento de 3-5 segundos: descrição visual (corte, ângulo, B-roll) + script falado + texto de overlay. Manter a variedade de visual — cortes frequentes seguram a atenção.

6. **Escrever CTA (últimos 3-5s):** Uma ação específica. Não "siga-nos para mais conteúdo". Sim: "Comenta qual é a maior dificuldade de gestão de frota", "Manda esse vídeo pra um gestor de RH que ainda decide pelo instinto".

7. **Projetar o loop:** Como o final do Reel conecta visualmente ou narrativamente ao início? Reels com loop têm mais replays — replays são sinal forte de algoritmo.

8. **Escrever a legenda e hashtags:** Primeiros 125 chars como hook. Hashtags ao final.

9. **Adicionar nota de áudio:** Sugestão de áudio trending relevante OU instrução para áudio original. Áudio trending dá bump nas impressões quando contextualmente adequado.

## Output Format

```
=== EMPRESA ===
[TechSAT / TalentMind]

=== DURAÇÃO ESTIMADA ===
[X segundos]

=== REEL SCRIPT ===

HOOK (0-2s):
[Visual]: [O que aparece na tela — texto overlay, ação, cena]
[Audio]: [Palavras faladas OU indicação de som/música]
[Text Overlay]: [Texto na tela — máx 10 palavras]

SETUP (2-5s):
[Visual]: [Cena ou transição de contexto]
[Script]: [Fala — 1-2 frases máx]

DELIVERY (5-[X]s):
[Visual - corte 1]: [Descrição do shot]
[Script - corte 1]: [Fala]
[Text Overlay - corte 1]: [Texto na tela, se houver]

[Visual - corte 2]: [Descrição]
[Script - corte 2]: [Fala]
[Text Overlay - corte 2]: [Texto, se houver]

[... continuar até o final da delivery ...]

CTA ([Y]s até o final):
[Visual]: [Frame final ou gesto]
[Script]: [Fala — uma ação específica]
[Text Overlay]: [Texto do CTA na tela]

=== DESIGN DE LOOP ===
[Como o final conecta ao início para incentivar replay]

=== LEGENDA ===
[Hook — 125 chars]

[Contexto expandido]

[Pergunta ou CTA]

=== HASHTAGS ===
#hashtag1 ... #hashtagN

=== NOTA DE ÁUDIO ===
[Sugestão de áudio trending relevante OU instrução para áudio original]
```

## Output Example

```
=== EMPRESA ===
TechSAT

=== DURAÇÃO ESTIMADA ===
22 segundos

=== REEL SCRIPT ===

HOOK (0-2s):
[Visual]: Notificação de alerta piscando na tela de um celular com mapa de rota
[Audio]: [Som de alerta/notificação]
[Text Overlay]: "Seu motorista acabou de desviar da rota."

SETUP (2-5s):
[Visual]: Corte para gestor de frota olhando para o celular com expressão de controle
[Script]: "Você descobriria em 2 minutos ou em 2 horas?"

DELIVERY (5-20s):
[Visual - corte 1]: Tela de dashboard de rastreamento com trajetória em tempo real
[Script - corte 1]: "Com telemetria em tempo real, o alerta chega antes do problema escalar."
[Text Overlay - corte 1]: "Alerta em 2 minutos"

[Visual - corte 2]: Gráfico de comparação — operação com monitoramento vs. sem
[Script - corte 2]: "Frotas monitoradas têm 61% menos incidentes em corredores de risco."
[Text Overlay - corte 2]: "61% menos incidentes"

[Visual - corte 3]: Notificação de recuperação de veículo
[Script - corte 3]: "E quando o pior acontece, a telemetria é a primeira evidência para a seguradora."
[Text Overlay - corte 3]: "Proteção operacional"

CTA (20-22s):
[Visual]: Gesto apontando para a câmera
[Script]: "Qual é o tempo de resposta da sua frota hoje?"
[Text Overlay]: "Comenta aqui embaixo 👇"

=== DESIGN DE LOOP ===
O último frame (gesto apontando + pergunta) conecta visualmente ao hook inicial (notificação de alerta) — ambos usam fundo de interface de celular. O loop incentiva replay para processar os dados dos cortes intermediários.

=== LEGENDA ===
Seu motorista desviou da rota. Em quanto tempo você saberia?

Com telemetria em tempo real: 2 minutos. Sem: quando o motorista ligar — se ligar.

61% menos incidentes em frotas com monitoramento ativo. Os dados mudam a operação.

Qual é o tempo de resposta da sua frota hoje?

=== HASHTAGS ===
#gestaodefrotas #telemetria #logistica #rastreamento #frotas #segurancaveicular

=== NOTA DE ÁUDIO ===
Áudio trending sugerido: sons de notificação de urgência/alerta (atualizar com trending da semana). Alternativa: áudio original gravado com voz firme e direta — adequado para conteúdo técnico-operacional TechSAT.
```

## Quality Criteria

- [ ] Hook 0-2s entrega curiosidade ou promessa sem precisar de contexto prévio
- [ ] Duração estimada entre 15-30 segundos
- [ ] Script inclui indicação de subtítulos (text overlays por corte)
- [ ] Cortes/variações de visual a cada 3-5 segundos
- [ ] CTA específico e acionável nos últimos 3-5 segundos
- [ ] Design de loop descrito explicitamente
- [ ] Legenda com hook nos primeiros 125 chars

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Hook começa com logo da marca, "Oi galera" ou qualquer elemento não-informativo nos primeiros 2 segundos
2. Duração estimada acima de 60 segundos
