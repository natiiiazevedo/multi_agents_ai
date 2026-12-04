import { useEffect, useState } from "react";
import { api } from "../api";
import type { AgentCostSummary, AgentInfo } from "../types";
import { tagFor } from "../agentTags";

interface Props {
  agents: AgentInfo[];
}

export function CostsPanel({ agents }: Props) {
  const [costs, setCosts] = useState<AgentCostSummary[] | null>(null);

  useEffect(() => {
    api.getCosts().then(setCosts);
  }, []);

  const total = costs?.reduce((sum, c) => sum + c.totalCostUsd, 0) ?? 0;
  const max = costs?.reduce((m, c) => Math.max(m, c.totalCostUsd), 0) ?? 0;
  const nameFor = (slug: string) => agents.find((a) => a.slug === slug)?.slug ?? slug;

  return (
    <div className="page">
      <h1 className="page-title">Custos</h1>
      <p className="page-subtitle">
        Pedidos gerais acionam vários agentes numa única chamada da CLI — o custo reportado é da chamada inteira, dividido
        igualmente entre os agentes acionados. Os valores abaixo são uma aproximação, não uma medição exata por agente.
      </p>

      {!costs && <div className="sidebar-empty">carregando…</div>}
      {costs && costs.length === 0 && <div className="sidebar-empty">(nenhuma conversa ainda)</div>}

      {costs && costs.length > 0 && (
        <table className="costs-table">
          <thead>
            <tr>
              <th>agente</th>
              <th className="num">chamadas</th>
              <th>share</th>
              <th className="num">custo</th>
              <th>última atividade</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((c) => (
              <tr key={c.slug}>
                <td>
                  <span className="tag">{tagFor(c.slug)}</span> {nameFor(c.slug)}
                </td>
                <td className="num">{c.messageCount}</td>
                <td>
                  <div className="cost-bar-cell">
                    <div className="cost-bar-track">
                      <div className="cost-bar-fill" style={{ width: `${max > 0 ? (c.totalCostUsd / max) * 100 : 0}%` }} />
                    </div>
                  </div>
                </td>
                <td className="num">${c.totalCostUsd.toFixed(4)}</td>
                <td>{c.lastUsedAt ? new Date(c.lastUsedAt).toLocaleString("pt-BR") : "—"}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>total</td>
              <td className="num">{costs.reduce((s, c) => s + c.messageCount, 0)}</td>
              <td></td>
              <td className="num">${total.toFixed(4)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  );
}
