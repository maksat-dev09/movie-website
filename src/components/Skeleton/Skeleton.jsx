import styles from './Skeleton.module.scss';

/** Skeleton placeholder for movie cards during loading */
export function SkeletonCard() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.poster} />
      <div className={styles.content}>
        <div className={`${styles.line} ${styles.title}`} />
        <div className={`${styles.line} ${styles.short}`} />
        <div className={`${styles.line} ${styles.medium}`} />
      </div>
    </div>
  );
}

/** Grid of skeleton cards */
export default function SkeletonGrid({ count = 6 }) {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
