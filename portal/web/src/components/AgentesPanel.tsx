import { useEffect, useState } from "react";
import { api } from "../api";
import type { AgentCostSummary, AgentInfo } from "../types";
import { tagFor } from "../agentTags";
import { departmentFor } from "../orgChart";

interface Props {
  agents: AgentInfo[];
  onSelectAgent: (slug: string) => void;
}

export function AgentesPanel({ agents, onSelectAgent }: Props) {
  const [costs, setCosts] = useState<AgentCostSummary[]>([]);
  const [filter, setFilter] = useState("Todos");

  useEffect(() => {
    api.getCosts().then(setCosts);
  }, []);

  const costBySlug = new Map(costs.map((c) => [c.slug, c]));
  const areas = ["Todos", ...Array.from(new Set(agents.map((a) => departmentFor(a.slug))))];
  const filtered = filter === "Todos" ? agents : agents.filter((a) => departmentFor(a.slug) === filter);

  return (
    <div className="page">
      <h1 className="page-title">Agentes</h1>
      <p className="page-subtitle">Catálogo, departamento e atividade real de cada agente da plataforma.</p>

      <div className="chips">
        {areas.map((area) => (
          <button key={area} className={`chip${filter === area ? " on" : ""}`} onClick={() => setFilter(area)}>
            {area}
          </button>
        ))}
      </div>

      <div className="agent-grid">
        {filtered.map((agent) => {
          const cost = costBySlug.get(agent.slug);
          return (
            <article key={agent.slug} className="agent-card" onClick={() => onSelectAgent(agent.slug)}>
              <header>
                <div className="agent-card-title">
                  <span className="tag">{tagFor(agent.slug)}</span>
                  <h3>{agent.slug}</h3>
                </div>
                <span className={`pill${cost ? " ok" : " idle"}`}>{cost ? "ativo" : "em espera"}</span>
              </header>
              <p>{agent.description}</p>
              <div className="agent-card-meta">
                <span>{cost ? `${cost.messageCount} mensagens` : "sem atividade"}</span>
                <span>{cost ? `$${cost.totalCostUsd.toFixed(3)}` : "$0.000"}</span>
                <span>{departmentFor(agent.slug)}</span>
              </div>
              <div className="agent-card-tools">
                {agent.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
