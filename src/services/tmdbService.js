const BASE_URL = 'https://api.themoviedb.org/3/movie';
const API_KEY = '1865f43a0549ca50d341dd9ab8b29f49';
const DEFAULT_LANGUAGE = 'es-ES';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

/**
 * Construye la URL completa de una imagen de TMDB.
 * Si la película o actor no tiene imagen, devuelve null.
 */
export function getImageUrl(path) {
  if (!path) return null;
  return `${IMAGE_BASE_URL}${path}`;
}

/**
 * Función genérica para hacer peticiones GET a la API de The Movie Database.
 */
async function requestTmdb(endpoint) {
  const separator = endpoint.includes('?') ? '&' : '?';
  const url = `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}&language=${DEFAULT_LANGUAGE}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error TMDB (${response.status}) al consultar ${endpoint}`);
  }
  return response.json();
}

export const tmdbService = {
  getNowPlaying: () => requestTmdb('/now_playing'),
  getPopular: () => requestTmdb('/popular'),
  getTopRated: () => requestTmdb('/top_rated'),
  getUpcoming: (page = 1) => requestTmdb(`/upcoming?page=${page}`),
  getMovieById: (movieId) => requestTmdb(`/${movieId}`),
  getMovieCredits: (movieId) => requestTmdb(`/${movieId}/credits`),
};
