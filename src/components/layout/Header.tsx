import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-xl border-b border-[rgba(255,255,255,0.07)]">
      <div className="max-w-[1200px] mx-auto px-6 h-[60px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-purple-400 flex items-center justify-center font-display font-black text-white text-base">
            T
          </div>
          <span className="font-display font-extrabold text-[17px] tracking-tight text-txt">
            TalentFlow
          </span>
        </Link>

        {pathname !== '/' && (
          <Link to="/" className="btn-outline text-txt-2 hover:text-txt text-sm">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6"/>
            </svg>
            All candidates
          </Link>
        )}
      </div>
    </header>
  );
}
