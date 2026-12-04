import { useEffect, useState } from "react";
import { api } from "../api";
import type { AuditEntry } from "../types";
import { tagFor } from "../agentTags";

export function AuditoriaPanel() {
  const [entries, setEntries] = useState<AuditEntry[] | null>(null);

  useEffect(() => {
    api.getAudit().then(setEntries);
  }, []);

  const who = (e: AuditEntry) => {
    if (e.role === "user") return "natália";
    if (e.agentsCalled && e.agentsCalled.length > 0) return e.agentsCalled.map((a) => a.subagentType).join(", ");
    return e.agentSlug ?? "orquestrador";
  };

  return (
    <div className="page">
      <h1 className="page-title">Auditoria</h1>
      <p className="page-subtitle">
        Linha do tempo real de tudo que foi dito e feito — sem aprovações ou regras simuladas, só o que de fato aconteceu.
      </p>

      {!entries && <div className="sidebar-empty">carregando…</div>}
      {entries && entries.length === 0 && <div className="sidebar-empty">(nenhuma atividade ainda)</div>}

      {entries && entries.length > 0 && (
        <table className="costs-table audit-table">
          <thead>
            <tr>
              <th>quando</th>
              <th>quem</th>
              <th>ação</th>
              <th className="num">custo</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id}>
                <td className="audit-when">{new Date(e.createdAt).toLocaleString("pt-BR")}</td>
                <td>
                  <span className="tag">{tagFor(e.role === "user" ? "natalia" : who(e))}</span> {who(e)}
                </td>
                <td className="audit-preview">{e.preview}</td>
                <td className="num">{e.costUsd ? `$${e.costUsd.toFixed(4)}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
