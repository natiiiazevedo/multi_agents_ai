import { useEffect, useState } from "react";
import { api } from "./api";
import { Sidebar } from "./components/Sidebar";
import { ChatView } from "./components/ChatView";
import { OrgChart } from "./components/OrgChart";
import { CostsPanel } from "./components/CostsPanel";
import { OverviewPanel } from "./components/OverviewPanel";
import { MemoriaPanel } from "./components/MemoriaPanel";
import { AuditoriaPanel } from "./components/AuditoriaPanel";
import { ProjetosPanel } from "./components/ProjetosPanel";
import { AgentesPanel } from "./components/AgentesPanel";
import { SettingsPanel } from "./components/SettingsPanel";
import type { AgentInfo, Thread, UploadedImage, View } from "./types";

export function App() {
  const [agents, setAgents] = useState<AgentInfo[]>([]);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [selectedThread, setSelectedThread] = useState<Thread | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<View>("overview");
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    api
      .getAgents()
      .then((a) => {
        setAgents(a);
        setConnected(true);
      })
      .catch((e) => {
        setError(e.message);
        setConnected(false);
      });
    api.getThreads().then(setThreads).catch((e) => setError(e.message));

    const interval = setInterval(() => {
      api.getAgents().then(() => setConnected(true)).catch(() => setConnected(false));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  async function refreshThreads() {
    const list = await api.getThreads();
    setThreads(list);
    return list;
  }

  async function handleSelectAgent(slug: string) {
    setError(null);
    setView("chat");
    const existing = threads.find((t) => t.mode === "direct" && t.agentSlug === slug);
    if (existing) {
      setSelectedThread(existing);
      return;
    }
    try {
      const thread = await api.createThread("direct", slug);
      setThreads((prev) => [...prev, thread]);
      setSelectedThread(thread);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao criar conversa");
    }
  }

  async function handleSelectThread(id: string) {
    setError(null);
    setView("chat");
    try {
      const thread = await api.getThread(id);
      setSelectedThread(thread);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao abrir conversa");
    }
  }

  async function handleNewOrchestrate() {
    setError(null);
    setView("chat");
    try {
      const title = `Pedido geral — ${new Date().toLocaleString("pt-BR")}`;
      const thread = await api.createThread("orchestrate", undefined, title);
      setThreads((prev) => [...prev, thread]);
      setSelectedThread(thread);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao criar pedido geral");
    }
  }

  async function handleSend(text: string, images: UploadedImage[]) {
    if (!selectedThread) return;
    setSending(true);
    setError(null);
    setSelectedThread({
      ...selectedThread,
      messages: [
        ...selectedThread.messages,
        {
          role: "user",
          text,
          images: images.length > 0 ? images.map((img) => img.url) : undefined,
          createdAt: new Date().toISOString(),
        },
      ],
    });
    try {
      const { thread } = await api.sendMessage(selectedThread.id, text, images);
      setSelectedThread(thread);
      await refreshThreads();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao enviar mensagem");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="app">
      <Sidebar
        threads={threads}
        selectedThreadId={selectedThread?.id ?? null}
        view={view}
        connected={connected}
        onSelectThread={handleSelectThread}
        onNewOrchestrate={handleNewOrchestrate}
        onSelectView={setView}
      />
      <div className="main-column">
        {error && <div className="error-banner">{error}</div>}
        {view === "overview" && <OverviewPanel agents={agents} onOpenChat={handleSelectAgent} />}
        {view === "chat" && <ChatView thread={selectedThread} sending={sending} onSend={handleSend} />}
        {view === "agentes" && <AgentesPanel agents={agents} onSelectAgent={handleSelectAgent} />}
        {view === "orgchart" && <OrgChart agents={agents} onSelectAgent={handleSelectAgent} />}
        {view === "costs" && <CostsPanel agents={agents} />}
        {view === "memoria" && <MemoriaPanel />}
        {view === "auditoria" && <AuditoriaPanel />}
        {view === "projetos" && <ProjetosPanel agents={agents} />}
        {view === "settings" && <SettingsPanel />}
      </div>
    </div>
  );
}
