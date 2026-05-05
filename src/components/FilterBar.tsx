import { useSearchParams } from 'react-router-dom';
import type { Candidate } from '../types';

interface Props { candidates: Candidate[]; total: number; filtered: number; }

export function FilterBar({ candidates, total, filtered }: Props) {
  const [params, setParams] = useSearchParams();

  function set(key: string, value: string) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next);
  }

  const search       = params.get('search') ?? '';
  const location     = params.get('location') ?? '';
  const seniority    = params.get('seniority') ?? '';
  const skill        = params.get('skill') ?? '';
  const availability = params.get('availability') ?? '';
  const status       = params.get('status') ?? '';
  const sort         = params.get('sort') ?? 'score';

  const locations = [...new Set(candidates.map(c => c.location.split(',')[1]?.trim() ?? c.location))].sort();
  const skills    = [...new Set(candidates.flatMap(c => c.skills))].sort();
  const hasFilters = !!(search || location || seniority || skill || availability || status);

  const activeFilters = [
    search       && { label: `"${search}"`,   key: 'search' },
    location     && { label: location,         key: 'location' },
    seniority    && { label: seniority,         key: 'seniority' },
    skill        && { label: skill,             key: 'skill' },
    availability && { label: availability,      key: 'availability' },
    status       && { label: status,            key: 'status' },
  ].filter(Boolean) as { label: string; key: string }[];

  return (
    <div className="flex flex-col gap-3.5">
      {/* Controls row */}
      <div className="flex gap-2.5 flex-wrap items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-txt-3 pointer-events-none"
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search name, skill, headline…"
            value={search}
            onChange={e => set('search', e.target.value)}
            aria-label="Search candidates"
            className="input-base w-full pl-9 pr-3 py-2"
          />
        </div>

        <select value={location}     onChange={e => set('location', e.target.value)}     className="select-base px-3 py-2 min-w-[140px]" aria-label="Filter by location">
          <option value="">All locations</option>
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <select value={seniority}    onChange={e => set('seniority', e.target.value)}    className="select-base px-3 py-2 min-w-[140px]" aria-label="Filter by seniority">
          <option value="">All seniority</option>
          {['Junior','Mid','Senior','Lead','Principal'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <select value={skill}        onChange={e => set('skill', e.target.value)}         className="select-base px-3 py-2 min-w-[140px]" aria-label="Filter by skill">
          <option value="">All skills</option>
          {skills.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <select value={availability} onChange={e => set('availability', e.target.value)} className="select-base px-3 py-2 min-w-[140px]" aria-label="Filter by availability">
          <option value="">Any availability</option>
          {['Immediate','2 weeks','1 month','3 months'].map(a => <option key={a} value={a}>{a}</option>)}
        </select>

        <select value={status}       onChange={e => set('status', e.target.value)}       className="select-base px-3 py-2 min-w-[140px]" aria-label="Filter by status">
          <option value="">Any status</option>
          {['Open to work','Interviewing','Hired','Not looking'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <div className="flex items-center gap-2 ml-auto">
          <span className="text-xs text-txt-3 whitespace-nowrap">Sort by</span>
          <select value={sort} onChange={e => set('sort', e.target.value)} className="select-base px-3 py-2 min-w-[160px]" aria-label="Sort candidates">
            <option value="score">Highest score</option>
            <option value="experience">Most experience</option>
            <option value="updated">Recently updated</option>
          </select>
        </div>
      </div>

      {/* Results row */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="text-[13px] text-txt-2 font-medium">
          {filtered === total ? `${total} candidates` : `${filtered} of ${total} candidates`}
        </span>

        {activeFilters.map(f => (
          <button key={f.key} onClick={() => set(f.key, '')}
            aria-label={`Remove filter ${f.label}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
              bg-accent/15 text-accent-hover border border-accent/25 hover:bg-accent/25 transition-colors duration-150">
            {f.label}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        ))}

        {hasFilters && (
          <button onClick={() => setParams(new URLSearchParams())}
            className="text-xs text-txt-3 hover:text-txt px-2 py-1 rounded border border-[rgba(255,255,255,0.07)] hover:border-[rgba(255,255,255,0.14)] transition-colors duration-150">
            Reset all
          </button>
        )}
      </div>
    </div>
  );
}
