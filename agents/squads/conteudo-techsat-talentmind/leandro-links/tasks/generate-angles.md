---
task: "Generate Angles"
order: 1
input: |
  - selected_news: A notícia escolhida pelo usuário no checkpoint anterior (de research-brief-run.md)
output: |
  - angles: 5 ângulos distintos com título, hook de exemplo e driver emocional, salvos em angles.md
---

# Generate Angles

Leandro Links transforma a notícia selecionada em 5 ângulos de conteúdo emocionalmente distintos. Cada ângulo é uma perspectiva diferente sobre o MESMO fato — não são 5 notícias diferentes, são 5 maneiras de contar a mesma notícia para públicos ou objetivos diferentes. O usuário escolhe um ângulo no checkpoint seguinte antes de qualquer conteúdo ser produzido.

## Process

1. **Ler a notícia selecionada:** Extrair o dado central, o contexto, a implicação para o setor e a relevância para TechSAT ou TalentMind. Identificar qual empresa (ou ambas) o conteúdo vai servir.

2. **Mapear os 5 ângulos universais:** Para cada ângulo (Medo, Oportunidade, Educacional, Contrário, Inspiracional), gerar: (a) um título/tema do ângulo, (b) um exemplo de hook de abertura (1-2 frases, realistas), (c) o driver emocional principal, (d) o formato mais adequado para esse ângulo (LinkedIn, Instagram, WhatsApp).

3. **Verificar distinção entre ângulos:** Se dois ângulos geram hooks parecidos, um deles precisa ser reformulado. Cada ângulo deve produzir uma primeira frase completamente diferente dos outros 4.

4. **Checar aderência à marca:** O ângulo faz sentido para TechSAT OU TalentMind? O vocabulário e o exemplo de hook estão no universo correto da marca?

5. **Salvar e apresentar:** Escrever o arquivo angles.md com todos os 5 ângulos estruturados. Apresentar o resultado ao usuário e aguardar a escolha no checkpoint seguinte.

## Output Format

```
ÂNGULOS DE CONTEÚDO
Notícia base: [Título da notícia selecionada]
Empresa: TechSAT / TalentMind
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ÂNGULO 1 — MEDO (Loss Aversion)
Tema: [O que o público perde se não agir]
Hook exemplo: "[Primeira frase que abriria o post com esse ângulo]"
Driver emocional: Medo de perda / proteção do que já se tem
Melhor para: [LinkedIn / Instagram / WhatsApp]

ÂNGULO 2 — OPORTUNIDADE (Achievement + Status)
Tema: [O que o público ganha agindo agora]
Hook exemplo: "[Primeira frase com esse ângulo]"
Driver emocional: Desejo de vantagem competitiva / reconhecimento
Melhor para: [LinkedIn / Instagram / WhatsApp]

ÂNGULO 3 — EDUCACIONAL (Curiosidade)
Tema: [O que o público vai aprender]
Hook exemplo: "[Primeira frase educativa]"
Driver emocional: Curiosidade / desenvolvimento profissional
Melhor para: [LinkedIn / Instagram / WhatsApp]

ÂNGULO 4 — CONTRÁRIO (Cognitive Dissonance)
Tema: [A crença estabelecida que o conteúdo vai questionar]
Hook exemplo: "[Primeira frase que contradiz o senso comum]"
Driver emocional: Dissonância cognitiva / desejo de estar certo
Melhor para: [LinkedIn / Instagram / WhatsApp]

ÂNGULO 5 — INSPIRACIONAL (Belonging + Identity)
Tema: [Qual transformação o público vai querer alcançar]
Hook exemplo: "[Primeira frase que mostra quem o público pode ser]"
Driver emocional: Pertencimento / identidade profissional / aspiração
Melhor para: [LinkedIn / Instagram / WhatsApp]
```

## Output Example

```
ÂNGULOS DE CONTEÚDO
Notícia base: Roubos de carga no Brasil somam R$1,3 bilhão em 2024 — maior alta em 5 anos
Empresa: TechSAT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ÂNGULO 1 — MEDO (Loss Aversion)
Tema: Sua frota está na lista dos 18% que cresceram em 2024?
Hook exemplo: "R$1,3 bilhão em cargas roubadas no ano passado. Seu concorrente que rastreia em tempo real ficou sabendo em 4 minutos. Você levaria quanto tempo?"
Driver emocional: Medo de perda — a frota sem monitoramento é a frota exposta
Melhor para: LinkedIn, WhatsApp

ÂNGULO 2 — OPORTUNIDADE (Achievement + Status)
Tema: Frotas monitoradas pagam 35% menos de seguro. E isso é só o começo.
Hook exemplo: "Enquanto o mercado discute o crescimento do roubo de carga, empresas com telemetria em tempo real estão negociando prêmios 35% menores com as seguradoras. A janela está aberta."
Driver emocional: Vantagem competitiva — quem age agora colhe antes dos outros
Melhor para: LinkedIn

ÂNGULO 3 — EDUCACIONAL (Curiosidade)
Tema: Como funciona a telemetria que detecta desvios em menos de 2 minutos
Hook exemplo: "73% dos roubos de carga acontecem em corredores mapeáveis com antecedência. Aqui está como o sistema funciona — e por que ele reage antes que o problema se agrave."
Driver emocional: Curiosidade + desejo de entender a solução que existe
Melhor para: Instagram Feed, WhatsApp

ÂNGULO 4 — CONTRÁRIO (Cognitive Dissonance)
Tema: Rastreamento GPS não protege sua frota. Telemetria sim.
Hook exemplo: "Se você ainda acha que ter um 'GPS no caminhão' é suficiente, o relatório da NTC vai te surpreender. Rastreamento de localização e telemetria operacional são produtos completamente diferentes."
Driver emocional: Dissonância — questionar a crença de que "já tenho GPS, estou protegido"
Melhor para: LinkedIn, Instagram Feed

ÂNGULO 5 — INSPIRACIONAL (Belonging + Identity)
Tema: Gestores de frota que tomam decisões com dados, não com sustos
Hook exemplo: "Existe uma categoria de empresa de logística que não fica sabendo do roubo pela ligação do motorista — fica sabendo pelo alerta automático gerado 8 minutos antes. Esse é o tipo de operação que vamos construir."
Driver emocional: Identidade — pertencer ao grupo dos gestores que operam com inteligência
Melhor para: LinkedIn, Instagram Reels
```

## Quality Criteria

- [ ] Exatamente 5 ângulos gerados — nem mais, nem menos
- [ ] Cada ângulo tem: tema, hook exemplo (1-2 frases completas e realistas), driver emocional, plataforma recomendada
- [ ] Os 5 hooks de exemplo são completamente distintos entre si — nenhum começa com ideia similar
- [ ] A empresa correta (TechSAT ou TalentMind) está clara no cabeçalho
- [ ] Os exemplos de hook estão no vocabulário e tom da marca correta

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Dois ou mais ângulos geram hooks com estrutura ou ideia similar — não são ângulos distintos
2. Os ângulos ignoram a notícia selecionada e falam de outro assunto
