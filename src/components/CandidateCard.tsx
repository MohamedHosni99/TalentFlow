import { useNavigate } from 'react-router-dom';
import type { Candidate, CandidateAction } from '../types';
import { Badge } from './ui/Badge';
import { SkillChip } from './ui/SkillChip';
import { Avatar } from './ui/Avatar';
import { ScoreRing } from './ui/ScoreRing';

interface Props { candidate: Candidate; action: CandidateAction; searchQuery: string; }

export function CandidateCard({ candidate, action, searchQuery }: Props) {
  const navigate = useNavigate();
  const displayStatus = action.status ?? candidate.status;

  return (
    <article
      onClick={() => navigate(`/candidate/${candidate.id}`)}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/candidate/${candidate.id}`)}
      role="link"
      aria-label={`View profile of ${candidate.fullName}`}
      className={`
        animate-fadeUp bg-bg-2 rounded-2xl p-5 flex flex-col gap-3.5 cursor-pointer
        border transition-all duration-200
        hover:-translate-y-0.5 hover:shadow-2xl hover:border-[rgba(255,255,255,0.14)]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
        ${action.shortlisted ? 'border-accent/25 hover:border-accent/50' : ''}
        ${action.rejected ? 'border-red-500/15 opacity-55' : 'border-[rgba(255,255,255,0.07)]'}
      `}
    >
      {/* Shortlisted badge */}
      {action.shortlisted && (
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1 text-accent text-xs font-semibold">
          ★ Shortlisted
        </div>
      )}

      {/* Top row */}
      <div className={`flex gap-3 items-start ${action.shortlisted ? 'pr-20' : ''}`}>
        <Avatar initials={candidate.avatar} name={candidate.fullName} />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-[15px] text-txt truncate mb-0.5">
            {candidate.fullName}
          </h3>
          <p className="text-[13px] text-txt-2 leading-snug line-clamp-2">
            {candidate.headline}
          </p>
        </div>
        <ScoreRing score={candidate.score} size={40} />
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-3 text-[13px] text-txt-3 flex-wrap">
        <span className="flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          {candidate.location}
        </span>
        <span className="text-[rgba(255,255,255,0.07)]">·</span>
        <span>{candidate.yearsOfExperience}y exp</span>
        <span className="text-[rgba(255,255,255,0.07)]">·</span>
        <span className={
          ['Senior','Lead','Principal'].includes(candidate.seniority)
            ? 'text-accent-hover' : ''
        }>{candidate.seniority}</span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {candidate.skills.slice(0, 5).map(skill => (
          <SkillChip key={skill} label={skill}
            highlighted={!!searchQuery && skill.toLowerCase().includes(searchQuery.toLowerCase())} />
        ))}
        {candidate.skills.length > 5 && (
          <span className="text-[12px] text-txt-3 self-center px-2">+{candidate.skills.length - 5}</span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-[rgba(255,255,255,0.07)]">
        <Badge status={displayStatus} size="sm" />
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-txt-3">{candidate.availability}</span>
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-bg-4 text-accent-hover text-[13px] font-medium">
            View profile
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </div>
        </div>
      </div>
    </article>
  );
}
