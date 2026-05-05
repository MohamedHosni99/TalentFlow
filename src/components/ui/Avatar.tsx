const GRADIENTS = [
  'from-[#7c5cfc] to-[#9478fd]',
  'from-[#22c55e] to-[#34d399]',
  'from-[#f59e0b] to-[#fbbf24]',
  'from-[#3b82f6] to-[#60a5fa]',
  'from-[#ec4899] to-[#f472b6]',
  'from-[#14b8a6] to-[#2dd4bf]',
];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = Math.imul(31, h) + str.charCodeAt(i) | 0;
  return Math.abs(h);
}

interface AvatarProps { initials: string; name: string; size?: 'sm' | 'md' | 'lg'; }

export function Avatar({ initials, name, size = 'md' }: AvatarProps) {
  const gradient = GRADIENTS[hash(name) % GRADIENTS.length];
  const sizeClass = size === 'sm' ? 'w-9 h-9 text-sm' : size === 'lg' ? 'w-16 h-16 text-2xl' : 'w-11 h-11 text-base';
  return (
    <div aria-hidden className={`rounded-full bg-gradient-to-br ${gradient} ${sizeClass}
      flex items-center justify-center font-display font-bold text-white flex-shrink-0`}>
      {initials}
    </div>
  );
}
