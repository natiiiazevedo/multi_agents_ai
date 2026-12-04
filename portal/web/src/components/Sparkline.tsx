interface Props {
  values: number[];
}

/** Minimal trend line over real daily values — flat when there's no variation yet, never interpolated or faked. */
export function Sparkline({ values }: Props) {
  const W = 120;
  const H = 28;
  const max = Math.max(1, ...values);
  const step = values.length > 1 ? W / (values.length - 1) : 0;
  const points = values.map((v, i) => `${i * step},${H - (v / max) * (H - 4) - 2}`).join(" ");

  return (
    <svg className="sparkline" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points} />
    </svg>
  );
}
