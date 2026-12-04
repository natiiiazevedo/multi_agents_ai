import fs from "node:fs";
import path from "node:path";
import { listAgents } from "./agents.js";
import { MEMORY_DIR } from "./paths.js";

export interface MemoryEntry {
  slug: string;
  exists: boolean;
  content: string;
  updatedAt: string | null;
}

/** Reads the real .claude/agents/memory/{slug}.md files — never fabricated, only what agents actually wrote. */
export function listMemory(): MemoryEntry[] {
  return listAgents().map(({ slug }) => {
    const file = path.join(MEMORY_DIR, `${slug}.md`);
    if (!fs.existsSync(file)) {
      return { slug, exists: false, content: "", updatedAt: null };
    }
    const content = fs.readFileSync(file, "utf-8");
    const stat = fs.statSync(file);
    return { slug, exists: true, content, updatedAt: stat.mtime.toISOString() };
  });
}
