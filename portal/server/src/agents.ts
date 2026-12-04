import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { AGENTS_DIR } from "./paths.js";

export interface AgentInfo {
  slug: string;
  name: string;
  description: string;
  tools: string[];
}

function parseFrontmatter(content: string): Record<string, unknown> {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  return YAML.parse(match[1]) ?? {};
}

export function listAgents(): AgentInfo[] {
  if (!fs.existsSync(AGENTS_DIR)) return [];

  return fs
    .readdirSync(AGENTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const content = fs.readFileSync(path.join(AGENTS_DIR, file), "utf-8");
      try {
        const fm = parseFrontmatter(content);
        const toolsRaw = typeof fm.tools === "string" ? fm.tools : "";
        return {
          slug,
          name: typeof fm.name === "string" ? fm.name : slug,
          description: typeof fm.description === "string" ? fm.description : "",
          tools: toolsRaw
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        };
      } catch (err) {
        console.error(`Frontmatter inválido em ${file}:`, err instanceof Error ? err.message : err);
        return { slug, name: slug, description: "(frontmatter inválido — ver logs do servidor)", tools: [] };
      }
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}
