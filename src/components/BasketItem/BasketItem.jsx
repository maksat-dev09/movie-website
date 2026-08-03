import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getImageUrl } from '../../services/api';
import { TMDB_IMAGE_SIZES } from '../../constants';
import { formatRating } from '../../utils/format';
import { useBasket } from '../../context/BasketContext';
import ConfirmModal from '../ConfirmModal';
import Button from '../Button';
import styles from './BasketItem.module.scss';

/** Single basket row with quantity controls and delete confirmation */
export default function BasketItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromBasket } = useBasket();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [removing, setRemoving] = useState(false);

  const posterUrl = getImageUrl(item.poster_path, TMDB_IMAGE_SIZES.THUMB);

  const handleConfirmDelete = async () => {
    setRemoving(true);
    await new Promise((r) => setTimeout(r, 300));
    removeFromBasket(item.id);
  };

  return (
    <>
      <AnimatePresence mode="popLayout">
        {!removing && (
          <motion.div
            className={styles.item}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <Link to={`/movie/${item.id}`} className={styles.posterLink}>
              {posterUrl ? (
                <img src={posterUrl} alt={item.title} className={styles.poster} loading="lazy" />
              ) : (
                <div className={styles.noPoster}>🎬</div>
              )}
            </Link>

            <div className={styles.details}>
              <Link to={`/movie/${item.id}`} className={styles.title}>
                {item.title}
              </Link>
              <p className={styles.meta}>
                ⭐ {formatRating(item.vote_average)} · ${item.price.toFixed(2)} each
              </p>

              <div className={styles.controls}>
                <div className={styles.quantity}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className={styles.qtyValue}>{item.quantity}</span>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => increaseQuantity(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <span className={styles.subtotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              variant="icon"
              className={styles.deleteBtn}
              onClick={() => setConfirmOpen(true)}
              aria-label="Remove from basket"
            >
              🗑️
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Remove from Basket"
        message={`Are you sure you want to remove "${item.title}" from your basket?`}
        confirmLabel="Remove"
      />
    </>
  );
}
