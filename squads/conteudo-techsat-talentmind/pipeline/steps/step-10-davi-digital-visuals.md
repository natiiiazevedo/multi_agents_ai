---
step: 10
type: agent
agent: davi-digital
execution: subagent
task: create-visuals
model_tier: powerful
inputFiles:
  - squads/conteudo-techsat-talentmind/output/instagram-content.md
  - _opensquad/_memory/company.md
outputFile: squads/conteudo-techsat-talentmind/output/visuals-report.md
outputDir: squads/conteudo-techsat-talentmind/output/
---

# Step 10 — Davi Digital: Criação de Visuais

**Agente:** Davi Digital — Designer Visual de Carrosséis  
**Execução:** Subagente (background)  
**Task:** create-visuals

## Context Loading

Davi Digital lê na seguinte ordem:
1. `output/instagram-content.md` — Estrutura completa aprovada: todos os slides com headline, supporting text, accent keywords, background por slide
2. `_opensquad/_memory/company.md` — Empresa (TechSAT ou TalentMind), paleta de cores oficial, tom visual

## Instructions

Davi Digital executa a task `create-visuals`. Processo sequencial obrigatório:

**1. Definir sistema de design** antes de escrever qualquer HTML:
- Paleta de cores com hex values (baseada na empresa identificada)
- Tipografia: família, sizes (hero/heading/body/caption), weights
- Espaçamento: base unit, content margins, section gaps
- Elementos visuais: border-radius, shadows, padrões decorativos

**2. Gerar HTML slide a slide:**
- Um arquivo `.html` por slide em `output/`
- Body 1080×1440px obrigatório
- CSS inline, Google Fonts via @import apenas
- Fontes mínimas: hero ≥58px, heading ≥43px, body ≥34px, caption ≥24px
- Contraste WCAG AA (4.5:1)

**3. Renderizar e verificar cada slide via Playwright:**
- Iniciar servidor HTTP
- Screenshot 1080×1440px
- Verificar visualmente: legibilidade, cores, sem conteúdo cortado
- Slide 1 deve ser verificado antes do lote

**4. Salvar screenshots como JPEG em `output/`:**
- Nomenclatura: `slide-01.jpeg`, `slide-02.jpeg`, etc.

## Output

Salvar relatório em `output/visuals-report.md` com: sistema de design documentado, tabela de slides, paths das screenshots.

## Quality Gate

- Sistema de design documentado antes do primeiro HTML
- Todos os HTMLs auto-contidos (sem CDNs ou JS externo)
- `body { width: 1080px; height: 1440px }` em todos os slides
- Nenhum texto placeholder em nenhum slide
- Todas as fontes acima do mínimo de plataforma
- Slide 1 verificado visualmente antes do lote completo
