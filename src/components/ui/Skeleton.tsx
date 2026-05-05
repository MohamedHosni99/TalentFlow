import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  className?: string;
}

export function Skeleton({ width = '100%', height = 16, borderRadius, className }: SkeletonProps) {
  return (
    <span
      className={`${styles.skeleton} ${className ?? ''}`}
      style={{ width, height, borderRadius }}
      role="presentation"
      aria-hidden="true"
    />
  );
}

export function CandidateCardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <Skeleton width={42} height={42} borderRadius="50%" />
        <div className={styles.cardTopText}>
          <Skeleton width="60%" height={14} />
          <Skeleton width="80%" height={11} className={styles.mt4} />
        </div>
        <Skeleton width={44} height={44} borderRadius="50%" />
      </div>
      <Skeleton width="40%" height={20} borderRadius="999px" className={styles.mt12} />
      <div className={styles.chips}>
        {[70, 55, 65, 50, 60].map((w, i) => (
          <Skeleton key={i} width={w} height={24} borderRadius="999px" />
        ))}
      </div>
      <div className={styles.footer}>
        <Skeleton width="50%" height={11} />
        <Skeleton width={90} height={32} borderRadius="8px" />
      </div>
    </div>
  );
}
