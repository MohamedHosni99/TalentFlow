import { useParams, Link, useSearchParams } from 'react-router-dom';
import { useCandidate } from '../hooks/useCandidates';
import { useActions } from '../hooks/useActions';
import { Badge } from '../components/ui/Badge';
import { SkillChip } from '../components/ui/SkillChip';
import { Avatar } from '../components/ui/Avatar';
import { ScoreRing } from '../components/ui/ScoreRing';
import { ProfileSkeleton } from '../components/ui/Skeletons';
import { ErrorState } from '../components/ui/ErrorState';
import type { CandidateStatus } from '../types';

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section-card">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-start gap-4 py-2.5 border-b border-[rgba(255,255,255,0.07)] last:border-0">
      <span className="text-[13px] text-txt-3 flex-shrink-0">{label}</span>
      <span className="text-[13px] text-txt text-right">{value}</span>
    </div>
  );
}

const STATUSES: CandidateStatus[] = ['Open to work', 'Interviewing', 'Hired', 'Not looking'];

export function CandidatePage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { candidate, loading, error, refetch } = useCandidate(id ?? '');
  const { getAction, toggleShortlist, toggleReject, updateStatus } = useActions();

  if (loading) return <main className="flex-1 py-10"><ProfileSkeleton /></main>;
  if (error || !candidate) return <main className="flex-1"><ErrorState message={error ?? 'Not found'} onRetry={refetch} /></main>;

  const action = getAction(candidate.id);
  const displayStatus = action.status ?? candidate.status;
  const backUrl = searchParams.size > 0 ? `/?${searchParams.toString()}` : '/';

  return (
    <main className="flex-1 animate-fadeUp px-6 py-8 pb-20">
      <div className="max-w-[820px] mx-auto flex flex-col gap-5">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-txt-3">
          <Link to={backUrl} className="flex items-center gap-1.5 hover:text-txt transition-colors duration-150">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6"/>
            </svg>
            All candidates
          </Link>
          <span>·</span>
          <span className="text-txt-2">{candidate.fullName}</span>
        </nav>

        {/* Profile Header Card */}
        <div className="section-card">
          <div className="flex gap-5 items-start mb-5 flex-wrap">
            <Avatar initials={candidate.avatar} name={candidate.fullName} size="lg" />
            <div className="flex-1 min-w-[200px]">
              <div className="flex gap-2.5 items-start flex-wrap mb-1.5">
                <h1 className="font-display font-extrabold text-2xl tracking-tight text-txt">{candidate.fullName}</h1>
                {action.shortlisted && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/15 text-accent-hover text-xs font-semibold border border-accent/25">
                    ★ Shortlisted
                  </span>
                )}
                {action.rejected && (
                  <span className="px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-semibold border border-red-500/20">
                    Rejected
                  </span>
                )}
              </div>
              <p className="text-[15px] text-txt-2 leading-snug mb-3">{candidate.headline}</p>
              <div className="flex flex-wrap gap-4 text-[13px] text-txt-3 items-center">
                <span className="flex items-center gap-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {candidate.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {candidate.yearsOfExperience} years · {candidate.seniority}
                </span>
                <Badge status={displayStatus} size="sm" />
                <ScoreRing score={candidate.score} size={44} />
              </div>
            </div>
          </div>

          {/* Action bar */}
          <div className="flex gap-2.5 flex-wrap items-center pt-5 border-t border-[rgba(255,255,255,0.07)]">
            <button onClick={() => toggleShortlist(candidate.id)} aria-label={action.shortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 font-body border
                ${action.shortlisted
                  ? 'bg-accent/15 text-accent-hover border-accent/30'
                  : 'bg-bg-3 text-txt border-[rgba(255,255,255,0.07)] hover:border-[rgba(255,255,255,0.14)]'}`}>
              <span>{action.shortlisted ? '★' : '☆'}</span>
              {action.shortlisted ? 'Shortlisted' : 'Shortlist'}
            </button>

            <button onClick={() => toggleReject(candidate.id)} aria-label={action.rejected ? 'Undo rejection' : 'Reject candidate'}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 font-body border
                ${action.rejected
                  ? 'bg-red-500/10 text-red-400 border-red-500/25'
                  : 'bg-bg-3 text-txt-2 border-[rgba(255,255,255,0.07)] hover:border-[rgba(255,255,255,0.14)]'}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>
              </svg>
              {action.rejected ? 'Rejected' : 'Reject'}
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <span className="text-[13px] text-txt-3">Move to:</span>
              <select value={displayStatus} onChange={e => updateStatus(candidate.id, e.target.value as CandidateStatus)}
                aria-label="Update candidate status" className="select-base px-3 py-2 text-sm font-body">
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="flex gap-2">
              {candidate.portfolio && (
                <a href={candidate.portfolio} target="_blank" rel="noopener noreferrer" className="btn-outline text-txt-2 hover:text-txt text-[13px]">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  Portfolio
                </a>
              )}
              {candidate.github && (
                <a href={candidate.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-txt-2 hover:text-txt text-[13px]">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5 items-start">
          <div className="flex flex-col gap-5">
            <SectionCard title="About">
              <p className="text-sm text-txt-2 leading-[1.8]">{candidate.about}</p>
            </SectionCard>

            <SectionCard title="Skills">
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map(s => <SkillChip key={s} label={s} />)}
              </div>
            </SectionCard>

            <SectionCard title="Experience">
              <div className="flex flex-col">
                {candidate.experience.map((exp, i) => (
                  <div key={i} className={`flex gap-4 ${i < candidate.experience.length - 1 ? 'pb-6 mb-6 border-b border-[rgba(255,255,255,0.07)]' : ''}`}>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-accent mt-1 flex-shrink-0 shadow-[0_0_8px_rgba(124,92,252,0.6)]" />
                      {i < candidate.experience.length - 1 && (
                        <div className="w-px flex-1 bg-[rgba(255,255,255,0.07)] min-h-[40px]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                        <div>
                          <p className="font-semibold text-txt text-sm">{exp.title}</p>
                          <p className="text-[13px] text-accent-hover">{exp.company}</p>
                        </div>
                        <span className="text-xs text-txt-3 whitespace-nowrap">{exp.period}</span>
                      </div>
                      <p className="text-[13px] text-txt-2 leading-relaxed mb-2.5">{exp.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map(t => <SkillChip key={t} label={t} />)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Sidebar */}
          <SectionCard title="Details">
            <div>
              <MetaRow label="Availability" value={<span className="text-green-400 font-medium">{candidate.availability}</span>} />
              <MetaRow label="Status"       value={<Badge status={displayStatus} size="sm" />} />
              <MetaRow label="Score"        value={<ScoreRing score={candidate.score} size={34} />} />
              <MetaRow label="Salary"       value={candidate.salaryExpectation} />
              <MetaRow label="Education"    value={candidate.education} />
              <MetaRow label="Languages"    value={candidate.languages.join(', ')} />
              <MetaRow label="Updated"      value={new Date(candidate.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} />
            </div>
          </SectionCard>
        </div>
      </div>
    </main>
  );
}
