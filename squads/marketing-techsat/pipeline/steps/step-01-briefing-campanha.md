---
step: "01"
type: checkpoint
title: "Briefing de Campanha"
outputFile: "squads/marketing-techsat/output/briefing.md"
---

# Step 01 — Briefing de Campanha

Checkpoint de entrada do pipeline. Coleta as informações essenciais da campanha antes de iniciar a criação. O output deste checkpoint alimenta o Sandro Stratégia no Step 02.

## Checkpoint Questions

Apresentar as seguintes perguntas usando `AskUserQuestion`:

**Pergunta 1: Qual é o objetivo desta campanha?**
- Captação de novos clientes (frota B2B no RS/SC)
- Reativação de ex-clientes (reconexão com base inativa)
- Ambos (segmentação diferente por canal)

**Pergunta 2: Qual é o tema central da campanha?**
- Redução de custo / eficiência de combustível
- Segurança de frota / prevenção de acidentes
- Rastreamento em tempo real / visibilidade operacional
- (Outro — campo livre para descrever)

## Output Format

```markdown
# Briefing de Campanha

**Objetivo:** [captacao | reativacao | ambos]
**Tema:** [tema escolhido]
**Público-alvo:** [derivado do objetivo — novo gestor de frota B2B / ex-cliente / ambos]
**Período:** [data de geração]
**Canais:** WhatsApp, Email, LinkedIn, Instagram
**Observações:** [campo livre para notas adicionais se o usuário forneceu]
```

## Output Example

```markdown
# Briefing de Campanha

**Objetivo:** captacao
**Tema:** Redução de custo / eficiência de combustível
**Público-alvo:** Gestores de frota B2B com 20-100 veículos no RS/SC, sem rastreamento ativo ou com rastreamento básico sem telemetria
**Período:** 2026-06-09
**Canais:** WhatsApp, Email, LinkedIn, Instagram
**Observações:** Foco em frotas de transporte de cargas e distribuidoras. Evitar mencionar carros de passeio ou motoboys — público-alvo são gestores de frotas de caminhões.
```
