import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getImageUrl } from '../../services/api';
import { TMDB_IMAGE_SIZES } from '../../constants';
import { formatDate, formatRating } from '../../utils/format';
import { useFavorites } from '../../context/FavoritesContext';
import { useBasket } from '../../context/BasketContext';
import { useToast } from '../../context/ToastContext';
import styles from './MovieCard.module.scss';

const GENRE_MAP = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

function getGenreLabels(genreIds = [], genres = []) {
  if (genres.length) return genres.slice(0, 2).map((g) => g.name);
  return genreIds.slice(0, 2).map((id) => GENRE_MAP[id]).filter(Boolean);
}

/**
 * Premium movie card with favorite/basket actions and hover animation.
 */
export default function MovieCard({ movie, index = 0 }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToBasket, isInBasket } = useBasket();
  const { showToast } = useToast();
  const [imgLoaded, setImgLoaded] = useState(false);

  const posterUrl = getImageUrl(movie.poster_path, TMDB_IMAGE_SIZES.POSTER);
  const genreLabels = getGenreLabels(movie.genre_ids, movie.genres);
  const favorited = isFavorite(movie.id);
  const inBasket = isInBasket(movie.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
    showToast(
      favorited ? `Removed "${movie.title}" from favorites` : `Added "${movie.title}" to favorites`,
      'success',
    );
  };

  const handleBasket = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToBasket(movie);
    showToast(`Added "${movie.title}" to basket`, 'success');
  };

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <Link to={`/movie/${movie.id}`} className={styles.link}>
        <div className={styles.posterWrap}>
          {!imgLoaded && <div className={styles.posterSkeleton} />}
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={movie.title}
              className={`${styles.poster} ${imgLoaded ? styles.loaded : ''}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
            />
          ) : (
            <div className={styles.noPoster}>No Image</div>
          )}
          <div className={styles.overlay}>
            <span className={styles.rating}>⭐ {formatRating(movie.vote_average)}</span>
          </div>
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{movie.title}</h3>
          <p className={styles.date}>{formatDate(movie.release_date)}</p>
          {genreLabels.length > 0 && (
            <div className={styles.genres}>
              {genreLabels.map((genre) => (
                <span key={genre} className={styles.genre}>
                  {genre}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>

      <div className={styles.actions}>
        <motion.button
          className={`${styles.actionBtn} ${favorited ? styles.active : ''}`}
          onClick={handleFavorite}
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          whileTap={{ scale: 0.85 }}
        >
          {favorited ? '❤️' : '🤍'}
        </motion.button>
        <motion.button
          className={`${styles.actionBtn} ${inBasket ? styles.active : ''}`}
          onClick={handleBasket}
          aria-label="Add to basket"
          whileTap={{ scale: 0.85 }}
        >
          🛒
        </motion.button>
      </div>
    </motion.article>
  );
}
