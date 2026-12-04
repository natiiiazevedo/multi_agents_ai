import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { TASKS_FILE } from "./paths.js";

export type TaskStatus = "aberto" | "andamento" | "concluido";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  assignedAgent?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

function load(): Task[] {
  if (!fs.existsSync(TASKS_FILE)) return [];
  return JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8"));
}

function save(tasks: Task[]): void {
  fs.mkdirSync(path.dirname(TASKS_FILE), { recursive: true });
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

export function listTasks(): Task[] {
  return load().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function createTask(title: string, assignedAgent?: string): Task {
  const tasks = load();
  const now = new Date().toISOString();
  const task: Task = { id: crypto.randomUUID(), title, status: "aberto", assignedAgent, createdAt: now, updatedAt: now };
  tasks.push(task);
  save(tasks);
  return task;
}

export function updateTask(id: string, patch: Partial<Pick<Task, "status" | "assignedAgent" | "notes" | "title">>): Task | null {
  const tasks = load();
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  // Object.assign would overwrite existing fields with `undefined` for keys the
  // caller omitted — only apply keys the caller actually sent a value for.
  for (const key of Object.keys(patch) as (keyof typeof patch)[]) {
    const value = patch[key];
    if (value !== undefined) {
      (task as unknown as Record<string, unknown>)[key] = value;
    }
  }
  task.updatedAt = new Date().toISOString();
  save(tasks);
  return task;
}

export function deleteTask(id: string): boolean {
  const tasks = load();
  const next = tasks.filter((t) => t.id !== id);
  if (next.length === tasks.length) return false;
  save(next);
  return true;
}
