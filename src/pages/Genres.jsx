import React, { useState, useEffect } from "react";
import axios from "axios";
import GenreGrid from "../components/GenreGrid";
import MoviesGrid from "../components/MoviesGrid";
import { fetchMoviesByGenre, IMAGE_BASE_URL } from "../api/tmdb";
import { rateLimiter } from "../utils/rateLimiter";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#121212",
    marginBottom: "20px",
  },
  backButton: {
    padding: "10px 20px",
    marginBottom: "20px",
    backgroundColor: "#ffd600",
    border: "2px solid #ffd600",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "600",
    color: "#323232",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  loadingText: {
    textAlign: "center",
    marginTop: "40px",
    fontSize: "1.2rem",
    color: "#666",
  },
  errorText: {
    textAlign: "center",
    marginTop: "40px",
    fontSize: "1.2rem",
    color: "#d32f2f",
    padding: "20px",
    backgroundColor: "#ffebee",
    borderRadius: "8px",
  },
};

const Genres = () => {
  const [tmdbGenres, setTmdbGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        // Fetch genres list
        const genreRes = await rateLimiter.execute(() =>
          axios.get(`https://api.themoviedb.org/3/genre/movie/list`, {
            params: { api_key: API_KEY },
          })
        );

        const limitedGenres = genreRes.data.genres.slice(0, 20); // Reduced to 20

        // Fetch images one at a time with rate limiting
        const genresWithImages = [];
        for (const genre of limitedGenres) {
          try {
            const movieRes = await rateLimiter.execute(() =>
              axios.get(`https://api.themoviedb.org/3/discover/movie`, {
                params: {
                  api_key: API_KEY,
                  with_genres: genre.id,
                  sort_by: "popularity.desc",
                  page: 1,
                },
                timeout: 10000,
              })
            );

            const foundMovie = movieRes.data.results.find(
              (m) => m.backdrop_path || m.poster_path
            );

            const image = foundMovie
              ? `${IMAGE_BASE}${foundMovie.backdrop_path || foundMovie.poster_path}`
              : null;

            genresWithImages.push({
              id: genre.id,
              name: genre.name,
              image,
            });
          } catch (err) {
            console.error(`Error fetching image for ${genre.name}:`, err);
            genresWithImages.push({
              id: genre.id,
              name: genre.name,
              image: null,
            });
          }
        }

        setTmdbGenres(genresWithImages);
      } catch (err) {
        console.error("Error fetching genres:", err);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    if (!selectedGenre) return;

    let isCancelled = false;

    const loadMoviesByGenre = async () => {
      setLoading(true);
      setError(null);
      setMovies([]);
      
      try {
        console.log("Fetching movies for:", selectedGenre.name);
        
        const results = await fetchMoviesByGenre(selectedGenre.id, 5); // 5 pages = ~100 movies

        if (isCancelled) return;

        if (!results || results.length === 0) {
          setError("No movies found for this genre.");
          return;
        }

        const mappedMovies = results.map((movie) => ({
          id: movie.id,
          title: movie.title,
          year: movie.release_date ? movie.release_date.split("-")[0] : "N/A",
          duration: movie.runtime ? `${movie.runtime} min` : "—",
          rating: movie.vote_average,
          image: movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : "/images/placeholder.png",
          ...movie,
        }));

        setMovies(mappedMovies);
        setError(null);
        
      } catch (err) {
        console.error("Error:", err);
        
        if (!isCancelled) {
          if (err.response?.status === 429) {
            setError("Too many requests. Please wait a moment and try again.");
          } else {
            setError(`Failed to fetch movies: ${err.message}`);
          }
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    loadMoviesByGenre();

    return () => {
      isCancelled = true;
    };
  }, [selectedGenre]);

  const handleBackToGenres = () => {
    setSelectedGenre(null);
    setMovies([]);
    setError(null);
  };

  return (
    <div style={styles.container}>
      {!selectedGenre ? (
        <>
          <h1 style={styles.heading}>Browse by Genre</h1>
          <GenreGrid tmdbGenres={tmdbGenres} onGenreClick={setSelectedGenre} />
        </>
      ) : (
        <>
          <button style={styles.backButton} onClick={handleBackToGenres}>
            ← Back to Genres
          </button>

          {loading && (
            <p style={styles.loadingText}>
              Loading {selectedGenre.name} movies...
            </p>
          )}

          {error && (
            <div style={styles.errorText}>
              <p>{error}</p>
              <button
                onClick={() => setSelectedGenre({ ...selectedGenre })}
                style={{
                  ...styles.backButton,
                  marginTop: "10px",
                  backgroundColor: "#2196f3",
                  borderColor: "#2196f3",
                  color: "#fff",
                }}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && movies.length > 0 && (
            <MoviesGrid
              title={`${selectedGenre.name} Movies`}
              subtitle={`Showing ${movies.length} popular movies`}
              movies={movies}
              onCardClick={(movie) => console.log("Movie clicked:", movie)}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Genres;
