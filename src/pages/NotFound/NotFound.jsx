import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../../components/Button';
import styles from './NotFound.module.scss';

/** Custom 404 page */
export default function NotFound() {
  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span className={styles.code}>404</span>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.message}>
        The page you are looking for might have been removed or is temporarily unavailable.
      </p>
      <Link to="/">
        <Button variant="primary" size="lg">
          Back to Home
        </Button>
      </Link>
    </motion.div>
  );
}
