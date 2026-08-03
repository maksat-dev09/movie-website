import { motion } from 'framer-motion';
import styles from './Loader.module.scss';

/** Centered spinner for loading states */
export default function Loader({ size = 'md', label = 'Loading...' }) {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="status"
      aria-label={label}
    >
      <div className={`${styles.spinner} ${styles[size]}`} />
      {label && <span className={styles.label}>{label}</span>}
    </motion.div>
  );
}
