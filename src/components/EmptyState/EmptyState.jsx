import { motion } from 'framer-motion';
import styles from './EmptyState.module.scss';

/** Reusable empty state with icon, title, and optional action */
export default function EmptyState({ icon = '🎬', title, description, action }) {
  return (
    <motion.div
      className={styles.empty}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span className={styles.icon}>{icon}</span>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </motion.div>
  );
}
