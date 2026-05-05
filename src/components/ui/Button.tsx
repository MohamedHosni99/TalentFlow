import { type ReactNode, type CSSProperties } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'danger' | 'success' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  active?: boolean;
  style?: CSSProperties;
  'aria-label'?: string;
}

const variants = {
  primary: { bg: 'var(--accent)', color: '#fff', border: 'transparent', hoverBg: 'var(--accent-hover)' },
  ghost:   { bg: 'transparent', color: 'var(--text-2)', border: 'transparent', hoverBg: 'var(--bg-3)' },
  danger:  { bg: 'var(--red-bg)', color: 'var(--red)', border: 'var(--red)30', hoverBg: 'var(--red)20' },
  success: { bg: 'var(--green-bg)', color: 'var(--green)', border: 'var(--green)30', hoverBg: 'var(--green)20' },
  outline: { bg: 'transparent', color: 'var(--text)', border: 'var(--border-hover)', hoverBg: 'var(--bg-3)' },
};

const sizes = {
  sm: { padding: '6px 12px', fontSize: 13, gap: 6 },
  md: { padding: '9px 18px', fontSize: 14, gap: 7 },
  lg: { padding: '12px 24px', fontSize: 15, gap: 8 },
};

export function Button({ children, onClick, variant = 'outline', size = 'md', disabled, active, style, 'aria-label': ariaLabel }: ButtonProps) {
  const v = variants[variant];
  const s = sizes[size];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: s.gap,
        padding: s.padding, fontSize: s.fontSize, fontWeight: 500, borderRadius: 'var(--radius-sm)',
        background: active ? (v.hoverBg) : v.bg,
        color: v.color,
        border: `1px solid ${v.border === 'transparent' ? 'transparent' : v.border}`,
        transition: 'all 0.15s',
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        whiteSpace: 'nowrap',
        letterSpacing: '0.01em',
        ...style,
      }}
      onMouseEnter={e => !disabled && ((e.currentTarget as HTMLButtonElement).style.background = v.hoverBg)}
      onMouseLeave={e => !disabled && ((e.currentTarget as HTMLButtonElement).style.background = active ? v.hoverBg : v.bg)}
    >
      {children}
    </button>
  );
}
