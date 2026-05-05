import styles from './Hero.module.css';

interface HeroProps {
  stats: {
    totalCandidates: number;
    openToWork: number;
    topSkills: string[];
    locations: number;
  };
  onBrowse: () => void;
}

export function Hero({ stats, onBrowse }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.dot} />
          Talent Discovery Platform
        </div>

        <h1 className={styles.title}>
          Find Your Next
          <br />
          <span className={styles.gradient}>Star Hire.</span>
        </h1>

        <p className={styles.sub}>
          Browse pre-vetted engineers, designers, and technical talent ready to join your team.
          Filter by skill, seniority, and availability.
        </p>

        <div className={styles.actions}>
          <button className={styles.cta} onClick={onBrowse}>
            Browse Candidates
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <div className={styles.badge}>
            <span className={styles.liveDot} />
            {stats.openToWork} available now
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>{stats.totalCandidates}</span>
            <span className={styles.statLabel}>Candidates</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>{stats.locations}</span>
            <span className={styles.statLabel}>Locations</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>{stats.openToWork}</span>
            <span className={styles.statLabel}>Open to Work</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>{stats.topSkills[0]}</span>
            <span className={styles.statLabel}>Top Skill</span>
          </div>
        </div>
      </div>
    </section>
  );
}
