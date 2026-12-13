"use client";
import { shortDate } from "@/lib/dates";

export function LineChart({ series }: { series: Array<{ day: string; pct: number | null; count: number }> }) {
  const W = 640, H = 220, L = 38, R = 12, T = 14, B = 30;
  const pts = series.map((s, i) => ({ ...s, x: L + (i / Math.max(1, series.length - 1)) * (W - L - R), y: s.pct === null ? null : T + (1 - s.pct / 100) * (H - T - B) }));
  const have = pts.filter((p) => p.y !== null) as Array<(typeof pts)[number] & { y: number }>;
  const path = have.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = have.length > 1 ? `${path} L${have[have.length - 1].x},${H - B} L${have[0].x},${H - B} Z` : "";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Courbe d'évolution du pourcentage de bonnes réponses par jour">
      {[0, 50, 100].map((v) => {
        const y = T + (1 - v / 100) * (H - T - B);
        return (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y} y2={y} stroke="rgb(var(--line))" strokeDasharray="3 4" />
            <text x={L - 8} y={y + 4} textAnchor="end" fontSize="11" fill="rgb(var(--muted))">{v}%</text>
          </g>
        );
      })}
      {area && <path d={area} fill="rgb(var(--primary))" opacity=".08" />}
      {path && <path d={path} fill="none" stroke="rgb(var(--primary))" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />}
      {have.map((p) => (
        <circle key={p.day} cx={p.x} cy={p.y} r="4" fill="rgb(var(--surface))" stroke="rgb(var(--gold))" strokeWidth="2">
          <title>{`${shortDate(p.day)} : ${p.pct}% (${p.count} question${p.count > 1 ? "s" : ""})`}</title>
        </circle>
      ))}
      <text x={L} y={H - 8} fontSize="11" fill="rgb(var(--muted))">{shortDate(series[0].day)}</text>
      <text x={W - R} y={H - 8} fontSize="11" textAnchor="end" fill="rgb(var(--muted))">{shortDate(series[series.length - 1].day)}</text>
      {have.length === 0 && <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="14" fill="rgb(var(--muted))">Tes résultats apparaîtront ici</text>}
    </svg>
  );
}
