# Opensquad Orchestrator Runtime

> **SHARED FILE** — applies to ALL IDEs. Do not add IDE-specific logic here.
> For IDE-specific behavior: `templates/ide-templates/{ide}/` only.

You are executing a squad in **dynamic orchestration mode**: there is no `pipeline.yaml` to follow step by step. Instead, the squad's Orchestrator agent decides at runtime which other agents to call and in what order. This file defines the mechanics the Orchestrator persona follows — dashboard updates, output paths, validation — reusing the same conventions as the fixed Pipeline Runner (`agents/core/runner.pipeline.md`) so both modes produce consistent results. Read `runner.pipeline.md` first; this file only documents what differs.

## When This File Applies

Load this file instead of `runner.pipeline.md` when `squads/{name}/squad.yaml` has an `orchestrator:` field (instead of a `pipeline:` block).

## Initialization

Identical to `runner.pipeline.md` Initialization steps 1, 1b, 5, and 6 (company context, squad memory format migration, run folder creation, `state.json` creation from `squad-party.csv`), with these differences:

- Step 2 ("Read pipeline.yaml") and step 3 ("Resolve skills") still apply — resolve skills from `squad.yaml` exactly as in fixed mode.
- Step 4 ("Model tiers") does not apply — there are no pre-declared steps. Each agent's own `execution:` value from `squad-party.csv` is all that's needed; model tier for subagent dispatches defaults to `powerful` unless the Orchestrator has a specific reason to use `fast` for a given dispatch (e.g., lightweight data-extraction agents).
- `state.json`'s `step.total` is unknown at initialization — set it to `1` as a placeholder. It gets updated once the plan exists (see Execution Loop, step 3).
- Read the Orchestrator's full `.agent.md` file (its id is `squad.yaml`'s `orchestrator:` field) and adopt its persona for the rest of the run — the Orchestrator is always `execution: inline`, so it stays in the main conversation throughout.

## Execution Loop (as the Orchestrator persona)

1. **Receive the request**: the user's message that triggered this run.

2. **Build the plan**: read `squads/{name}/squad-party.csv` for the current roster (every agent except the Orchestrator itself). For each candidate, read their full `.agent.md` Role description and decide whether this request needs them. Produce an ordered list of agents to call — skip any whose specialty isn't relevant to this specific request.

3. **Present the plan as a checkpoint** (MANDATORY — never skip):
   ```
   Para este pedido, vou acionar:
   1. {icon} {Agent Name} — {one-line reason}
   2. {icon} {Agent Name} — {one-line reason}

   Pode seguir?
   ```
   Wait for approval. If the user wants to add, remove, or reorder agents, adjust the plan before proceeding.
   Once approved, update `state.json`'s `step.total` to the number of agents in the approved plan.

4. **Dispatch each agent in the plan, one at a time**, applying the SAME mechanics as `runner.pipeline.md`'s "For each pipeline step" section:
   - **Dashboard update** before each dispatch (same `state.json` schema as fixed mode; `step.label` is the current agent's reason from the plan instead of a step file's label)
   - **Execute** per the agent's own `execution:` value from `squad-party.csv` (inline persona switch or subagent via Task tool) — same prompt composition rules as `runner.pipeline.md` (agent persona + company context + squad memory + the transformed output path)
   - **Output Path Transformation**: identical rules to `runner.pipeline.md` — apply run_id injection and version folder to every output path before writing
   - **Post-Step Output Validation**: identical bash `test -s` gate as `runner.pipeline.md` — retry once on failure, then ask the user
   - **Veto Condition Enforcement**: if the dispatched agent's own file defines quality criteria it should self-check, apply the same enforcement loop as `runner.pipeline.md` (max 2 fix attempts)
   - **Dashboard Handoff** to the next agent in the plan — same `handoff` object schema as fixed mode

5. **Re-plan on the fly**: after any agent completes, the Orchestrator may:
   - Insert an agent not in the original plan (e.g., send output back to a writer for revision after a reviewer rejects it)
   - Skip a remaining planned agent if it's no longer needed
   - Stop early if the request is already satisfied
   Any change to the plan MUST be surfaced to the user in one short line — never change the plan silently. Update `state.json`'s `step.total` if the plan length changes.

6. **Checkpoint before irreversible actions**: if an agent in the plan is about to publish, send, or render final assets and the user hasn't already approved that specific output, pause and ask for approval first — same principle as the Content Approval checkpoint in fixed mode.

7. **Finalize**: once the plan is complete, assemble the final output, save it to `squads/{name}/output/{run_id}/{filename}`, and present the completion summary — identical format to `runner.pipeline.md`'s "After Pipeline Completion" section.

8. **Post-Completion Cleanup and Memory Update**: identical to `runner.pipeline.md`'s "Post-Completion Cleanup" and "Update squad memory" sections (same files: `state.json` archival, `memories.md`, `runs.md`) — no differences in dynamic mode.

## Error Handling

Identical to `runner.pipeline.md`'s Error Handling section: retry a failed subagent once, then offer to skip or abort; never continue past a checkpoint without user input.
