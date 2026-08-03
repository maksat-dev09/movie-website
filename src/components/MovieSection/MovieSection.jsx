import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import MovieCard from '../MovieCard';
import SkeletonGrid from '../Skeleton';
import Loader from '../Loader';
import ErrorState from '../ErrorState';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import styles from './MovieSection.module.scss';

/**
 * Reusable movie section with title, grid, and optional infinite scroll.
 */
export default function MovieSection({
  title,
  icon,
  fetchFn,
  initialPage = 1,
  infiniteScroll = false,
}) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const loadMovies = useCallback(
    async (pageNum, append = false) => {
      try {
        if (append) setLoadingMore(true);
        else setLoading(true);
        setError(null);

        const { data } = await fetchFn(pageNum);
        setMovies((prev) => (append ? [...prev, ...data.results] : data.results));
        setTotalPages(data.total_pages);
        setPage(pageNum);
      } catch (err) {
        setError(err.message || 'Failed to load movies');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [fetchFn],
  );

  useEffect(() => {
    loadMovies(initialPage);
  }, [loadMovies, initialPage]);

  const loadMore = useCallback(() => {
    if (loadingMore || page >= totalPages) return;
    loadMovies(page + 1, true);
  }, [loadingMore, page, totalPages, loadMovies]);

  const sentinelRef = useInfiniteScroll(loadMore, {
    enabled: infiniteScroll && !loading && page < totalPages,
  });

  if (loading) {
    return (
      <section className={styles.section}>
        <h2 className={styles.title}>
          {icon} {title}
        </h2>
        <SkeletonGrid count={6} />
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.section}>
        <h2 className={styles.title}>
          {icon} {title}
        </h2>
        <ErrorState message={error} onRetry={() => loadMovies(initialPage)} />
      </section>
    );
  }

  return (
    <motion.section
      className={styles.section}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className={styles.title}>
        {icon} {title}
      </h2>
      <div className={styles.grid}>
        {movies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
      {infiniteScroll && page < totalPages && (
        <div ref={sentinelRef} className={styles.sentinel}>
          {loadingMore && <Loader size="sm" label="" />}
        </div>
      )}
    </motion.section>
  );
}
