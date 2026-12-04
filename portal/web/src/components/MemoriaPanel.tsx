import { useEffect, useState } from "react";
import { api } from "../api";
import type { MemoryEntry } from "../types";
import { tagFor } from "../agentTags";
import { renderMarkdown } from "../markdown";

export function MemoriaPanel() {
  const [entries, setEntries] = useState<MemoryEntry[] | null>(null);

  useEffect(() => {
    api.getMemory().then(setEntries);
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">Memória</h1>
      <p className="page-subtitle">
        O que cada agente realmente registrou em <code>.claude/agents/memory/*.md</code> — só aparece aqui o que já foi
        confirmado explicitamente em alguma conversa, nunca inferência.
      </p>

      {!entries && <div className="sidebar-empty">carregando…</div>}

      {entries && (
        <div className="memory-list">
          {entries.map((e) => (
            <div key={e.slug} className="card memory-card">
              <div className="memory-card-header">
                <span className="tag">{tagFor(e.slug)}</span>
                <span className="memory-card-slug">{e.slug}</span>
                {e.exists ? (
                  <span className="pill ok">atualizado em {new Date(e.updatedAt!).toLocaleDateString("pt-BR")}</span>
                ) : (
                  <span className="pill idle">sem memória ainda</span>
                )}
              </div>
              {e.exists ? (
                <div className="memory-card-content">{renderMarkdown(e.content)}</div>
              ) : (
                <p className="memory-card-empty">
                  Esse agente ainda não teve nenhuma preferência ou definição confirmada explicitamente pela usuária.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
