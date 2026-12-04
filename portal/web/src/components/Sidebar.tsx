import type { Thread, View } from "../types";
import { tagFor } from "../agentTags";

interface Props {
  threads: Thread[];
  selectedThreadId: string | null;
  view: View;
  connected: boolean;
  onSelectThread: (id: string) => void;
  onNewOrchestrate: () => void;
  onSelectView: (view: View) => void;
}

const NAV_ITEMS: { view: View; tag: string; label: string }[] = [
  { view: "overview", tag: "VG", label: "visão geral" },
  { view: "agentes", tag: "AG", label: "agentes" },
  { view: "orgchart", tag: "TR", label: "organograma" },
  { view: "projetos", tag: "PJ", label: "projetos" },
  { view: "memoria", tag: "ME", label: "memória" },
  { view: "auditoria", tag: "AU", label: "auditoria" },
  { view: "costs", tag: "$$", label: "custos" },
  { view: "settings", tag: "CF", label: "configurações" },
];

export function Sidebar({
  threads,
  selectedThreadId,
  view,
  connected,
  onSelectThread,
  onNewOrchestrate,
  onSelectView,
}: Props) {
  const orchestrateThreads = threads
    .filter((t) => t.mode === "orchestrate")
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <aside className="sidebar">
      <div className="vault-title">
        <span className={`status-dot${connected ? "" : " offline"}`} title={connected ? "server conectado" : "server offline"} />
        Opensquad<span className="blue">Portal</span>
      </div>

      <div className="section nav-section">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.view}
            className={`sidebar-item${view === item.view ? " active" : ""}`}
            onClick={() => onSelectView(item.view)}
          >
            <span className="tag">{item.tag}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="section">
        <div className="section-title">
          pedidos gerais
          <button className="new-thread-btn" onClick={onNewOrchestrate} title="Novo pedido geral">
            +
          </button>
        </div>
        {orchestrateThreads.length === 0 && <div className="sidebar-empty">(nenhum ainda)</div>}
        {orchestrateThreads.map((thread) => (
          <button
            key={thread.id}
            className={`sidebar-item${view === "chat" && thread.id === selectedThreadId ? " active" : ""}`}
            onClick={() => onSelectThread(thread.id)}
          >
            <span className="tag">{tagFor("orquestrador")}</span>
            <span className="sidebar-label">{thread.title}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
