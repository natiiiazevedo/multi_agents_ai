import { spawn } from "node:child_process";
import readline from "node:readline";
import { PROJECT_ROOT } from "./paths.js";

export interface AgentCall {
  subagentType: string;
  description: string;
}

export interface ClaudeRunResult {
  reply: string;
  sessionId: string;
  costUsd: number;
  agentsCalled: AgentCall[];
}

export interface ClaudeRunOptions {
  message: string;
  /** Direct mode: pin the session to a single native subagent persona. Omit for orchestrate mode. */
  agentSlug?: string;
  /** Resume a previous session for multi-turn conversation. */
  sessionId?: string;
}

const RUN_TIMEOUT_MS = 5 * 60 * 1000;

export function runClaude(opts: ClaudeRunOptions): Promise<ClaudeRunResult> {
  const args = [
    "-p",
    opts.message,
    "--output-format",
    "stream-json",
    "--permission-mode",
    "acceptEdits",
    "--verbose",
  ];

  if (opts.sessionId) {
    args.push("--resume", opts.sessionId);
  } else if (opts.agentSlug) {
    args.push("--agent", opts.agentSlug);
  }

  return new Promise((resolve, reject) => {
    const child = spawn("claude", args, { cwd: PROJECT_ROOT });

    const agentsCalled: AgentCall[] = [];
    let finalResult: { result: string; session_id: string; total_cost_usd?: number } | null = null;
    let stderr = "";

    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("claude CLI timed out"));
    }, RUN_TIMEOUT_MS);

    const rl = readline.createInterface({ input: child.stdout });
    rl.on("line", (line) => {
      if (!line.trim()) return;
      let event: any;
      try {
        event = JSON.parse(line);
      } catch {
        return; // ignore non-JSON lines
      }

      if (event.type === "assistant") {
        const blocks = event.message?.content ?? [];
        for (const block of blocks) {
          if (block.type === "tool_use" && block.name === "Agent") {
            agentsCalled.push({
              subagentType: block.input?.subagent_type ?? "desconhecido",
              description: block.input?.description ?? "",
            });
          }
        }
      }

      if (event.type === "result") {
        finalResult = {
          result: event.result ?? "",
          session_id: event.session_id,
          total_cost_usd: event.total_cost_usd,
        };
      }
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      if (!finalResult) {
        reject(new Error(`claude CLI exited with code ${code}: ${stderr || "sem saída"}`));
        return;
      }
      resolve({
        reply: finalResult.result,
        sessionId: finalResult.session_id,
        costUsd: finalResult.total_cost_usd ?? 0,
        agentsCalled,
      });
    });
  });
}
