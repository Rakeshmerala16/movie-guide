import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Hero from "../components/Hero";
import ShowList from "../components/ShowList";
import MovieList from "../components/MovieList";
import GenreGrid from "../components/GenreGrid";
import MovieDetail from "../pages/MovieDetail";
import ShowDetail from "../pages/ShowDetail";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const styles = {
  homePage: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px 64px",
  },
  section: {
    marginBottom: "48px",
  },
  homeMovieList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
    padding: "0",
  },
  homeShowList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
    padding: "0",
  },
};

const SectionHeader = ({ title, subtitle, onClick }) => (
  <div
    style={{ cursor: onClick ? "pointer" : "default", marginBottom: "28px" }}
    onClick={onClick}
  >
    <h2
      style={{
        fontSize: "2.05rem",
        fontWeight: "700",
        color: "#121212",
        margin: "36px 0 6px 0",
        lineHeight: 1.1,
        letterSpacing: "-0.5px",
      }}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        style={{
          fontSize: "1.06rem",
          fontWeight: "400",
          color: "#666666",
          marginBottom: 0,
          lineHeight: 1.4,
          maxWidth: "540px",
          textAlign: "left",
        }}
      >
        {subtitle}
      </p>
    )}
  </div>
);

const Home = () => {
  const navigate = useNavigate();

  const [trendingShows, setTrendingShows] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [mostBingedShows, setMostBingedShows] = useState([]);
  const [mostAddedShows, setMostAddedShows] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);

  // Helper to fetch multiple pages
  const fetchMultiplePages = async (endpoint, pages = 3, params = {}) => {
    let allResults = [];
    for (let page = 1; page <= pages; page++) {
      const res = await axios.get(`${BASE_URL}/${endpoint}`, {
        params: { api_key: API_KEY, page, ...params },
      });
      allResults = allResults.concat(res.data.results);
      if (res.data.results.length < 20) break;
    }
    return allResults;
  };

  // Fetch detailed show info
  const fetchShowDetails = async (showId) => {
    const res = await axios.get(`${BASE_URL}/tv/${showId}`, { params: { api_key: API_KEY } });
    return res.data;
  };

  // Fetch detailed movie info
  const fetchMovieDetails = async (movieId) => {
    const res = await axios.get(`${BASE_URL}/movie/${movieId}`, { params: { api_key: API_KEY } });
    return res.data;
  };

  const formatStatus = (status) => {
  if (!status) return "Unknown";
  if (status.toLowerCase() === "returning series") return "Continuing";
  return status;
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch shows
        const shows = await fetchMultiplePages("tv/popular", 3);
        // Fetch detailed info in parallel (beware rate limits)
        const detailedShows = await Promise.all(shows.map(show => fetchShowDetails(show.id)));

        setTrendingShows(
          detailedShows.map(show => ({
            id: show.id,
            title: show.name,
            seasons: Array.isArray(show.seasons) ? show.seasons.length : 1,
            year: show.first_air_date ? show.first_air_date.split("-")[0] : "N/A",
            status: formatStatus(show.status),
            image: show.poster_path ? `${IMAGE_BASE_URL}${show.poster_path}` : "/images/placeholder.png",
            ...show,
          }))
        );

        // Fetch movies
        const movies = await fetchMultiplePages("movie/popular", 3);
        const detailedMovies = await Promise.all(movies.map(movie => fetchMovieDetails(movie.id)));

        setTrendingMovies(
          detailedMovies.map(movie => ({
            id: movie.id,
            title: movie.title,
            duration: movie.runtime ? `${movie.runtime} min` : "N/A",
            year: movie.release_date ? movie.release_date.split("-")[0] : "N/A",
            image: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : "/images/placeholder.png",
            ...movie,
          }))
        );

        // Top rated shows for most binged
        const topRatedShows = await fetchMultiplePages("tv/top_rated", 3);
        const detailedTopRated = await Promise.all(topRatedShows.map(show => fetchShowDetails(show.id)));

        setMostBingedShows(
          detailedTopRated.map(show => ({
            id: show.id,
            title: show.name,
            seasons: Array.isArray(show.seasons) ? show.seasons.length : 1,
            year: show.first_air_date ? show.first_air_date.split("-")[0] : "N/A",
            status: formatStatus(show.status),
            image: show.poster_path ? `${IMAGE_BASE_URL}${show.poster_path}` : "/images/placeholder.png",
            ...show,
          }))
        );

        // Most added shows (reusing popular shows for demonstration)
        setMostAddedShows(
          detailedShows.map(show => ({
            id: show.id,
            title: show.name,
            seasons: Array.isArray(show.seasons) ? show.seasons.length : 1,
            year: show.first_air_date ? show.first_air_date.split("-")[0] : "N/A",
            status: formatStatus(show.status),
            image: show.poster_path ? `${IMAGE_BASE_URL}${show.poster_path}` : "/images/placeholder.png",
            ...show,
          }))
        );
      } catch (error) {
        console.error("Error fetching TMDb data:", error);
      }
    };

    fetchData();
  }, []);

  const handleNavigate = (path, state) => {
    navigate(path, { state });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={styles.homePage}>
      <Hero />

      <section style={styles.section}>
        <SectionHeader
          title="Trending shows"
          subtitle="Shows with most reactions in the last 3 days"
          onClick={() =>
            handleNavigate("/shows", {
              shows: trendingShows,
              listType: "Trending Shows",
            })
          }
        />
        <ShowList
          shows={trendingShows}
          onCardClick={setSelectedShow}
          style={styles.homeShowList}
          className="home-show-list"
        />
      </section>

      <section style={styles.section}>
        <SectionHeader
          title="Trending movies"
          subtitle="Movies with most reactions in the last 3 days"
          onClick={() =>
            handleNavigate("/movies", {
              movies: trendingMovies,
              listType: "Trending Movies",
            })
          }
        />
        <MovieList
          movies={trendingMovies}
          onCardClick={setSelectedMovie}
          style={styles.homeMovieList}
          className="home-movie-list"
        />
      </section>

      <section style={styles.section}>
        <SectionHeader
          title="Most binged shows"
          subtitle="The most watched shows in the last 24 hours"
          onClick={() =>
            handleNavigate("/shows", {
              shows: mostBingedShows,
              listType: "Most Binged Shows",
            })
          }
        />
        <ShowList
          shows={mostBingedShows}
          onCardClick={setSelectedShow}
          style={styles.homeShowList}
          className="home-show-list"
        />
      </section>

      <section style={styles.section}>
        <SectionHeader
          title="Most added shows"
          subtitle="The most added shows of all time"
          onClick={() =>
            handleNavigate("/shows", {
              shows: mostAddedShows,
              listType: "Most Added Shows",
            })
          }
        />
        <ShowList
          shows={mostAddedShows}
          onCardClick={setSelectedShow}
          style={styles.homeShowList}
          className="home-show-list"
        />
      </section>

      <section id="browse-genres" style={styles.section}>
        <GenreGrid />
      </section>

      {selectedMovie && (
        <MovieDetail movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}

      {selectedShow && (
        <ShowDetail show={selectedShow} onClose={() => setSelectedShow(null)} />
      )}
    </div>
  );
};

export default Home;
