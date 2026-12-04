import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { THREADS_DIR } from "./paths.js";
import type { AgentCall } from "./claudeRunner.js";

export type ThreadMode = "direct" | "orchestrate";

export interface ThreadMessage {
  role: "user" | "assistant";
  text: string;
  images?: string[];
  agentsCalled?: AgentCall[];
  costUsd?: number;
  createdAt: string;
}

export interface Thread {
  id: string;
  mode: ThreadMode;
  agentSlug?: string;
  title: string;
  sessionId?: string;
  messages: ThreadMessage[];
  createdAt: string;
  updatedAt: string;
}

function ensureDir() {
  fs.mkdirSync(THREADS_DIR, { recursive: true });
}

function filePath(id: string): string {
  return path.join(THREADS_DIR, `${id}.json`);
}

export function listThreads(): Thread[] {
  ensureDir();
  return fs
    .readdirSync(THREADS_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(THREADS_DIR, f), "utf-8")) as Thread)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getThread(id: string): Thread | null {
  ensureDir();
  const p = filePath(id);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, "utf-8"));
}

export function createThread(mode: ThreadMode, agentSlug: string | undefined, title: string): Thread {
  ensureDir();
  const now = new Date().toISOString();
  const thread: Thread = {
    id: crypto.randomUUID(),
    mode,
    agentSlug,
    title,
    messages: [],
    createdAt: now,
    updatedAt: now,
  };
  saveThread(thread);
  return thread;
}

export function saveThread(thread: Thread): void {
  ensureDir();
  thread.updatedAt = new Date().toISOString();
  fs.writeFileSync(filePath(thread.id), JSON.stringify(thread, null, 2));
}
