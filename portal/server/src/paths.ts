import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// portal/server/src -> project root is three levels up
export const PROJECT_ROOT = path.resolve(__dirname, "../../..");
export const AGENTS_DIR = path.join(PROJECT_ROOT, ".claude", "agents");
export const MEMORY_DIR = path.join(AGENTS_DIR, "memory");
export const THREADS_DIR = path.resolve(__dirname, "../data/threads");
export const TASKS_FILE = path.resolve(__dirname, "../data/tasks.json");
export const UPLOADS_DIR = path.resolve(__dirname, "../data/uploads");
