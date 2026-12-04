import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { PROJECT_ROOT } from "./paths.js";

const SKILLS_DIR = path.join(PROJECT_ROOT, ".claude", "skills");
const ENV_FILE = path.join(PROJECT_ROOT, ".env");

export interface EnvField {
  name: string;
  label: string;
  secret: boolean;
  configured: boolean;
}

export interface SkillSettings {
  slug: string;
  name: string;
  description: string;
  env: EnvField[];
}

function parseFrontmatter(content: string): Record<string, unknown> {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  return YAML.parse(match[1]) ?? {};
}

function readEnvFile(): Record<string, string> {
  if (!fs.existsSync(ENV_FILE)) return {};
  const lines = fs.readFileSync(ENV_FILE, "utf-8").split("\n");
  const vars: Record<string, string> = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    vars[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
  }
  return vars;
}

/** Lists only skills that declare an `env:` field in their frontmatter — skills with no
 * external-system config (e.g. edicao-video, which depends on a local tool, not a credential)
 * are intentionally excluded from Settings. */
export function listSettings(): SkillSettings[] {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  const envVars = readEnvFile();

  return fs
    .readdirSync(SKILLS_DIR)
    .filter((f) => fs.existsSync(path.join(SKILLS_DIR, f, "SKILL.md")))
    .map((slug) => {
      const content = fs.readFileSync(path.join(SKILLS_DIR, slug, "SKILL.md"), "utf-8");
      let fm: Record<string, unknown>;
      try {
        fm = parseFrontmatter(content);
      } catch {
        return null;
      }
      const envList = Array.isArray(fm.env) ? (fm.env as { name: string; label: string; secret?: boolean }[]) : [];
      if (envList.length === 0) return null;
      return {
        slug,
        name: typeof fm.name === "string" ? fm.name : slug,
        description: typeof fm.description === "string" ? fm.description : "",
        env: envList.map((e) => ({
          name: e.name,
          label: e.label,
          secret: !!e.secret,
          configured: !!envVars[e.name] && envVars[e.name].length > 0,
        })),
      };
    })
    .filter((s): s is SkillSettings => s !== null)
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

/** Writes only the given keys into .env, preserving every other line untouched. */
export function updateEnv(updates: Record<string, string>): void {
  const existingLines = fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, "utf-8").split("\n") : [];
  const seen = new Set<string>();
  const nextLines: string[] = [];

  for (const line of existingLines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      nextLines.push(line);
      continue;
    }
    const eq = trimmed.indexOf("=");
    const key = eq === -1 ? trimmed : trimmed.slice(0, eq);
    if (Object.prototype.hasOwnProperty.call(updates, key)) {
      nextLines.push(`${key}=${updates[key]}`);
      seen.add(key);
    } else {
      nextLines.push(line);
    }
  }

  for (const [key, value] of Object.entries(updates)) {
    if (!seen.has(key)) nextLines.push(`${key}=${value}`);
  }

  fs.writeFileSync(ENV_FILE, nextLines.join("\n").replace(/\n+$/, "\n"));
}
