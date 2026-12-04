---
task: "Create Visuals"
order: 1
input: |
  - instagram_content: Estrutura completa de slides do carrossel (de instagram-content.md)
  - company_context: Contexto e paleta da marca (de company.md)
output: |
  - visuals_report: Relatório técnico com sistema de design documentado + paths dos arquivos HTML gerados + screenshots verificadas
---

# Create Visuals

Davi Digital transforma a estrutura de slides criada por Isabela Impacto em arquivos HTML/CSS auto-contidos, renderizados como imagens JPEG 1080×1440px via Playwright. Processo: definir sistema de design → gerar HTML slide a slide → renderizar → verificar visualmente → entregar relatório.

## Process

1. **Ler instagram-content.md:** Identificar todos os slides (headline, supporting text, accent keywords, background por slide). Identificar a empresa (TechSAT ou TalentMind) para aplicar a paleta correta.

2. **Definir e documentar o sistema de design:** Antes de escrever qualquer HTML, documentar: (a) paleta de cores com hex values (primária, secundária, destaque, fundo claro, fundo escuro, texto), (b) tipografia (família, sizes: hero/heading/body/caption, weights), (c) espaçamento (base unit, content margins), (d) grid (estrutura de colunas ou single-column), (e) elementos visuais (border-radius, shadows, padrões decorativos).

3. **Gerar HTML do Slide 1 (capa):** Criar arquivo slide-01.html auto-contido. Body 1080×1440px. CSS inline. Google Fonts via @import. Layout com CSS Grid ou Flexbox. Verificar todos os tamanhos de fonte (mínimos: hero 58px, heading 43px, body 34px). Verificar contraste WCAG AA (4.5:1).

4. **Renderizar Slide 1 e verificar:** Iniciar servidor HTTP, navegar ao slide-01.html no Playwright, redimensionar para 1080×1440, tirar screenshot. Inspecionar visualmente: texto legível? Cores corretas? Sem conteúdo cortado? Layout equilibrado? Se OK, prosseguir para slide 2.

5. **Gerar e renderizar slides restantes:** Para cada slide, criar arquivo HTML com o mesmo sistema de design. Alternar backgrounds (light/dark/accent) conforme especificado em instagram-content.md. Accent keywords recebem cor de destaque.

6. **Parar o servidor após o lote completo.**

7. **Gerar o relatório:** Documentar sistema de design, listar todos os arquivos gerados com paths, confirmar que todos os slides foram renderizados e verificados.

## Output Format

```
RELATÓRIO VISUAL — DAVI DIGITAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SISTEMA DE DESIGN
Empresa: [TechSAT / TalentMind]
Plataforma: Instagram Feed (1080×1440px)

Cores:
  Primária (fundo escuro): #[hex]
  Secundária (destaque): #[hex]
  Texto: #[hex]
  Muted: #[hex]
  Highlight: #[hex]

Tipografia:
  Família: '[Font]', sans-serif (via Google Fonts)
  Hero: [px] / [weight]
  Heading: [px] / [weight]
  Body: [px] / [weight]
  Caption: [px] / [weight]

Espaçamento:
  Base unit: [px]
  Content margin: [px]
  Section gap: [px]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SLIDES GERADOS

| Slide | Arquivo     | Background | Verificado | Observação |
|-------|-------------|------------|------------|------------|
| 1     | slide-01.html | dark      | ✓          |            |
| 2     | slide-02.html | light     | ✓          |            |
...

SCREENSHOTS SALVAS
[lista de paths das imagens renderizadas]

STATUS FINAL
[N] slides gerados e verificados. Sistema de design consistente aplicado.
```

## Output Example

```
RELATÓRIO VISUAL — DAVI DIGITAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SISTEMA DE DESIGN
Empresa: TalentMind
Plataforma: Instagram Feed (1080×1440px)
Slides: 7 (capa + 5 conteúdo + CTA)

Cores:
  Primária (fundo escuro): #1A1035 (roxo profundo — identidade TalentMind)
  Destaque: #7C3AED (roxo médio — accent, keywords, botões)
  Texto principal: #FFFFFF
  Texto muted: #A0A0C0
  Fundo claro: #F8F7FF
  Texto escuro em fundo claro: #1A1035

Tipografia:
  Família: 'Inter', sans-serif (via Google Fonts @import)
  Hero: 62px / 700 weight (capa)
  Heading: 46px / 700 weight (headlines dos slides)
  Body: 34px / 500 weight (supporting text)
  Caption: 24px / 500 weight (fonte da notícia, CTA)

Espaçamento:
  Base unit: 24px
  Content margin: 72px (3× base)
  Section gap: 48px (2× base)

Rationale: Roxo escuro com accent violeta posiciona TalentMind como marca premium de tecnologia científica. Inter é legível em mobile a 34px+ e tem autoridade sem ser pesada.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SLIDES GERADOS

| Slide | Arquivo       | Background | Verificado | Observação                      |
|-------|---------------|------------|------------|---------------------------------|
| 1     | slide-01.html | dark       | ✓          | Capa verificada — contraste OK  |
| 2     | slide-02.html | light      | ✓          | Keyword "14% de precisão" em roxo|
| 3     | slide-03.html | dark       | ✓          |                                 |
| 4     | slide-04.html | accent     | ✓          | Fundo roxo médio, texto branco  |
| 5     | slide-05.html | light      | ✓          |                                 |
| 6     | slide-06.html | dark       | ✓          |                                 |
| 7     | slide-07.html | dark       | ✓          | CTA com logo TalentMind         |

SCREENSHOTS SALVAS
squads/conteudo-techsat-talentmind/output/slide-01.jpeg
squads/conteudo-techsat-talentmind/output/slide-02.jpeg
squads/conteudo-techsat-talentmind/output/slide-03.jpeg
squads/conteudo-techsat-talentmind/output/slide-04.jpeg
squads/conteudo-techsat-talentmind/output/slide-05.jpeg
squads/conteudo-techsat-talentmind/output/slide-06.jpeg
squads/conteudo-techsat-talentmind/output/slide-07.jpeg

STATUS FINAL
7 slides gerados e verificados. Sistema de design consistente aplicado. Todas as fontes acima do mínimo de plataforma. Contraste WCAG AA verificado em todos os slides.
```

## Quality Criteria

- [ ] Sistema de design documentado antes do primeiro arquivo HTML
- [ ] Todos os HTMLs auto-contidos (sem dependências externas exceto Google Fonts @import)
- [ ] body { width: 1080px; height: 1440px } em todos os slides
- [ ] Hero ≥ 58px, Heading ≥ 43px, Body ≥ 34px, Caption ≥ 24px em todos os slides
- [ ] Contraste WCAG AA (4.5:1) verificado
- [ ] Slide 1 renderizado e visualmente inspecionado antes do lote
- [ ] Nenhum texto placeholder em nenhum slide
- [ ] Relatório inclui tabela de slides com status de verificação

## Veto Conditions

Rejeitar e refazer se QUALQUER um for verdadeiro:
1. Qualquer slide contém texto menor que 20px (hard floor de plataforma)
2. HTML contém dependências externas além de Google Fonts @import (CDN, JS, imagens hostadas)
