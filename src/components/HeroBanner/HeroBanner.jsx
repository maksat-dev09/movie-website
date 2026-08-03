import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getImageUrl } from '../../services/api';
import { TMDB_IMAGE_SIZES } from '../../constants';
import { formatDate, formatRating } from '../../utils/format';
import Button from '../Button';
import styles from './HeroBanner.module.scss';

/** Large hero banner featuring a trending movie */
export default function HeroBanner({ movie }) {
  if (!movie) return null;

  const backdropUrl = getImageUrl(movie.backdrop_path, TMDB_IMAGE_SIZES.BACKDROP);

  return (
    <section className={styles.hero}>
      {backdropUrl && (
        <img src={backdropUrl} alt="" className={styles.backdrop} loading="eager" />
      )}
      <div className={styles.overlay} />

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className={styles.badge}>🔥 Trending Now</span>
        <h1 className={styles.title}>{movie.title}</h1>
        <p className={styles.overview}>
          {movie.overview?.slice(0, 180)}
          {movie.overview?.length > 180 ? '...' : ''}
        </p>
        <div className={styles.meta}>
          <span>⭐ {formatRating(movie.vote_average)}</span>
          <span>{formatDate(movie.release_date)}</span>
        </div>
        <div className={styles.actions}>
          <Link to={`/movie/${movie.id}`}>
            <Button variant="primary" size="lg">
              View Details
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
