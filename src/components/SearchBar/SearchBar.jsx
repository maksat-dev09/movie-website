import { motion } from 'framer-motion';
import styles from './SearchBar.module.scss';

/**
 * Search input with icon and optional loading indicator.
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search movies...',
  loading = false,
  autoFocus = false,
}) {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <span className={styles.icon} aria-hidden="true">
        🔍
      </span>
      <input
        type="search"
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        aria-label="Search movies"
      />
      {loading && <span className={styles.loader} aria-hidden="true" />}
    </motion.div>
  );
}
