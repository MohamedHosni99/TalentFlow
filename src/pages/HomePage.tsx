import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCandidates } from '../hooks/useCandidates';
import { useActions } from '../hooks/useActions';
import { CandidateCard } from '../components/CandidateCard';
import { FilterBar } from '../components/FilterBar';
import { CardSkeleton } from '../components/ui/Skeletons';
import { ErrorState } from '../components/ui/ErrorState';
import { EmptyState } from '../components/ui/EmptyState';

export function HomePage() {
  const { candidates, loading, error, refetch } = useCandidates();
  const { getAction, actions } = useActions();
  const [params, setParams] = useSearchParams();

  const search       = params.get('search') ?? '';
  const locationF    = params.get('location') ?? '';
  const seniority    = params.get('seniority') ?? '';
  const skill        = params.get('skill') ?? '';
  const availability = params.get('availability') ?? '';
  const status       = params.get('status') ?? '';
  const sort         = params.get('sort') ?? 'score';

  const filtered = useMemo(() => {
    let list = candidates.filter(c => {
      if (search) {
        const q = search.toLowerCase();
        if (!c.fullName.toLowerCase().includes(q) &&
            !c.headline.toLowerCase().includes(q) &&
            !c.skills.some(s => s.toLowerCase().includes(q))) return false;
      }
      if (locationF    && !c.location.toLowerCase().includes(locationF.toLowerCase())) return false;
      if (seniority    && c.seniority !== seniority) return false;
      if (skill        && !c.skills.includes(skill)) return false;
      if (availability && c.availability !== availability) return false;
      if (status) {
        const eff = actions[c.id]?.status ?? c.status;
        if (eff !== status) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sort === 'experience') return b.yearsOfExperience - a.yearsOfExperience;
      if (sort === 'updated')    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      return b.score - a.score;
    });

    return list;
  }, [candidates, search, locationF, seniority, skill, availability, status, sort, actions]);

  const openCount = candidates.filter(c => (actions[c.id]?.status ?? c.status) === 'Open to work').length;

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[rgba(255,255,255,0.07)] py-20 px-6 text-center"
        style={{ background: 'linear-gradient(180deg, #0a0a0f 0%, #111118 100%)' }}>
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-accent opacity-[0.04] blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 right-1/4 w-72 h-72 rounded-full bg-purple-400 opacity-[0.04] blur-[80px]" />

        <div className="relative max-w-2xl mx-auto">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/25 text-accent-hover text-xs font-semibold mb-6 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#7c5cfc]" />
            {openCount || '—'} engineers open to work right now
          </div>

          <h1 className="font-display font-extrabold tracking-tight text-txt mb-4 leading-[1.1]"
            style={{ fontSize: 'clamp(36px, 6vw, 58px)' }}>
            Discover exceptional<br />
            <span className="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">
              engineering talent
            </span>
          </h1>

          <p className="text-txt-2 font-light leading-relaxed mb-9 text-[17px]">
            Browse a curated pool of pre-vetted engineers. From junior builders to principal architects — find your next great hire.
          </p>

          <a href="#directory"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-display font-semibold text-[15px] transition-colors duration-150 shadow-[0_4px_20px_rgba(124,92,252,0.35)]">
            Browse candidates
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </a>

          {/* Stats */}
          <div className="flex gap-10 justify-center mt-14 flex-wrap">
            {[
              { num: candidates.length || 25, label: 'Total candidates' },
              { num: openCount || '—',        label: 'Open to work' },
              { num: 25,                      label: 'Cities worldwide' },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <div className="font-display font-extrabold text-3xl text-txt tracking-tight">{num}</div>
                <div className="text-xs text-txt-3 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directory */}
      <section id="directory" className="max-w-[1200px] mx-auto px-6 pt-10 pb-20">
        {!loading && !error && (
          <div className="mb-7">
            <FilterBar candidates={candidates} total={candidates.length} filtered={filtered.length} />
          </div>
        )}

        {loading && (
          <div className="grid gap-4.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.125rem' }}>
            {Array.from({ length: 9 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}

        {error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState onClear={() => setParams(new URLSearchParams())} />
        )}

        {!loading && !error && filtered.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.125rem' }}>
            {filtered.map((c, i) => (
              <div key={c.id} style={{ animationDelay: `${i * 0.04}s` }}>
                <CandidateCard candidate={c} action={getAction(c.id)} searchQuery={search} />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
