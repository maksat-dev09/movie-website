import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MOVIE_PRICE, STORAGE_KEYS } from '../constants';
import { getStorageItem, setStorageItem } from '../utils/storage';

const BasketContext = createContext(null);

/** Build a basket item from movie data */
function createBasketItem(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
    quantity: 1,
    price: MOVIE_PRICE,
  };
}

/** Shopping basket with localStorage persistence */
export function BasketProvider({ children }) {
  const [items, setItems] = useState(() => getStorageItem(STORAGE_KEYS.BASKET, []));

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.BASKET, items);
  }, [items]);

  const addToBasket = (movie) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === movie.id);
      if (existing) {
        return prev.map((item) =>
          item.id === movie.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, createBasketItem(movie)];
    });
  };

  const removeFromBasket = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)),
    );
  };

  const decreaseQuantity = (id) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearBasket = () => setItems([]);

  const isInBasket = (id) => items.some((item) => item.id === id);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  return (
    <BasketContext.Provider
      value={{
        items,
        addToBasket,
        removeFromBasket,
        increaseQuantity,
        decreaseQuantity,
        clearBasket,
        isInBasket,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
}

export function useBasket() {
  const context = useContext(BasketContext);
  if (!context) throw new Error('useBasket must be used within BasketProvider');
  return context;
}
