import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import MoviesGrid from "../components/MoviesGrid";
import MovieDetail from "../pages/MovieDetail";  // Adjust import path if needed
import ShowDetail from "../pages/ShowDetail";    // Adjust import path if needed
import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const genreMap = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResults = () => {
  const query = useQuery();
  const searchTerm = query.get("q") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  useEffect(() => {
    if (!searchTerm) return;

    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get("https://api.themoviedb.org/3/search/multi", {
          params: {
            api_key: API_KEY,
            query: searchTerm,
          },
        });

        setResults(
          res.data.results
            .filter(item => (item.media_type === "movie" || item.media_type === "tv"))
            .filter(item => item.poster_path || item.backdrop_path)
            .map(item => {
              const mappedGenres = item.genre_ids
                ? item.genre_ids.map(id => ({ id, name: genreMap[id] || "Unknown" }))
                : [];

              const imageUrl = item.poster_path
                ? IMAGE_BASE + item.poster_path
                : item.backdrop_path
                ? IMAGE_BASE + item.backdrop_path
                : "/images/placeholder.png";

              if (item.media_type === "movie") {
                return {
                  id: item.id,
                  media_type: "movie",
                  title: item.title || "Untitled",
                  release_date: item.release_date || "N/A",
                  poster_path: item.poster_path,
                  backdrop_path: item.backdrop_path,
                  image: imageUrl,
                  overview: item.overview || "No description available.",
                  genres: mappedGenres,
                  vote_average: item.vote_average || "No rating",
                  runtime: item.runtime || null,
                };
              }

              if (item.media_type === "tv") {
                return {
                  id: item.id,
                  media_type: "tv",
                  name: item.name || "Untitled",
                  first_air_date: item.first_air_date || "N/A",
                  poster_path: item.poster_path,
                  backdrop_path: item.backdrop_path,
                  image: imageUrl,
                  overview: item.overview || "No description available.",
                  genres: mappedGenres,
                  status: item.status || "Unknown",
                  number_of_seasons: item.number_of_seasons || null,
                };
              }

              return null; // ignore other types
            })
            .filter(item => item !== null)
        );
      } catch (err) {
        setError("Failed to fetch search results.");
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [searchTerm]);

  if (!searchTerm) {
    return <div>Please enter a search term.</div>;
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>Search results for "{searchTerm}"</h1>
      {results.length > 0 ? (
        <MoviesGrid
          movies={results}
          title={`${results.length} results found`}
          onCardClick={(media) => {
            setSelectedMedia(media);
            setSelectedType(media.media_type);
          }}
        />
      ) : (
        <p>No results found.</p>
      )}

      {selectedMedia && selectedType === "movie" && (
        <MovieDetail movie={selectedMedia} onClose={() => setSelectedMedia(null)} />
      )}

      {selectedMedia && selectedType === "tv" && (
        <ShowDetail show={selectedMedia} onClose={() => setSelectedMedia(null)} />
      )}
    </div>
  );
};

export default SearchResults;
