import { listThreads } from "./threads.js";

export interface AuditEntry {
  id: string;
  createdAt: string;
  threadId: string;
  threadTitle: string;
  mode: "direct" | "orchestrate";
  role: "user" | "assistant";
  agentSlug?: string;
  agentsCalled?: { subagentType: string; description: string }[];
  preview: string;
  costUsd?: number;
}

function preview(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > 140 ? flat.slice(0, 137) + "…" : flat;
}

/** Flattens every message from every thread into one real, chronological timeline — no fabricated rows. */
export function listAudit(): AuditEntry[] {
  const entries: AuditEntry[] = [];

  for (const thread of listThreads()) {
    thread.messages.forEach((msg, i) => {
      entries.push({
        id: `${thread.id}-${i}`,
        createdAt: msg.createdAt,
        threadId: thread.id,
        threadTitle: thread.title,
        mode: thread.mode,
        role: msg.role,
        agentSlug: thread.mode === "direct" ? thread.agentSlug : undefined,
        agentsCalled: msg.agentsCalled,
        preview: preview(msg.text),
        costUsd: msg.costUsd,
      });
    });
  }

  return entries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
