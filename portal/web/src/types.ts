export interface AgentInfo {
  slug: string;
  name: string;
  description: string;
  tools: string[];
}

export interface AgentCall {
  subagentType: string;
  description: string;
}

export interface ThreadMessage {
  role: "user" | "assistant";
  text: string;
  images?: string[];
  agentsCalled?: AgentCall[];
  costUsd?: number;
  createdAt: string;
}

export interface UploadedImage {
  url: string;
  path: string;
}

export type ThreadMode = "direct" | "orchestrate";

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

export interface AgentCostSummary {
  slug: string;
  totalCostUsd: number;
  messageCount: number;
  lastUsedAt: string | null;
}

export type View = "overview" | "chat" | "orgchart" | "agentes" | "costs" | "memoria" | "auditoria" | "projetos" | "settings";

export interface MemoryEntry {
  slug: string;
  exists: boolean;
  content: string;
  updatedAt: string | null;
}

export interface AuditEntry {
  id: string;
  createdAt: string;
  threadId: string;
  threadTitle: string;
  mode: ThreadMode;
  role: "user" | "assistant";
  agentSlug?: string;
  agentsCalled?: AgentCall[];
  preview: string;
  costUsd?: number;
}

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

export interface ActivityDay {
  date: string;
  count: number;
}

export interface CostDay {
  date: string;
  costUsd: number;
}

export interface Overview {
  agentCount: number;
  threadCount: number;
  messageCount: number;
  totalCostUsd: number;
  openTasks: number;
  activity: ActivityDay[];
  costActivity: CostDay[];
}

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
