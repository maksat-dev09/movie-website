import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import styles from './ThemeSwitcher.module.scss';

/** Animated sun/moon toggle for light/dark mode */
export default function ThemeSwitcher() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      className={styles.switcher}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      <motion.div
        className={styles.track}
        animate={{ backgroundColor: isDark ? 'rgba(129, 140, 248, 0.2)' : 'rgba(251, 191, 36, 0.2)' }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className={styles.thumb}
          animate={{ x: isDark ? 28 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <motion.span
            className={styles.icon}
            initial={false}
            animate={{ rotate: isDark ? 0 : 180, scale: isDark ? 1 : 0.8 }}
            transition={{ duration: 0.4 }}
          >
            {isDark ? '🌙' : '☀️'}
          </motion.span>
        </motion.div>
      </motion.div>
    </motion.button>
  );
}
