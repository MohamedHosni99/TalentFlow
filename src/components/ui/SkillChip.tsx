interface SkillChipProps { label: string; highlighted?: boolean; }

export function SkillChip({ label, highlighted }: SkillChipProps) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border transition-all duration-150
      ${highlighted
        ? 'bg-accent/20 text-accent-hover border-accent/30'
        : 'bg-bg-4 text-txt-2 border-[rgba(255,255,255,0.07)]'}`}>
      {label}
    </span>
  );
}
