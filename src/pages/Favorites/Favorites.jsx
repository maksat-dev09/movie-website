import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFavorites } from '../../context/FavoritesContext';
import MovieCard from '../../components/MovieCard';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import styles from './Favorites.module.scss';

/** Favorites page displaying saved movies from localStorage */
export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className={styles.title}>❤️ Your Favorites</h1>

      {favorites.length === 0 ? (
        <EmptyState
          icon="❤️"
          title="No favorites yet"
          description="Tap the heart icon on any movie card to save it here."
          action={
            <Link to="/">
              <Button variant="primary">Discover Movies</Button>
            </Link>
          }
        />
      ) : (
        <>
          <p className={styles.count}>
            {favorites.length} favorite{favorites.length !== 1 ? 's' : ''}
          </p>
          <div className={styles.grid}>
            {favorites.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} index={index} />
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}
