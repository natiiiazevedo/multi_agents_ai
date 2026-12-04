import type {
  AgentCostSummary,
  AgentInfo,
  AuditEntry,
  MemoryEntry,
  Overview,
  SkillSettings,
  Task,
  TaskStatus,
  Thread,
  ThreadMode,
  UploadedImage,
} from "./types";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Erro ${res.status}`);
  }
  return res.json();
}

export const api = {
  getAgents: () => request<AgentInfo[]>("/agents"),
  getThreads: () => request<Thread[]>("/threads"),
  getCosts: () => request<AgentCostSummary[]>("/costs"),
  getOverview: () => request<Overview>("/overview"),
  getMemory: () => request<MemoryEntry[]>("/memory"),
  getAudit: () => request<AuditEntry[]>("/audit"),
  getThread: (id: string) => request<Thread>(`/threads/${id}`),
  createThread: (mode: ThreadMode, agentSlug?: string, title?: string) =>
    request<Thread>("/threads", {
      method: "POST",
      body: JSON.stringify({ mode, agentSlug, title }),
    }),
  sendMessage: (threadId: string, message: string, images?: UploadedImage[]) =>
    request<{ message: Thread["messages"][number]; thread: Thread }>(`/threads/${threadId}/messages`, {
      method: "POST",
      body: JSON.stringify({ message, images }),
    }),
  uploadImage: async (file: File): Promise<UploadedImage> => {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/uploads", { method: "POST", body: form });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error || `Erro ${res.status}`);
    }
    return res.json();
  },
  getTasks: () => request<Task[]>("/tasks"),
  createTask: (title: string, assignedAgent?: string) =>
    request<Task>("/tasks", { method: "POST", body: JSON.stringify({ title, assignedAgent }) }),
  updateTask: (id: string, patch: Partial<{ status: TaskStatus; assignedAgent: string; notes: string; title: string }>) =>
    request<Task>(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
  deleteTask: (id: string) => request<{ ok: true }>(`/tasks/${id}`, { method: "DELETE" }),
  getSettings: () => request<SkillSettings[]>("/settings"),
  updateSettings: (updates: Record<string, string>) =>
    request<SkillSettings[]>("/settings", { method: "POST", body: JSON.stringify({ updates }) }),
};
