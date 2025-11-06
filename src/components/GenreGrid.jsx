import React from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  genreGridSection: {
    padding: "40px 20px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  sectionHeader: {
    marginBottom: "24px",
  },
  sectionTitle: {
    fontSize: "2.05rem",
    fontWeight: "700",
    color: "#111",
  },
  genresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "16px",
  },
  genreCard: {
    position: "relative",
    height: "120px",
    borderRadius: "8px",
    overflow: "hidden",
    backgroundSize: "cover",
    backgroundPosition: "center",
    cursor: "pointer",
    transition: "transform 0.3s ease, boxShadow 0.3s ease",
  },
  genreCardHover: {
    transform: "scale(1.05)",
    boxShadow: "0px 6px 16px rgba(0, 0, 0, 0.3)",
  },
  genreName: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    fontSize: "16px",
    color: "white",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    textAlign: "center",
    padding: "4px",
  },
};

const fallbackImages = {
  Action: "/images/genres/action.jpg",
  Adventure: "/images/genres/adventure.jpg",
  Animation: "/images/genres/animation.jpg",
  Anime: "/images/genres/anime.jpg",
  Comedy: "/images/genres/comedy.jpg",
  Crime: "/images/genres/crime.jpg",
  Documentary: "/images/genres/documentary.png",
  Drama: "/images/genres/drama.jpg",
  Family: "/images/genres/family.jpg",
  Fantasy: "/images/genres/fantasy.jpg",
  Food: "/images/genres/food.jpg",
  "Game show": "/images/genres/gameshow.jpg",
  History: "/images/genres/history.jpg",
  "Home and garden": "/images/genres/home_garden.png",
  Horror: "/images/genres/horror.jpg",
  Indie: "/images/genres/indie.jpg",
  "Martial arts": "/images/genres/martial_arts.jpg",
  Musical: "/images/genres/musical.jpg",
  Mystery: "/images/genres/mystery.jpg",
  News: "/images/genres/news.jpg",
  Reality: "/images/genres/reality.jpg",
  Romance: "/images/genres/romance.png",
  "Science fiction": "/images/genres/science_fiction.jpeg",
  Soap: "/images/genres/soap.jpg",
  Sport: "/images/genres/sport.jpeg",
  Suspense: "/images/genres/suspense.jpg",
  "Talk show": "/images/genres/talk_show.jpeg",
  Thriller: "/images/genres/thriller.jpeg",
  Travel: "/images/genres/travel.jpg",
  War: "/images/genres/war.jpg",
  Western: "/images/genres/western.jpg",
};

// Mapping genre names to TMDB numeric genre IDs
const genreNameToIdMap = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Anime: 16, // TMDB may not have explicit Anime, treated as Animation
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  Food: null, // No TMDB ID, handle as fallback or exclude
  "Game show": null,
  History: 36,
  "Home and garden": null,
  Horror: 27,
  Indie: null,
  "Martial arts": null,
  Musical: 10402,
  Mystery: 9648,
  News: null,
  Reality: null,
  Romance: 10749,
  "Science fiction": 878,
  Soap: null,
  Sport: 10770,
  Suspense: null,
  "Talk show": null,
  Thriller: 53,
  Travel: null,
  War: 10752,
  Western: 37,
};

const GenreGrid = ({ tmdbGenres = [], title = "Browse by genre", onGenreClick }) => {
  const navigate = useNavigate();

  // Merge TMDB genres with fallback images
  const mergedGenres = tmdbGenres.length
    ? tmdbGenres.map((genre) => ({
        id: genre.id,
        name: genre.name,
        image: genre.image || fallbackImages[genre.name] || "/images/placeholder.png",
      }))
    : Object.entries(fallbackImages).map(([name, image]) => ({
        id: genreNameToIdMap[name] || null,
        name,
        image,
      }));

  const handleGenreClick = (genre) => {
    // Only navigate if numeric genre ID is valid
    const numericGenreId = typeof genre.id === "number" ? genre.id : genreNameToIdMap[genre.name];
    if (!numericGenreId) {
      console.error("Invalid or missing genre ID for genre:", genre);
      return;
    }
    if (onGenreClick) {
      onGenreClick(genre);
    } else {
      navigate(`/movies?genre=${numericGenreId}`, { state: { listType: genre.name } });
    }
  };

  // Manage hover state for cards using React state to add inline styles
  const [hoveredId, setHoveredId] = React.useState(null);

  return (
    <section style={styles.genreGridSection}>
      <div style={styles.container}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>{title}</h2>
        </div>

        <div style={styles.genresGrid}>
          {mergedGenres.map((genre) => (
            <div
              key={genre.id || genre.name} // fallback to name if id is null
              role="button"
              tabIndex={0}
              aria-label={`View movies in ${genre.name}`}
              onClick={() => handleGenreClick(genre)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleGenreClick(genre);
                }
              }}
              onMouseEnter={() => setHoveredId(genre.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                ...styles.genreCard,
                backgroundImage: `url(${genre.image})`,
                ...(hoveredId === genre.id ? styles.genreCardHover : {}),
              }}
            >
              <span style={styles.genreName}>{genre.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GenreGrid;
