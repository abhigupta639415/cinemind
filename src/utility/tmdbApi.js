import { API_OPTIONS, TMDB_BASE_URL } from "./constant";

/**
 * Helper to safely perform TMDB requests with error handling and retry resilience
 */
const safeFetch = async (url, retries = 2) => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, API_OPTIONS);
      if (!response.ok) {
        console.warn(`TMDB API request failed with status: ${response.status} for ${url}`);
        return null;
      }
      const data = await response.json();
      return data;
    } catch (error) {
      if (attempt < retries) {
        // Wait 400ms before retrying on transient connection resets
        await new Promise((res) => setTimeout(res, 400));
        continue;
      }
      console.error("TMDB API network error:", error);
      return null;
    }
  }
  return null;
};

/**
 * Fetch Now Playing Movies
 */
export const getNowPlayingMovies = async (page = 1) => {
  const url = `${TMDB_BASE_URL}/movie/now_playing?language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data?.results || [];
};

/**
 * Fetch Popular Movies
 */
export const getPopularMovies = async (page = 1) => {
  const url = `${TMDB_BASE_URL}/movie/popular?language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data?.results || [];
};

/**
 * Fetch Top Rated Movies
 */
export const getTopRatedMovies = async (page = 1) => {
  const url = `${TMDB_BASE_URL}/movie/top_rated?language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data?.results || [];
};

/**
 * Fetch Upcoming Movies
 */
export const getUpcomingMovies = async (page = 1) => {
  const url = `${TMDB_BASE_URL}/movie/upcoming?language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data?.results || [];
};

/**
 * Fetch Movies by Genre (e.g., Horror: 27, Comedy: 35, Action: 28, Sci-Fi: 878)
 */
export const getGenreMovies = async (genreId, page = 1) => {
  const url = `${TMDB_BASE_URL}/discover/movie?with_genres=${genreId}&language=en-US&sort_by=popularity.desc&page=${page}`;
  const data = await safeFetch(url);
  return data?.results || [];
};

/**
 * Fetch Detailed Movie Information by Movie ID
 */
export const getMovieDetails = async (movieId) => {
  if (!movieId) return null;
  const url = `${TMDB_BASE_URL}/movie/${movieId}?language=en-US&append_to_response=videos,credits`;
  return await safeFetch(url);
};

/**
 * Fetch Videos/Trailers for a Movie
 */
export const getMovieVideos = async (movieId) => {
  if (!movieId) return [];
  const url = `${TMDB_BASE_URL}/movie/${movieId}/videos?language=en-US`;
  const data = await safeFetch(url);
  return data?.results || [];
};

/**
 * Fetch Trending Movies (daily)
 * Returns null on failure so callers can distinguish API errors from empty results.
 */
export const getTrendingMovies = async () => {
  const url = `${TMDB_BASE_URL}/trending/movie/day?language=en-US`;
  const data = await safeFetch(url);
  return data ? data.results || [] : null;
};

/**
 * Fetch Popular Movies in India
 * Returns null on failure so callers can distinguish API errors from empty results.
 */
export const getPopularInIndiaMovies = async (page = 1) => {
  const url = `${TMDB_BASE_URL}/discover/movie?region=IN&with_origin_country=IN&sort_by=popularity.desc&include_adult=false&language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data ? data.results || [] : null;
};

/**
 * Fetch Top Rated Movies (nullable variant for error-aware UIs)
 */
export const getTopRatedMoviesWithStatus = async (page = 1) => {
  const url = `${TMDB_BASE_URL}/movie/top_rated?language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data ? data.results || [] : null;
};

/**
 * Search TMDB Movies by Query string
 */
export const searchMovies = async (query, page = 1) => {
  if (!query || !query.trim()) return [];
  const url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(
    query.trim()
  )}&include_adult=false&language=en-US&page=${page}`;
  const data = await safeFetch(url);
  return data?.results || [];
};
