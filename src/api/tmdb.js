import axios from "axios";
import { rateLimiter } from "../utils/rateLimiter";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// Simple cache to prevent duplicate requests
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function getCacheKey(endpoint, params) {
  return `${endpoint}_${JSON.stringify(params)}`;
}

function getFromCache(key) {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`Cache hit for: ${key}`);
    return cached.data;
  }
  return null;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

// Helper to fetch multiple pages with rate limiting
async function fetchMultiplePages(endpoint, params = {}, maxPages = 20) {
  let allResults = [];
  
  for (let page = 1; page <= maxPages; page++) {
    try {
      const cacheKey = getCacheKey(endpoint, { ...params, page });
      const cached = getFromCache(cacheKey);
      
      if (cached) {
        allResults = allResults.concat(cached.results);
        if (cached.results.length < 20) break;
        continue;
      }

      console.log(`Fetching page ${page} for ${endpoint}`);
      
      // Use rate limiter
      const res = await rateLimiter.execute(() =>
        axios.get(`${BASE_URL}/${endpoint}`, {
          params: { ...params, page, api_key: API_KEY },
          timeout: 15000,
        })
      );
      
      console.log(`Page ${page} returned ${res.data.results.length} results`);
      
      setCache(cacheKey, res.data);
      allResults = allResults.concat(res.data.results);
      
      if (res.data.results.length < 20 || page >= res.data.total_pages) {
        console.log(`Stopping at page ${page} (total: ${allResults.length})`);
        break;
      }
      
    } catch (error) {
      console.error(`Error fetching page ${page}:`, error.message);
      
      if (error.response?.status === 429) {
        console.warn("Rate limit hit, waiting 2 seconds...");
        await new Promise(resolve => setTimeout(resolve, 2000));
        page--; // Retry this page
        continue;
      }
      
      if (page === 1) throw error;
      break;
    }
  }
  
  return allResults;
}

// Trending / popular
export async function fetchTrendingShows(maxPages = 20) {
  return fetchMultiplePages("tv/popular", {}, maxPages);
}

export async function fetchTrendingMovies(maxPages = 20) {
  return fetchMultiplePages("movie/popular", {}, maxPages);
}

// Top rated / most binged
export async function fetchMostBingedShows(maxPages = 20) {
  return fetchMultiplePages("tv/top_rated", {}, maxPages);
}

// Most added shows
export async function fetchMostAddedShows(maxPages = 20) {
  return fetchMultiplePages("tv/popular", {}, maxPages);
}

// Genres
export async function fetchMovieGenres() {
  const cacheKey = "movie_genres";
  const cached = getFromCache(cacheKey);
  if (cached) return cached.genres;

  try {
    const res = await rateLimiter.execute(() =>
      axios.get(`${BASE_URL}/genre/movie/list`, {
        params: { api_key: API_KEY },
        timeout: 10000,
      })
    );
    setCache(cacheKey, res.data);
    return res.data.genres;
  } catch (error) {
    console.error('Error fetching movie genres:', error);
    throw error;
  }
}

// Fetch movies by genre
export async function fetchMoviesByGenre(genreId, maxPages = 5) { // Reduced to 5 pages
  if (!genreId) {
    throw new Error("Genre ID is required");
  }
  
  console.log(`Fetching movies for genre ID: ${genreId}`);
  
  try {
    const results = await fetchMultiplePages(
      "discover/movie",
      { 
        with_genres: genreId, 
        sort_by: "popularity.desc",
        include_adult: false,
        include_video: false,
      },
      maxPages
    );
    
    console.log(`Successfully fetched ${results.length} movies for genre ${genreId}`);
    return results;
    
  } catch (error) {
    console.error(`Failed to fetch movies for genre ${genreId}:`, error);
    throw error;
  }
}

export { IMAGE_BASE_URL };
