import { listThreads } from "./threads.js";

export interface AgentCostSummary {
  slug: string;
  totalCostUsd: number;
  messageCount: number;
  lastUsedAt: string | null;
}

/**
 * Orchestrate-mode messages report one total cost for the whole claude invocation,
 * not a per-subagent breakdown — so when a message dispatched N agents, its cost is
 * split evenly across them. This is an approximation, surfaced as such in the UI.
 */
export function computeCosts(): AgentCostSummary[] {
  const byAgent = new Map<string, { totalCostUsd: number; messageCount: number; lastUsedAt: string | null }>();

  const bump = (slug: string, cost: number, at: string) => {
    const entry = byAgent.get(slug) ?? { totalCostUsd: 0, messageCount: 0, lastUsedAt: null };
    entry.totalCostUsd += cost;
    entry.messageCount += 1;
    if (!entry.lastUsedAt || at > entry.lastUsedAt) entry.lastUsedAt = at;
    byAgent.set(slug, entry);
  };

  for (const thread of listThreads()) {
    for (const msg of thread.messages) {
      if (msg.role !== "assistant") continue;
      const cost = msg.costUsd ?? 0;

      if (thread.mode === "direct" && thread.agentSlug) {
        bump(thread.agentSlug, cost, msg.createdAt);
        continue;
      }

      const called = msg.agentsCalled ?? [];
      if (called.length === 0) {
        bump("orquestrador", cost, msg.createdAt);
      } else {
        const share = cost / called.length;
        for (const call of called) {
          bump(call.subagentType, share, msg.createdAt);
        }
      }
    }
  }

  return Array.from(byAgent.entries())
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.totalCostUsd - a.totalCostUsd);
}
