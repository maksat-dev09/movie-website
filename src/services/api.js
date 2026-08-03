import axios from 'axios';
import { TMDB_IMAGE_SIZES } from '../constants';
import {
  getMockTrending,
  getMockPopular,
  getMockTopRated,
  getMockUpcoming,
  getMockMovieDetails,
  getMockSearch,
  getMockSimilar,
} from './mockData';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';

/** True when a real TMDB API key is provided in .env */
export function isApiConfigured() {
  return Boolean(API_KEY && API_KEY !== 'your_tmdb_api_key_here');
}

/** Demo mode — works without .env or API key */
export function isDemoMode() {
  return !isApiConfigured();
}

/** Shared axios instance for TMDB (only used when API key exists) */
const api = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
  timeout: 15000,
});

/** Try live API first; fall back to demo data on missing key or error */
async function withFallback(liveFn, mockFn) {
  if (isDemoMode()) return mockFn();
  try {
    return await liveFn();
  } catch {
    return mockFn();
  }
}

/** Build full image URL from TMDB path */
export function getImageUrl(path, size = TMDB_IMAGE_SIZES.POSTER) {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getPopularMovies(page = 1) {
  return withFallback(
    () => api.get('/movie/popular', { params: { page } }),
    () => getMockPopular(page),
  );
}

export function getTrendingMovies(page = 1) {
  return withFallback(
    () => api.get('/trending/movie/week', { params: { page } }),
    () => getMockTrending(page),
  );
}

export function getTopRatedMovies(page = 1) {
  return withFallback(
    () => api.get('/movie/top_rated', { params: { page } }),
    () => getMockTopRated(page),
  );
}

export function getUpcomingMovies(page = 1) {
  return withFallback(
    () => api.get('/movie/upcoming', { params: { page } }),
    () => getMockUpcoming(page),
  );
}

/** Fetches details, videos, credits, and similar in one request */
export function getMovieDetails(id) {
  return withFallback(
    () =>
      api.get(`/movie/${id}`, {
        params: { append_to_response: 'videos,credits,similar' },
      }),
    () => getMockMovieDetails(id),
  );
}

export function searchMovies(query, page = 1) {
  return withFallback(
    () => api.get('/search/movie', { params: { query, page } }),
    () => getMockSearch(query, page),
  );
}

export function getSimilarMovies(id, page = 1) {
  return withFallback(
    () => api.get(`/movie/${id}/similar`, { params: { page } }),
    () => getMockSimilar(id, page),
  );
}

export default api;
