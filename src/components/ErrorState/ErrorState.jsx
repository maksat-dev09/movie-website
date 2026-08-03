import { motion } from 'framer-motion';
import Button from '../Button';
import styles from './ErrorState.module.scss';

/** API / network error display with retry action */
export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load the data. Please try again.',
  onRetry,
  icon = '⚠️',
}) {
  return (
    <motion.div
      className={styles.error}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <span className={styles.icon}>{icon}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </motion.div>
  );
}
