import express from "express";
import cors from "cors";
import { listAgents } from "./agents.js";
import { runClaude } from "./claudeRunner.js";
import { createThread, getThread, listThreads, saveThread } from "./threads.js";
import { computeCosts } from "./costs.js";
import { listMemory } from "./memory.js";
import { listAudit } from "./audit.js";
import { listTasks, createTask, updateTask, deleteTask } from "./tasks.js";
import { computeOverview } from "./overview.js";
import { listSettings, updateEnv } from "./settings.js";
import { uploadImage, uploadedFileInfo } from "./uploads.js";
import { UPLOADS_DIR } from "./paths.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(UPLOADS_DIR));

const PORT = process.env.PORTAL_SERVER_PORT ? Number(process.env.PORTAL_SERVER_PORT) : 4317;

app.get("/api/agents", (_req, res) => {
  res.json(listAgents());
});

app.get("/api/threads", (_req, res) => {
  res.json(listThreads());
});

app.get("/api/costs", (_req, res) => {
  res.json(computeCosts());
});

app.get("/api/overview", (_req, res) => {
  res.json(computeOverview());
});

app.get("/api/memory", (_req, res) => {
  res.json(listMemory());
});

app.get("/api/audit", (_req, res) => {
  res.json(listAudit());
});

app.get("/api/settings", (_req, res) => {
  res.json(listSettings());
});

app.post("/api/settings", (req, res) => {
  const { updates } = req.body ?? {};
  if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
    res.status(400).json({ error: "updates deve ser um objeto { VAR_NAME: valor }" });
    return;
  }
  for (const [key, value] of Object.entries(updates)) {
    if (typeof value !== "string") {
      res.status(400).json({ error: `valor de ${key} deve ser string` });
      return;
    }
  }
  updateEnv(updates as Record<string, string>);
  res.json(listSettings());
});

app.get("/api/tasks", (_req, res) => {
  res.json(listTasks());
});

app.post("/api/tasks", (req, res) => {
  const { title, assignedAgent } = req.body ?? {};
  if (!title || typeof title !== "string") {
    res.status(400).json({ error: "title é obrigatório" });
    return;
  }
  res.json(createTask(title, assignedAgent));
});

app.patch("/api/tasks/:id", (req, res) => {
  const { status, assignedAgent, notes, title } = req.body ?? {};
  const task = updateTask(req.params.id, { status, assignedAgent, notes, title });
  if (!task) {
    res.status(404).json({ error: "Tarefa não encontrada" });
    return;
  }
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const ok = deleteTask(req.params.id);
  if (!ok) {
    res.status(404).json({ error: "Tarefa não encontrada" });
    return;
  }
  res.json({ ok: true });
});

app.post("/api/uploads", (req, res) => {
  uploadImage(req, res, (err) => {
    if (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Falha no upload" });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: "Nenhum arquivo enviado" });
      return;
    }
    res.json(uploadedFileInfo(req.file));
  });
});

app.get("/api/threads/:id", (req, res) => {
  const thread = getThread(req.params.id);
  if (!thread) {
    res.status(404).json({ error: "Thread não encontrada" });
    return;
  }
  res.json(thread);
});

app.post("/api/threads", (req, res) => {
  const { mode, agentSlug, title } = req.body ?? {};
  if (mode !== "direct" && mode !== "orchestrate") {
    res.status(400).json({ error: "mode deve ser 'direct' ou 'orchestrate'" });
    return;
  }
  if (mode === "direct" && !agentSlug) {
    res.status(400).json({ error: "agentSlug é obrigatório no modo direct" });
    return;
  }
  const thread = createThread(mode, agentSlug, title || (mode === "direct" ? agentSlug : "Pedido geral"));
  res.json(thread);
});

app.post("/api/threads/:id/messages", async (req, res) => {
  const thread = getThread(req.params.id);
  if (!thread) {
    res.status(404).json({ error: "Thread não encontrada" });
    return;
  }
  const { message, images } = req.body ?? {};
  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "message é obrigatório" });
    return;
  }
  const imageAttachments: { url: string; path: string }[] = Array.isArray(images) ? images : [];

  thread.messages.push({
    role: "user",
    text: message,
    images: imageAttachments.length > 0 ? imageAttachments.map((img) => img.url) : undefined,
    createdAt: new Date().toISOString(),
  });
  saveThread(thread);

  const messageForClaude =
    imageAttachments.length > 0
      ? `${message}\n\n[Imagens anexadas pelo usuário — use a ferramenta Read para visualizar]\n${imageAttachments
          .map((img) => `- ${img.path}`)
          .join("\n")}`
      : message;

  try {
    const result = await runClaude({
      message: messageForClaude,
      agentSlug: thread.mode === "direct" ? thread.agentSlug : undefined,
      sessionId: thread.sessionId,
    });

    thread.sessionId = result.sessionId;
    const assistantMessage = {
      role: "assistant" as const,
      text: result.reply,
      agentsCalled: result.agentsCalled,
      costUsd: result.costUsd,
      createdAt: new Date().toISOString(),
    };
    thread.messages.push(assistantMessage);
    saveThread(thread);

    res.json({ message: assistantMessage, thread });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Erro desconhecido" });
  }
});

app.listen(PORT, () => {
  console.log(`Opensquad Portal server rodando em http://localhost:${PORT}`);
});
