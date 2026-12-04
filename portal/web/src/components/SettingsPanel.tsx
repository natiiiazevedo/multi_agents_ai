import { useEffect, useState } from "react";
import { api } from "../api";
import type { SkillSettings } from "../types";

export function SettingsPanel() {
  const [skills, setSkills] = useState<SkillSettings[] | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);

  const refresh = () => api.getSettings().then(setSkills);

  useEffect(() => {
    refresh();
  }, []);

  function setDraft(name: string, value: string) {
    setDrafts((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave(skill: SkillSettings) {
    const updates: Record<string, string> = {};
    for (const field of skill.env) {
      const value = drafts[field.name];
      if (value) updates[field.name] = value;
    }
    if (Object.keys(updates).length === 0) return;

    setSavingSlug(skill.slug);
    try {
      await api.updateSettings(updates);
      setDrafts((prev) => {
        const next = { ...prev };
        for (const field of skill.env) delete next[field.name];
        return next;
      });
      await refresh();
      setSavedSlug(skill.slug);
      setTimeout(() => setSavedSlug(null), 2500);
    } finally {
      setSavingSlug(null);
    }
  }

  return (
    <div className="page">
      <h1 className="page-title">Configurações</h1>
      <p className="page-subtitle">
        Credenciais dos sistemas que os agentes usam. Gravadas direto em <code>.env</code> (nunca commitado no git) — nada
        aqui fica salvo nem exibido de volta na tela, só se a variável já está configurada ou não.
      </p>

      {!skills && <div className="sidebar-empty">carregando…</div>}
      {skills && skills.length === 0 && <div className="sidebar-empty">(nenhuma skill com configuração pendente)</div>}

      {skills && skills.length > 0 && (
        <div className="settings-list">
          {skills.map((skill) => {
            const allConfigured = skill.env.every((f) => f.configured);
            return (
              <div key={skill.slug} className="card settings-card">
                <header>
                  <div className="agent-card-title">
                    <h3>{skill.slug}</h3>
                  </div>
                  <span className={`pill ${allConfigured ? "ok" : "idle"}`}>{allConfigured ? "configurado" : "pendente"}</span>
                </header>
                <p>{skill.description}</p>
                <div className="settings-fields">
                  {skill.env.map((field) => (
                    <label key={field.name} className="settings-field">
                      <span>
                        {field.label}
                        {field.configured && <span className="settings-field-ok"> · já configurado</span>}
                      </span>
                      <input
                        type={field.secret ? "password" : "text"}
                        placeholder={field.configured ? "•••••••• (deixe em branco para manter)" : field.name}
                        value={drafts[field.name] ?? ""}
                        onChange={(e) => setDraft(field.name, e.target.value)}
                        autoComplete="off"
                      />
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  className="settings-save-btn"
                  disabled={savingSlug === skill.slug}
                  onClick={() => handleSave(skill)}
                >
                  {savingSlug === skill.slug ? "salvando…" : savedSlug === skill.slug ? "salvo ✓" : "salvar"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
