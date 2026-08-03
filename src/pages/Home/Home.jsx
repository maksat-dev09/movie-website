import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HeroBanner from '../../components/HeroBanner';
import MovieSection from '../../components/MovieSection';
import ErrorState from '../../components/ErrorState';
import Loader from '../../components/Loader';
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from '../../services/api';
import styles from './Home.module.scss';

/** Home page with hero banner and movie sections */
export default function Home() {
  const [heroMovie, setHeroMovie] = useState(null);
  const [heroLoading, setHeroLoading] = useState(true);
  const [heroError, setHeroError] = useState(null);

  useEffect(() => {
    getTrendingMovies()
      .then(({ data }) => {
        const featured = data.results.find((m) => m.backdrop_path) || data.results[0];
        setHeroMovie(featured);
      })
      .catch(() => setHeroError('Failed to load featured movie'))
      .finally(() => setHeroLoading(false));
  }, []);

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {heroLoading ? (
        <div className={styles.heroLoader}>
          <Loader label="Loading featured movie..." />
        </div>
      ) : heroError ? (
        <ErrorState message={heroError} onRetry={() => window.location.reload()} />
      ) : (
        <HeroBanner movie={heroMovie} />
      )}

      <MovieSection title="Trending This Week" icon="🔥" fetchFn={getTrendingMovies} />
      <MovieSection title="Popular Movies" icon="🎬" fetchFn={getPopularMovies} infiniteScroll />
      <MovieSection title="Top Rated" icon="⭐" fetchFn={getTopRatedMovies} />
      <MovieSection title="Coming Soon" icon="🎞️" fetchFn={getUpcomingMovies} />
    </motion.div>
  );
}
