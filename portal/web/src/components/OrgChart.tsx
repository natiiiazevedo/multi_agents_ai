import type { AgentInfo } from "../types";
import { tagFor } from "../agentTags";
import { DEPARTMENTS } from "../orgChart";

interface Props {
  agents: AgentInfo[];
  onSelectAgent: (slug: string) => void;
}

const BOX_W = 128;
const BOX_H = 54;
const GAP_X = 14;
const CLUSTER_GAP = 48;
const MARGIN = 40;
const Y_YOU = 40;
const Y_ORQ = 130;
const Y_DEPT = 232;
const Y_AGENTS = 320;

function elbow(x1: number, y1: number, x2: number, y2: number): string {
  const mid = (y1 + y2) / 2;
  return `M${x1},${y1} V${mid} H${x2} V${y2}`;
}

export function OrgChart({ agents, onSelectAgent }: Props) {
  const bySlug = new Map(agents.map((a) => [a.slug, a]));
  const orquestrador = bySlug.get("orquestrador");
  const grouped = new Set(DEPARTMENTS.flatMap((d) => d.agentSlugs));
  const ungrouped = agents.filter((a) => a.slug !== "orquestrador" && !grouped.has(a.slug));

  const depts = DEPARTMENTS.map((d) => ({
    name: d.name,
    members: d.agentSlugs.map((s) => bySlug.get(s)).filter(Boolean) as AgentInfo[],
  })).filter((d) => d.members.length > 0);
  if (ungrouped.length > 0) depts.push({ name: "Outros", members: ungrouped });

  if (!orquestrador || depts.length === 0) {
    return (
      <div className="page orgchart">
        <h1 className="page-title">Organograma</h1>
        <p className="page-subtitle">Nenhum agente encontrado.</p>
      </div>
    );
  }

  let cursorX = MARGIN;
  const clusters = depts.map((dept) => {
    const width = dept.members.length * BOX_W + (dept.members.length - 1) * GAP_X;
    const cluster = { ...dept, x: cursorX, width, centerX: cursorX + width / 2 };
    cursorX += width + CLUSTER_GAP;
    return cluster;
  });
  const contentWidth = cursorX - CLUSTER_GAP - MARGIN;
  const svgWidth = contentWidth + MARGIN * 2;
  const svgHeight = Y_AGENTS + BOX_H + 50;
  const centerX = MARGIN + contentWidth / 2;

  return (
    <div className="page orgchart">
      <h1 className="page-title">Organograma</h1>
      <p className="page-subtitle">Hierarquia da equipe de agentes — clique em qualquer um para abrir a conversa.</p>
      <div className="card org-scroll">
        <svg width={svgWidth} height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`} role="img" aria-label="Organograma da equipe de agentes">
          {/* connectors: you -> orquestrador */}
          <line x1={centerX} y1={Y_YOU + BOX_H / 2} x2={centerX} y2={Y_ORQ - BOX_H / 2} className="org-line" />
          {/* connectors: orquestrador -> each department */}
          {clusters.map((c) => (
            <path key={`c-${c.name}`} d={elbow(centerX, Y_ORQ + BOX_H / 2, c.centerX, Y_DEPT - BOX_H / 2 + 36)} className="org-line" />
          ))}
          {/* connectors: department -> members */}
          {clusters.map((c) =>
            c.members.map((agent, mi) => {
              const ax = c.x + mi * (BOX_W + GAP_X) + BOX_W / 2;
              return (
                <path
                  key={`m-${agent.slug}`}
                  d={elbow(c.centerX, Y_DEPT - BOX_H / 2 + 36 + BOX_H / 2, ax, Y_AGENTS - BOX_H / 2)}
                  className="org-line"
                />
              );
            })
          )}

          {/* you */}
          <OrgBox x={centerX - BOX_W / 2} y={Y_YOU - BOX_H / 2} w={BOX_W} h={BOX_H} kind="you" label="Natália" sub="Responsável" />

          {/* orquestrador */}
          <OrgBox
            x={centerX - BOX_W / 2}
            y={Y_ORQ - BOX_H / 2}
            w={BOX_W}
            h={BOX_H}
            kind="orq"
            label="Orquestrador"
            sub="Roteamento"
            onClick={() => onSelectAgent(orquestrador.slug)}
          />

          {/* departments */}
          {clusters.map((c) => (
            <OrgBox
              key={c.name}
              x={c.centerX - 85}
              y={Y_DEPT - BOX_H / 2 + 36}
              w={170}
              h={38}
              kind="dept"
              label={c.name}
            />
          ))}

          {/* agents */}
          {clusters.map((c) =>
            c.members.map((agent, mi) => (
              <OrgBox
                key={agent.slug}
                x={c.x + mi * (BOX_W + GAP_X)}
                y={Y_AGENTS - BOX_H / 2}
                w={BOX_W}
                h={BOX_H}
                kind="agent"
                label={tagFor(agent.slug)}
                sub={agent.slug}
                onClick={() => onSelectAgent(agent.slug)}
                title={agent.description}
              />
            ))
          )}
        </svg>
      </div>
    </div>
  );
}

function OrgBox({
  x,
  y,
  w,
  h,
  kind,
  label,
  sub,
  onClick,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "you" | "orq" | "dept" | "agent";
  label: string;
  sub?: string;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <g className={`org-box org-box-${kind}${onClick ? " clickable" : ""}`} onClick={onClick} role={onClick ? "button" : undefined}>
      {title && <title>{title}</title>}
      <rect x={x} y={y} width={w} height={h} rx={kind === "dept" ? 10 : 12} />
      {kind === "agent" && <circle cx={x + w - 14} cy={y + 12} r={4} className="org-status-dot" />}
      <foreignObject x={x + 4} y={y} width={w - 8} height={h}>
        <div className="org-box-fo">
          <span className="org-box-label">{label}</span>
          {sub && <span className="org-box-sub">{sub}</span>}
        </div>
      </foreignObject>
    </g>
  );
}
