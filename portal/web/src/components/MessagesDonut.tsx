import type { AgentCostSummary } from "../types";
import { departmentFor, DEPARTMENT_COLORS } from "../orgChart";

interface Props {
  costs: AgentCostSummary[];
}

/** Real per-agent message share, drawn as a donut — no simulated numbers. */
export function MessagesDonut({ costs }: Props) {
  const withMessages = costs.filter((c) => c.messageCount > 0);
  const total = withMessages.reduce((s, c) => s + c.messageCount, 0);

  if (total === 0) {
    return <div className="sidebar-empty">(sem mensagens ainda)</div>;
  }

  const r = 56;
  const C = 2 * Math.PI * r;
  let offset = 0;
  const arcs = withMessages.map((c) => {
    const len = (c.messageCount / total) * C;
    const color = DEPARTMENT_COLORS[departmentFor(c.slug)] ?? DEPARTMENT_COLORS.Outros;
    const arc = { slug: c.slug, color, len, dashoffset: -offset };
    offset += len;
    return arc;
  });

  return (
    <div className="donut-wrap">
      <svg className="donut-svg" viewBox="0 0 160 160" role="img" aria-label="Mensagens por agente">
        {arcs.map((a) => (
          <circle
            key={a.slug}
            cx={80}
            cy={80}
            r={r}
            fill="none"
            stroke={a.color}
            strokeWidth={22}
            strokeDasharray={`${Math.max(0, a.len - 2)} ${C - a.len + 2}`}
            strokeDashoffset={a.dashoffset}
            transform="rotate(-90 80 80)"
          />
        ))}
        <text x={80} y={78} textAnchor="middle" className="donut-total">
          {total}
        </text>
        <text x={80} y={96} textAnchor="middle" className="donut-total-label">
          mensagens
        </text>
      </svg>
      <div className="donut-legend">
        {withMessages.map((c) => (
          <div key={c.slug} className="donut-legend-row">
            <span>
              <i style={{ background: DEPARTMENT_COLORS[departmentFor(c.slug)] ?? DEPARTMENT_COLORS.Outros }} />
              {c.slug}
            </span>
            <b>{c.messageCount}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
