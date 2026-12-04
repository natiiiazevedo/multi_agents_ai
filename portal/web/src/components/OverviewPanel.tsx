import { useEffect, useState } from "react";
import { api } from "../api";
import type { AgentCostSummary, AgentInfo, Overview } from "../types";
import { OrchestrationMap } from "./OrchestrationMap";
import { MessagesDonut } from "./MessagesDonut";
import { ActivityChart } from "./ActivityChart";
import { CycleFlow } from "./CycleFlow";
import { Sparkline } from "./Sparkline";

interface Props {
  agents: AgentInfo[];
  onOpenChat: (slug: string) => void;
}

export function OverviewPanel({ agents, onOpenChat }: Props) {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [costs, setCosts] = useState<AgentCostSummary[]>([]);

  useEffect(() => {
    api.getOverview().then(setOverview);
    api.getCosts().then(setCosts);
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">Visão geral</h1>
      <p className="page-subtitle">Indicadores reais do uso do portal — nada simulado.</p>

      {!overview && <div className="sidebar-empty">carregando…</div>}

      {overview && (
        <div className="kpis">
          <div className="kpi">
            <small>Agentes ativos</small>
            <b>{overview.agentCount}</b>
          </div>
          <div className="kpi">
            <small>Conversas</small>
            <b>{overview.threadCount}</b>
          </div>
          <div className="kpi">
            <small>Mensagens trocadas</small>
            <b>{overview.messageCount}</b>
            <Sparkline values={overview.activity.map((d) => d.count)} />
          </div>
          <div className="kpi">
            <small>Custo acumulado</small>
            <b>${overview.totalCostUsd.toFixed(2)}</b>
            <Sparkline values={overview.costActivity.map((d) => d.costUsd)} />
          </div>
          <div className="kpi">
            <small>Tarefas em aberto</small>
            <b>{overview.openTasks}</b>
          </div>
        </div>
      )}

      {agents.length > 0 && <OrchestrationMap agents={agents} costs={costs} onOpenChat={onOpenChat} />}

      <div className="charts-grid">
        <section className="card">
          <h2 className="card-header">
            Mensagens por agente <span className="pill">dado real</span>
          </h2>
          <MessagesDonut costs={costs} />
        </section>
        <section className="card">
          <h2 className="card-header">
            Atividade — últimos 7 dias <span className="pill">dado real</span>
          </h2>
          {overview ? <ActivityChart activity={overview.activity} /> : <div className="sidebar-empty">carregando…</div>}
        </section>
      </div>

      <section className="card" style={{ marginTop: 16 }}>
        <h2 className="card-header">
          Como funciona um pedido aqui <span className="pill">fluxo real</span>
        </h2>
        <CycleFlow />
      </section>
    </div>
  );
}
