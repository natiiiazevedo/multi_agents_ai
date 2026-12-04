import { listAgents } from "./agents.js";
import { listThreads } from "./threads.js";
import { computeCosts } from "./costs.js";
import { listTasks } from "./tasks.js";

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

/** Buckets the last 7 local days (oldest first) and sums `pick(msg)` per day — no fabricated values. */
function lastSevenDays<T>(
  threads: ReturnType<typeof listThreads>,
  pick: (msg: ReturnType<typeof listThreads>[number]["messages"][number]) => number,
): { date: string; value: number }[] {
  const totals = new Map<string, number>();

  for (const thread of threads) {
    for (const msg of thread.messages) {
      const date = msg.createdAt.slice(0, 10);
      totals.set(date, (totals.get(date) ?? 0) + pick(msg));
    }
  }

  const days: { date: string; value: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const date = d.toISOString().slice(0, 10);
    days.push({ date, value: totals.get(date) ?? 0 });
  }
  return days;
}

function computeActivity(threads: ReturnType<typeof listThreads>): ActivityDay[] {
  return lastSevenDays(threads, () => 1).map(({ date, value }) => ({ date, count: value }));
}

function computeCostActivity(threads: ReturnType<typeof listThreads>): CostDay[] {
  return lastSevenDays(threads, (msg) => msg.costUsd ?? 0).map(({ date, value }) => ({ date, costUsd: value }));
}

export function computeOverview(): Overview {
  const threads = listThreads();
  const messageCount = threads.reduce((s, t) => s + t.messages.length, 0);
  const totalCostUsd = computeCosts().reduce((s, c) => s + c.totalCostUsd, 0);
  const openTasks = listTasks().filter((t) => t.status !== "concluido").length;
  return {
    agentCount: listAgents().length,
    threadCount: threads.length,
    messageCount,
    totalCostUsd,
    openTasks,
    activity: computeActivity(threads),
    costActivity: computeCostActivity(threads),
  };
}
