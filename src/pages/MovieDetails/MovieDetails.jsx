import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getMovieDetails, getImageUrl } from '../../services/api';
import { TMDB_IMAGE_SIZES } from '../../constants';
import { formatDate, formatCurrency, formatRuntime, formatRating } from '../../utils/format';
import { useBasket } from '../../context/BasketContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useToast } from '../../context/ToastContext';
import MovieCard from '../../components/MovieCard';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import ErrorState from '../../components/ErrorState';
import styles from './MovieDetails.module.scss';

/** Full movie details page with cast, trailer, and similar movies */
export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToBasket, isInBasket } = useBasket();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { showToast } = useToast();

  useEffect(() => {
    setLoading(true);
    setError(null);

    getMovieDetails(id)
      .then(({ data }) => setMovie(data))
      .catch(() => setError('Failed to load movie details'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className={styles.loader}>
        <Loader label="Loading movie details..." />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <ErrorState
        title="Movie Not Found"
        message={error || 'This movie could not be found.'}
        onRetry={() => window.location.reload()}
      />
    );
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, TMDB_IMAGE_SIZES.BACKDROP);
  const posterUrl = getImageUrl(movie.poster_path, TMDB_IMAGE_SIZES.POSTER);
  const trailer = movie.videos?.results?.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube',
  );
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const similar = movie.similar?.results?.slice(0, 6) || [];
  const favorited = isFavorite(movie.id);
  const inBasket = isInBasket(movie.id);

  const handleBasket = () => {
    addToBasket(movie);
    showToast(`Added "${movie.title}" to basket`, 'success');
  };

  const handleFavorite = () => {
    toggleFavorite(movie);
    showToast(
      favorited ? 'Removed from favorites' : 'Added to favorites',
      'success',
    );
  };

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop hero */}
      <section className={styles.hero}>
        {backdropUrl && <img src={backdropUrl} alt="" className={styles.backdrop} />}
        <div className={styles.heroOverlay} />
      </section>

      <div className={styles.content}>
        <div className={styles.main}>
          {posterUrl && (
            <motion.img
              src={posterUrl}
              alt={movie.title}
              className={styles.poster}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            />
          )}

          <motion.div
            className={styles.info}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className={styles.title}>{movie.title}</h1>
            {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}

            <div className={styles.meta}>
              <span className={styles.rating}>⭐ {formatRating(movie.vote_average)}</span>
              <span>{formatDate(movie.release_date)}</span>
              <span>{formatRuntime(movie.runtime)}</span>
            </div>

            <div className={styles.genres}>
              {movie.genres?.map((g) => (
                <span key={g.id} className={styles.genre}>
                  {g.name}
                </span>
              ))}
            </div>

            <p className={styles.overview}>{movie.overview}</p>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Budget</span>
                <span>{formatCurrency(movie.budget)}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Revenue</span>
                <span>{formatCurrency(movie.revenue)}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Vote Average</span>
                <span>{formatRating(movie.vote_average)} / 10</span>
              </div>
            </div>

            {movie.production_companies?.length > 0 && (
              <div className={styles.companies}>
                <h3>Production</h3>
                <div className={styles.companyList}>
                  {movie.production_companies.slice(0, 5).map((c) => (
                    <span key={c.id} className={styles.company}>
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.actions}>
              <Button variant="primary" onClick={handleBasket}>
                {inBasket ? '✓ In Basket' : '🛒 Add to Basket'}
              </Button>
              <Button variant="secondary" onClick={handleFavorite}>
                {favorited ? '❤️ Favorited' : '🤍 Add to Favorites'}
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Trailer */}
        {trailer && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>🎥 Trailer</h2>
            <div className={styles.trailerWrap}>
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {/* Cast */}
        {cast.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>🎭 Cast</h2>
            <div className={styles.castGrid}>
              {cast.map((person) => (
                <div key={person.id} className={styles.castCard}>
                  {person.profile_path ? (
                    <img
                      src={getImageUrl(person.profile_path, TMDB_IMAGE_SIZES.PROFILE)}
                      alt={person.name}
                      loading="lazy"
                    />
                  ) : (
                    <div className={styles.castPlaceholder}>👤</div>
                  )}
                  <p className={styles.castName}>{person.name}</p>
                  <p className={styles.castRole}>{person.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar */}
        {similar.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>🎬 Similar Movies</h2>
            <div className={styles.similarGrid}>
              {similar.map((m, i) => (
                <MovieCard key={m.id} movie={m} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  );
}
