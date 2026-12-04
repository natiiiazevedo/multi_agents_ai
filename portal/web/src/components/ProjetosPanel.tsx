import { useEffect, useState } from "react";
import { api } from "../api";
import type { AgentInfo, Task, TaskStatus } from "../types";
import { tagFor } from "../agentTags";

interface Props {
  agents: AgentInfo[];
}

const COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: "aberto", label: "Aberto" },
  { status: "andamento", label: "Em andamento" },
  { status: "concluido", label: "Concluído" },
];

export function ProjetosPanel({ agents }: Props) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");

  const refresh = () => api.getTasks().then(setTasks);

  useEffect(() => {
    refresh();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await api.createTask(title.trim(), assignee || undefined);
    setTitle("");
    setAssignee("");
    refresh();
  }

  async function move(task: Task, status: TaskStatus) {
    await api.updateTask(task.id, { status });
    refresh();
  }

  async function reassign(task: Task, assignedAgent: string) {
    await api.updateTask(task.id, { assignedAgent: assignedAgent || undefined });
    refresh();
  }

  async function remove(task: Task) {
    await api.deleteTask(task.id);
    refresh();
  }

  return (
    <div className="page">
      <h1 className="page-title">Projetos</h1>
      <p className="page-subtitle">Tarefas reais — crie, atribua a um agente (ou deixe sem dono) e mova entre colunas.</p>

      <form className="task-form" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="nova tarefa — ex: revisar proposta do lead X"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={assignee} onChange={(e) => setAssignee(e.target.value)}>
          <option value="">sem atribuição</option>
          {agents.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.slug}
            </option>
          ))}
        </select>
        <button type="submit" disabled={!title.trim()}>
          adicionar
        </button>
      </form>

      {!tasks && <div className="sidebar-empty">carregando…</div>}

      {tasks && (
        <div className="kanban">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.status);
            return (
              <div key={col.status} className="kanban-col">
                <div className="kanban-col-header">
                  {col.label} <span className="kanban-count">{colTasks.length}</span>
                </div>
                {colTasks.length === 0 && <div className="sidebar-empty">(vazio)</div>}
                {colTasks.map((task) => (
                  <div key={task.id} className="kanban-card">
                    <div className="kanban-card-title">{task.title}</div>
                    <select
                      className="kanban-assignee"
                      value={task.assignedAgent ?? ""}
                      onChange={(e) => reassign(task, e.target.value)}
                    >
                      <option value="">sem atribuição</option>
                      {agents.map((a) => (
                        <option key={a.slug} value={a.slug}>
                          [{tagFor(a.slug)}] {a.slug}
                        </option>
                      ))}
                    </select>
                    <div className="kanban-card-actions">
                      {COLUMNS.filter((c) => c.status !== task.status).map((c) => (
                        <button key={c.status} type="button" onClick={() => move(task, c.status)}>
                          → {c.label}
                        </button>
                      ))}
                      <button type="button" className="kanban-remove" onClick={() => remove(task)}>
                        excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
