import { useState } from "react";
import type { AgentCostSummary, AgentInfo } from "../types";
import { tagFor } from "../agentTags";

interface Props {
  agents: AgentInfo[];
  costs: AgentCostSummary[];
  onOpenChat: (slug: string) => void;
}

export function OrchestrationMap({ agents, costs, onOpenChat }: Props) {
  const orquestrador = agents.find((a) => a.slug === "orquestrador");
  const others = agents.filter((a) => a.slug !== "orquestrador");
  const [selected, setSelected] = useState<AgentInfo | null>(orquestrador ?? others[0] ?? null);

  if (!orquestrador) return null;

  const costBySlug = new Map(costs.map((c) => [c.slug, c]));
  const maxMessages = Math.max(1, ...costs.map((c) => c.messageCount));
  const radiusFor = (slug: string) => {
    const count = costBySlug.get(slug)?.messageCount ?? 0;
    return 22 + 16 * Math.sqrt(count / maxMessages);
  };

  const W = 640;
  const H = 420;
  const cx = W / 2;
  const cy = H / 2;
  const r = 155;

  const nodes = others.map((agent, i) => {
    const angle = (i / others.length) * 2 * Math.PI - Math.PI / 2;
    return { agent, x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), radius: radiusFor(agent.slug) };
  });

  return (
    <div className="card orch-map-card">
      <div className="card-header">
        Mapa de orquestração <span className="pill idle">clique em um agente · tamanho = atividade real</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="orch-map-svg" role="img" aria-label="Grafo com o orquestrador no centro conectado aos agentes">
        <circle cx={cx} cy={cy} r={40} className="orch-center-pulse" />
        {nodes.map(({ agent, x, y }, i) => {
          const active = (costBySlug.get(agent.slug)?.messageCount ?? 0) > 0;
          return (
            <line
              key={`l-${agent.slug}`}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              className={`orch-edge${active ? " active" : ""}`}
              style={active ? { animationDelay: `${(i % 5) * 0.2}s` } : undefined}
            />
          );
        })}
        {nodes.map(({ agent, x, y }, i) => {
          const active = (costBySlug.get(agent.slug)?.messageCount ?? 0) > 0;
          if (!active) return null;
          return (
            <circle key={`p-${agent.slug}`} r={3.5} className="orch-packet" style={{ animationDelay: `${(i % 5) * 0.4}s` }}>
              <animateMotion dur="2.4s" repeatCount="indefinite" path={`M${cx},${cy} L${x},${y}`} begin={`${(i % 5) * 0.4}s`} />
            </circle>
          );
        })}
        {nodes.map(({ agent, x, y, radius }) => {
          const active = (costBySlug.get(agent.slug)?.messageCount ?? 0) > 0;
          const isSelected = selected?.slug === agent.slug;
          return (
            <g
              key={agent.slug}
              className={`orch-node${isSelected ? " sel" : ""}`}
              onClick={() => setSelected(agent)}
              role="button"
              tabIndex={0}
            >
              {isSelected && (
                <rect
                  x={x - radius - 10}
                  y={y - radius - 10}
                  width={(radius + 10) * 2}
                  height={(radius + 10) * 2}
                  rx={10}
                  className="orch-select-reticle"
                />
              )}
              <circle cx={x} cy={y} r={radius} className="orch-node-ring" />
              <text x={x} y={y + 4} textAnchor="middle" className="orch-node-tag">
                {tagFor(agent.slug)}
              </text>
              {active && (
                <circle
                  cx={x + radius * 0.72}
                  cy={y - radius * 0.72}
                  r={4}
                  className="orch-status-ping"
                />
              )}
              <circle
                cx={x + radius * 0.72}
                cy={y - radius * 0.72}
                r={4}
                className={`orch-status-dot${active ? " active" : ""}`}
              />
            </g>
          );
        })}
        <g
          className={`orch-node orch-node-center${selected?.slug === orquestrador.slug ? " sel" : ""}`}
          onClick={() => setSelected(orquestrador)}
          role="button"
          tabIndex={0}
        >
          {selected?.slug === orquestrador.slug && (
            <rect x={cx - 50} y={cy - 50} width={100} height={100} rx={10} className="orch-select-reticle" />
          )}
          <circle cx={cx} cy={cy} r={40} className="orch-node-ring" />
          <text x={cx} y={cy + 4} textAnchor="middle" className="orch-node-tag">
            OR
          </text>
        </g>
      </svg>

      {selected && (
        <div className="orch-detail">
          <h3>{selected.slug}</h3>
          <span className="orch-detail-label">descrição</span>
          <span className="orch-detail-value">{selected.description}</span>
          <span className="orch-detail-label">ferramentas</span>
          <span className="orch-detail-value">{selected.tools.join(", ")}</span>
          <button type="button" className="orch-detail-btn" onClick={() => onOpenChat(selected.slug)}>
            conversar →
          </button>
        </div>
      )}
    </div>
  );
}
