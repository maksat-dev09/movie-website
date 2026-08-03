import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SearchBar from '../../components/SearchBar';
import MovieCard from '../../components/MovieCard';
import SkeletonGrid from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import ErrorState from '../../components/ErrorState';
import Loader from '../../components/Loader';
import { searchMovies } from '../../services/api';
import { useDebounce } from '../../hooks/useDebounce';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import styles from './Search.module.scss';

/** Search page with debounced live search and infinite scroll */
export default function Search() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(query, 400);

  const performSearch = useCallback(async (searchQuery, pageNum = 1, append = false) => {
    if (!searchQuery.trim()) {
      setMovies([]);
      setSearched(false);
      return;
    }

    try {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError(null);

      const { data } = await searchMovies(searchQuery, pageNum);
      setMovies((prev) => (append ? [...prev, ...data.results] : data.results));
      setTotalPages(data.total_pages);
      setPage(pageNum);
      setSearched(true);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    performSearch(debouncedQuery);
  }, [debouncedQuery, performSearch]);

  const loadMore = useCallback(() => {
    if (loadingMore || page >= totalPages || !debouncedQuery.trim()) return;
    performSearch(debouncedQuery, page + 1, true);
  }, [loadingMore, page, totalPages, debouncedQuery, performSearch]);

  const sentinelRef = useInfiniteScroll(loadMore, {
    enabled: searched && !loading && page < totalPages,
  });

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Search Movies</h1>
        <SearchBar
          value={query}
          onChange={setQuery}
          loading={loading}
          autoFocus
          placeholder="Search by title..."
        />
      </div>

      <div className={styles.results}>
        {error && <ErrorState message={error} onRetry={() => performSearch(debouncedQuery)} />}

        {loading && <SkeletonGrid count={8} />}

        {!loading && searched && movies.length === 0 && (
          <EmptyState
            icon="🔍"
            title="No movies found"
            description={`We couldn't find any movies matching "${debouncedQuery}". Try a different search term.`}
          />
        )}

        {!loading && movies.length > 0 && (
          <>
            <p className={styles.count}>
              Found {movies.length} result{movies.length !== 1 ? 's' : ''}
            </p>
            <div className={styles.grid}>
              {movies.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} index={index} />
              ))}
            </div>
            <div ref={sentinelRef} className={styles.sentinel}>
              {loadingMore && <Loader size="sm" label="" />}
            </div>
          </>
        )}

        {!loading && !searched && (
          <EmptyState
            icon="🎬"
            title="Start searching"
            description="Type a movie title above — try Interstellar, Avatar, or Batman."
          />
        )}
      </div>
    </motion.div>
  );
}
