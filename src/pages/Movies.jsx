import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import MoviesGrid from "../components/MoviesGrid";
import MovieDetail from "../pages/MovieDetail";
import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const styles = {
  moviesPage: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  container: { width: "100%" },
  pageHeader: { marginBottom: "1rem", paddingTop: "1rem" },
  pageTitle: {
    fontSize: "2.25rem",
    fontWeight: "700",
    color: "#121212",
    margin: 0,
  },
  pageSubtitle: {
    fontSize: "1rem",
    color: "#666666",
    marginTop: "0.25rem",
    marginBottom: "1rem",
  },
  filters: {
    display: "flex",
    gap: "2rem",
    marginBottom: "1.5rem",
    justifyContent: "flex-end",
    flexWrap: "wrap",
  },
  filterGroup: { display: "flex", flexDirection: "column", minWidth: "160px", gap: "0.6rem" },
  filterLabel: { color: "#212121", fontWeight: "500", fontSize: "1rem", marginBottom: "2px" },
  filterSelect: {
    padding: "8px 16px",
    border: "2px solid #ffd600",
    borderRadius: "8px",
    background: "#fffbea",
    fontSize: "1.02rem",
    color: "#323232",
    boxShadow: "0 1px 4px -2px #21212133",
    outline: "none",
    transition: "border-color 0.2s",
  },
};

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Movies = () => {
  const query = useQuery();
  const location = useLocation();
  const moviesFromState = location.state?.movies || null;
  const listType = location.state?.listType || null;
  const genreId = query.get("genre");
  const [genreName, setGenreName] = useState(location.state?.listType || null);
  const [movies, setMovies] = useState(moviesFromState || []);
  const [loading, setLoading] = useState(!moviesFromState);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("title");
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Helper to fetch movie details
  const fetchMovieDetails = async (movieId) => {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${movieId}`, {
      params: { api_key: API_KEY },
    });
    return res.data;
  };

  useEffect(() => {
    console.log("Genre ID from query:", genreId);

    setGenreName(location.state?.listType || null);

    const fetchMoviesMultiPage = async (maxPages = 30) => {
      try {
        setLoading(true);
        let allMovies = [];
        for (let page = 1; page <= maxPages; page++) {
          const res = await axios.get(
            genreId
              ? `https://api.themoviedb.org/3/discover/movie`
              : `https://api.themoviedb.org/3/movie/popular`,
            {
              params: genreId
                ? {
                    api_key: API_KEY,
                    with_genres: genreId,
                    sort_by: "popularity.desc",
                    page,
                  }
                : { api_key: API_KEY, page },
            }
          );
          allMovies = allMovies.concat(res.data.results);
          if (res.data.results.length < 20) break;
        }

        // Remove duplicates
        const uniqueMovies = [];
        const ids = new Set();
        for (const movie of allMovies) {
          if (!ids.has(movie.id)) {
            ids.add(movie.id);
            uniqueMovies.push(movie);
          }
        }

        // Fetch detailed info to get runtime
        const detailedMovies = await Promise.all(
          uniqueMovies.map((movie) => fetchMovieDetails(movie.id))
        );

        setMovies(detailedMovies);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch movies.");
      } finally {
        setLoading(false);
      }
    };

    if (moviesFromState) {
      setMovies(moviesFromState);
      setLoading(false);
    } else {
      fetchMoviesMultiPage();
    }
  }, [genreId, location.state]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  const filteredMovies = movies.filter((movie) => {
    if (filter === "all") return true;
    if (filter === "high-rated") return movie.vote_average >= 8.0;
    return movie.release_date?.startsWith(filter);
  });

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortBy === "title") return a.title.localeCompare(b.title);
    if (sortBy === "year") return b.release_date.localeCompare(a.release_date);
    if (sortBy === "rating") return b.vote_average - a.vote_average;
    return 0;
  });

  const movieData = sortedMovies.map((movie) => ({
    id: movie.id,
    title: movie.title,
    duration: movie.runtime ? `${movie.runtime} min` : "—",
    year: movie.release_date ? movie.release_date.split("-")[0] : "N/A",
    rating: movie.vote_average,
    image: movie.poster_path ? IMAGE_BASE + movie.poster_path : "/images/placeholder.png",
    ...movie,
  }));

  return (
    <div style={styles.moviesPage}>
      <div style={styles.container}>
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>
            {genreName
              ? `Movies - ${genreName}`
              : listType
              ? listType
              : "All Movies"}
          </h1>
          <p style={styles.pageSubtitle}>Discover and track your favorite films</p>
        </div>

        <div style={styles.filters}>
          <div style={styles.filterGroup}>
            <label htmlFor="year-filter" style={styles.filterLabel}>
              Filter by Year:
            </label>
            <select
              id="year-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="high-rated">High Rated (8.0+)</option>
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label htmlFor="sort-select" style={styles.filterLabel}>
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="title">Title (A-Z)</option>
              <option value="year">Year (Newest)</option>
              <option value="rating">Rating (Highest)</option>
            </select>
          </div>
        </div>

        <MoviesGrid
           title={`popular movies found`}
          // title={`${movieData.length} movies found`}
          movies={movieData}
          onCardClick={setSelectedMovie}
        />

        {selectedMovie && (
          <MovieDetail movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
        )}
      </div>
    </div>
  );
};

export default Movies;
