const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const checkApiKey = () => {
  if (!API_KEY || API_KEY === 'your_tmdb_v3_api_key_here') {
    throw new Error(
      'Missing VITE_TMDB_API_KEY in .env file. Add your TMDB key and restart npm run dev.'
    );
  }
};

export const getPosterUrl = (path, size = 'w500') => {
  if (!path) {
    return 'https://placehold.co/500x750/151820/fef08a?text=No+Poster';
  }
  return `${IMAGE_BASE}/${size}${path}`;
};

export const fetchTrendingMovies = async (timeWindow = 'week', page = 1, signal) => {
  checkApiKey();
  const res = await fetch(
    `${BASE_URL}/trending/movie/${timeWindow}?api_key=${API_KEY}&page=${page}`,
    { signal }
  );
  if (!res.ok) throw new Error(`Failed to load trending movies (HTTP ${res.status}).`);
  return res.json();
};

export const searchMovies = async (query, page = 1, signal) => {
  checkApiKey();
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}&page=${page}&include_adult=false`,
    { signal }
  );
  if (!res.ok) throw new Error(`Search failed (HTTP ${res.status}).`);
  return res.json();
};

export const fetchGenres = async (signal) => {
  checkApiKey();
  const res = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`,
    { signal }
  );
  if (!res.ok) throw new Error(`Failed to fetch genres (HTTP ${res.status}).`);
  const data = await res.json();
  return data.genres || [];
};

export const fetchMovieDetails = async (movieId, signal) => {
  checkApiKey();
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,recommendations`,
    { signal }
  );
  if (!res.ok) throw new Error(`Movie details unavailable (HTTP ${res.status}).`);
  return res.json();
};

export const fetchMovieRecommendations = async (movieId, signal) => {
  checkApiKey();
  const endpoint = movieId
    ? `${BASE_URL}/movie/${movieId}/recommendations?api_key=${API_KEY}&page=1`
    : `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=1`;
  const res = await fetch(endpoint, { signal });
  if (!res.ok) throw new Error(`Failed to load recommendations (HTTP ${res.status}).`);
  const data = await res.json();
  return data.results || [];
};