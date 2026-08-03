import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Loader from './components/Loader';
import { ThemeProvider } from './context/ThemeContext';
import { BasketProvider } from './context/BasketContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ToastProvider } from './context/ToastContext';

// Lazy-loaded pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const Search = lazy(() => import('./pages/Search'));
const MovieDetails = lazy(() => import('./pages/MovieDetails'));
const Basket = lazy(() => import('./pages/Basket'));
const Favorites = lazy(() => import('./pages/Favorites'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Animated route wrapper — enables page transitions */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<Loader label="Loading page..." />}>
        <Routes location={location} key={location.pathname}>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="movie/:id" element={<MovieDetails />} />
            <Route path="basket" element={<Basket />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

/** Root application with providers and routing */
export default function App() {
  return (
    <ThemeProvider>
      <BasketProvider>
        <FavoritesProvider>
          <ToastProvider>
            <BrowserRouter>
              <AnimatedRoutes />
            </BrowserRouter>
          </ToastProvider>
        </FavoritesProvider>
      </BasketProvider>
    </ThemeProvider>
  );
}
