/** Application-wide constants */

export const STORAGE_KEYS = {
  THEME: 'cinevault_theme',
  BASKET: 'cinevault_basket',
  FAVORITES: 'cinevault_favorites',
};

export const ROUTES = {
  HOME: '/',
  SEARCH: '/search',
  MOVIE: '/movie/:id',
  BASKET: '/basket',
  FAVORITES: '/favorites',
};

export const TMDB_IMAGE_SIZES = {
  POSTER: 'w500',
  BACKDROP: 'w1280',
  PROFILE: 'w185',
  THUMB: 'w200',
};

export const MOVIE_PRICE = 9.99;

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/search', label: 'Search' },
  { path: '/favorites', label: 'Favorites' },
  { path: '/basket', label: 'Basket' },
];
