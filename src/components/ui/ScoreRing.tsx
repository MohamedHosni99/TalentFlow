interface ScoreRingProps { score: number; size?: number; }

function ringColor(score: number) {
  if (score >= 90) return { stroke: '#22c55e', text: 'text-green-400' };
  if (score >= 75) return { stroke: '#7c5cfc', text: 'text-accent' };
  if (score >= 60) return { stroke: '#f59e0b', text: 'text-amber-400' };
  return { stroke: '#6b7280', text: 'text-gray-400' };
}

export function ScoreRing({ score, size = 40 }: ScoreRingProps) {
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const { stroke, text } = ringColor(score);
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }} title={`Score: ${score}`}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e1e28" strokeWidth={3} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={stroke} strokeWidth={3}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${stroke}80)` }} />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center font-display font-bold ${text}`}
        style={{ fontSize: size * 0.26 }}>
        {score}
      </span>
    </div>
  );
}
