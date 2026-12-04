# Opensquad — Project Instructions

This project uses **Opensquad**, a multi-agent orchestration framework.

## Quick Start

Type `/opensquad` to open the main menu, or use any of these commands:
- `/opensquad create` — Create a new squad
- `/opensquad run <name>` — Run a squad
- `/opensquad help` — See all commands

## Directory Structure

- `agents/` — All agent and skill definitions, consolidated for easy deployment (e.g. to a VPS)
- `agents/core/` — Opensquad core files: architect, pipeline runner, skills engine, prompts, best-practices (do not modify manually)
- `agents/skills/` — Installed skills, shared across all squads
- `agents/squads/{name}/` — Per-squad agent definitions (`.agent.md` files)
- `_opensquad/` — Opensquad runtime state (do not modify manually)
- `_opensquad/_memory/` — Persistent memory (company context, preferences)
- `squads/` — User-created squads (pipeline, output, squad-level memory)
- `squads/{name}/_investigations/` — Sherlock content investigations (profile analyses)
- `squads/{name}/output/` — Generated content and files
- `_opensquad/_browser_profile/` — Persistent browser sessions (login cookies, localStorage)

## How It Works

1. The `/opensquad` skill is the entry point for all interactions
2. The **Architect** agent creates and modifies squads
3. During squad creation, the **Sherlock** investigator can analyze reference profiles (Instagram, YouTube, Twitter/X, LinkedIn) to extract real content patterns
4. Each squad runs in one of two modes, chosen at creation time:
   - **Fixed pipeline** (default) — the **Pipeline Runner** executes a static sequence of steps from `pipeline.yaml`
   - **Dynamic orchestrator** — an **Orchestrator** agent decides at runtime which agents to call and in what order, instead of a fixed sequence
5. Agents communicate via persona switching (inline) or subagents (background)
6. Checkpoints pause execution for user input/approval

## Rules

- Always use `/opensquad` commands to interact with the system
- Do not manually edit files in `agents/core/` unless you know what you're doing
- Squad YAML files can be edited manually if needed, but prefer using `/opensquad edit`
- Company context in `_opensquad/_memory/company.md` is loaded for every squad run

## Native Agent Team (`.claude/agents/`)

Separate from Opensquad squads, this project also has a team of native Claude Code subagents in `.claude/agents/`, covering business operations for TechSAT + TalentMind: `comercial-sdr`, `analista-comercial`, `marketing-criador-de-conteudo`, `customer-success`, `analista-de-desempenho`, `analista-de-concorrencia`, and `orquestrador`. This is a trimmed subset of the full team (comercial, atendimento e análise) — it intentionally excludes the marketing-copy/SEO/tráfego pago/PR, financeiro and análise-de-mercado agents from the original project.

- **Routing is automatic**: the main Claude session reads each agent's `description` field and decides which one(s) to invoke via the Agent tool — no extra setup needed, and this works the same whether running interactively or headlessly (e.g. `claude -p "..."` on a VPS, cron job).
- **`orquestrador`** is for ambiguous or multi-area requests where you want an explicit delegation plan before acting. It never calls other agents itself (subagents can't call subagents on this platform) — it only proposes the plan.
- **Memory**: each agent reads `.claude/agents/memory/{agent-name}.md` if it exists, for durable preferences/definitions confirmed by the user. These files are created on demand, only from explicit feedback — never from inference.
- These agents are independent of Opensquad's squad system (different file format, no pipeline/dashboard/checkpoint machinery) — lighter weight, for ad-hoc business tasks rather than content production pipelines.

### Skills (`.claude/skills/`)

Four of the native agents reference a dedicated native Claude Code Skill for their external-system integration: `crm` (comercial-sdr, analista-comercial), `helpdesk` + `whatsapp-business` (customer-success), `whatsapp-business` (comercial-sdr), `kpis-operacionais` (analista-de-desempenho), `erp-estoque` (not yet wired to an agent). **All are placeholders today** — no real system is connected (no credentials in `.env`). Each SKILL.md documents exactly what to fill in once a real system is chosen. Until then, agents ask the user for data directly instead of inventing numbers.

`imagem-ia` (DALL-E, OpenAI) is a **real, working skill** — not a placeholder — used by `marketing-criador-de-conteudo`. It needs `OPENAI_API_KEY` in `.env` (set via the Portal's Configurações page) to actually generate images; until then it tells the user it's pending instead of pretending to generate one.

`edicao-video` (ffmpeg, local) is a placeholder: ffmpeg/Homebrew are not installed on this machine (installing was deliberately deferred — don't install without asking again, it's a system-level change). Unlike the API-based placeholders it has no `env:` field (nothing to configure — it's a missing local binary, not a missing credential), so it doesn't appear on the Portal's Configurações page.

`marketing-criador-de-conteudo` additionally has the `Skill` tool and references the user-scope `marketing-skills` plugin (53 skills: CRO, copywriting, SEO, paid ads, PR, etc. — installed via `claude plugin install marketing-skills@marketingskills`). This plugin is separate from the Opensquad `skills/` directory and from the skills above — it's real, generic marketing know-how, not a TechSAT/TalentMind system integration.

## Portal (`portal/`)

A local web app for managing and chatting with the native agent team in `.claude/agents/`, independent of Opensquad. Visual direction follows an AI-agent-management-platform reference (light theme, Space Grotesk + IBM Plex Mono, dotted grid). See `portal/README.md` for how to run it and how it works (it wraps the `claude` CLI — `--agent <slug>` for direct chat, plain `-p` for the orchestrator to auto-route).

Nine areas: Visão geral (real KPIs + orchestration graph + real per-agent message donut + real 7-day activity bars + a static explainer of the real request flow), Agentes (catalog with department filter), Organograma (SVG hierarchy diagram), Projetos (real kanban), Memória (real agent memory files), Auditoria (real chronological log), Custos, Configurações (fills in each placeholder skill's `.env` vars, read from each SKILL.md's `env:` frontmatter), and Chat (direct or orchestrate, with real image attachments — the agent actually views them via the Read tool; no audio attachment yet, that needs a transcription step not installed). Everything is backed by real data — no section uses fabricated/demo content. Conversation, task, settings, and uploaded-image data live in `portal/server/data/` and the project's `.env` (gitignored).

## Browser Sessions

Opensquad uses a persistent Playwright browser profile to keep you logged into social media platforms.
- Sessions are stored in `_opensquad/_browser_profile/` (gitignored, private to you)
- First time accessing a platform, you'll log in manually once
- Subsequent runs will reuse your saved session
- **Important:** The native Claude Code Playwright plugin must be disabled. Opensquad uses its own `@playwright/mcp` server configured in `.mcp.json`.
