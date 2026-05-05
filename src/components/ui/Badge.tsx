import type { CandidateStatus } from '../../types';

const config: Record<CandidateStatus, { classes: string; dot: string }> = {
  'Open to work': { classes: 'bg-green-500/10 text-green-400 border-green-500/20', dot: 'bg-green-400 shadow-[0_0_6px_#22c55e]' },
  'Interviewing': { classes: 'bg-amber-500/10 text-amber-400 border-amber-500/20', dot: 'bg-amber-400 shadow-[0_0_6px_#f59e0b]' },
  'Hired':        { classes: 'bg-blue-500/10  text-blue-400  border-blue-500/20',  dot: 'bg-blue-400  shadow-[0_0_6px_#3b82f6]' },
  'Not looking':  { classes: 'bg-gray-500/10  text-gray-400  border-gray-500/20',  dot: 'bg-gray-400' },
};

interface BadgeProps { status: CandidateStatus; size?: 'sm' | 'md'; }

export function Badge({ status, size = 'md' }: BadgeProps) {
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap
      ${c.classes}
      ${size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'}`}>
      <span className={`rounded-full flex-shrink-0 ${c.dot} ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'}`} />
      {status}
    </span>
  );
}
