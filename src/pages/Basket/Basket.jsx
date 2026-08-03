import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useBasket } from '../../context/BasketContext';
import { useToast } from '../../context/ToastContext';
import BasketItem from '../../components/BasketItem';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import ConfirmModal from '../../components/ConfirmModal';
import styles from './Basket.module.scss';

/** Shopping basket page with quantity controls and clear all */
export default function Basket() {
  const { items, totalCount, totalPrice, clearBasket } = useBasket();
  const { showToast } = useToast();
  const [clearConfirm, setClearConfirm] = useState(false);

  const handleClearAll = () => {
    clearBasket();
    showToast('Basket cleared', 'info');
    setClearConfirm(false);
  };

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>🛒 Your Basket</h1>
        {items.length > 0 && (
          <Button variant="ghost" onClick={() => setClearConfirm(true)}>
            Clear All
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon="🛒"
          title="Your basket is empty"
          description="Browse movies and add them to your basket to get started."
          action={
            <Link to="/">
              <Button variant="primary">Browse Movies</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <span className={styles.summaryLabel}>Total Items</span>
              <span className={styles.summaryValue}>{totalCount}</span>
            </div>
            <div className={styles.summaryCard}>
              <span className={styles.summaryLabel}>Total Price</span>
              <span className={styles.summaryValue}>${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <div className={styles.list}>
              {items.map((item) => (
                <BasketItem key={item.id} item={item} />
              ))}
            </div>
          </AnimatePresence>

          <div className={styles.checkout}>
            <div className={styles.total}>
              <span>Total</span>
              <span className={styles.totalPrice}>${totalPrice.toFixed(2)}</span>
            </div>
            <Button variant="primary" size="lg" onClick={() => showToast('Checkout coming soon!', 'info')}>
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={clearConfirm}
        onClose={() => setClearConfirm(false)}
        onConfirm={handleClearAll}
        title="Clear Basket"
        message="Are you sure you want to remove all items from your basket?"
        confirmLabel="Clear All"
      />
    </motion.div>
  );
}
