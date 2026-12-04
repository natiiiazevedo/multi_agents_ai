import type { ActivityDay } from "../types";

interface Props {
  activity: ActivityDay[];
}

const WEEKDAY = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

const W = 560;
const H = 180;
const PAD_LEFT = 24;
const PAD_RIGHT = 10;
const PAD_TOP = 10;
const PAD_BOTTOM = 24;

/** Real daily message counts as a filled line chart, straight segments between the actual buckets — no interpolated days. */
export function ActivityChart({ activity }: Props) {
  const max = Math.max(1, ...activity.map((d) => d.count));
  const plotW = W - PAD_LEFT - PAD_RIGHT;
  const plotH = H - PAD_TOP - PAD_BOTTOM;
  const step = activity.length > 1 ? plotW / (activity.length - 1) : 0;

  const points = activity.map((d, i) => ({
    ...d,
    x: PAD_LEFT + i * step,
    y: PAD_TOP + plotH - (d.count / max) * plotH,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const baseline = PAD_TOP + plotH;
  const areaPath = `${linePath} L${points[points.length - 1].x},${baseline} L${points[0].x},${baseline} Z`;

  return (
    <svg className="activity-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mensagens por dia nos últimos 7 dias">
      <defs>
        <linearGradient id="activity-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--blue)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--blue)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0, 0.5, 1].map((f) => (
        <line
          key={f}
          x1={PAD_LEFT}
          x2={W - PAD_RIGHT}
          y1={PAD_TOP + plotH * (1 - f)}
          y2={PAD_TOP + plotH * (1 - f)}
          className="activity-grid-line"
        />
      ))}

      <path d={areaPath} className="activity-area" />
      <path d={linePath} className="activity-line" />

      {points.map((p) => (
        <g key={p.date}>
          <circle cx={p.x} cy={p.y} r={3.5} className="activity-point">
            <title>{`${p.date}: ${p.count} mensagens`}</title>
          </circle>
          <text x={p.x} y={H - 6} textAnchor="middle" className="activity-x-label">
            {WEEKDAY[new Date(p.date + "T00:00:00").getDay()]}
          </text>
        </g>
      ))}

      <text x={0} y={baseline + 3} className="activity-y-label">
        0
      </text>
      <text x={0} y={PAD_TOP + 7} className="activity-y-label">
        {max}
      </text>
    </svg>
  );
}
