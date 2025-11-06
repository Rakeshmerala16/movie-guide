import React from "react";

const styles = {
  movieCard: {
    position: "relative",
    borderRadius: "16px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 6px 40px rgba(0, 0, 0, 0.25)",
    transition: "transform 0.3s ease, boxShadow 0.3s ease",
    minWidth: "320px",
    maxWidth: "380px",
    height: "200px",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#141414",
    color: "#fff",
  },
  movieCardHovered: {
    transform: "scale(1.06)",
    boxShadow: "0 10px 50px rgba(0,0,0,0.4)",
  },
  cardImg: {
    position: "relative",
    flexGrow: 1,
    overflow: "hidden",
    borderRadius: "16px",
  },
  moviePosterImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    borderRadius: "16px",
  },
  overlayInfo: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    padding: "12px 16px",
    background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent 60%)",
    color: "#fff",
    boxSizing: "border-box",
  },
  cardTitle: {
    margin: 0,
    fontSize: "1.3rem",
    fontWeight: "700",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    textShadow: "0 1px 3px rgba(0,0,0,0.8)",
  },
  movieDetails: {
    marginTop: "4px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#ccc",
    textShadow: "0 1px 2px rgba(0,0,0,0.7)",
  },
  movieDuration: {
    color: "#aaa",
  },
  movieYear: {
    color: "#aaa",
  },
  movieRating: {
    marginTop: "6px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontWeight: "700",
    color: "#ffc107",
    textShadow: "0 1px 2px rgba(0,0,0,0.85)",
  },
  ratingStar: {
    fontSize: "1.15rem",
  },
  ratingValue: {
    fontSize: "1rem",
    color: "#fff",
  },
  // New styles for grid mode
  gridCard: {
    backgroundColor: "#fff",
    color: "#121212",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    minWidth: "180px",
    maxWidth: "220px",
    height: "auto",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.2s ease",
  },
  gridCardHovered: {
    transform: "scale(1.03)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
  },
  gridImage: {
    width: "100%",
    aspectRatio: "2/3",
    objectFit: "cover",
    borderTopLeftRadius: "8px",
    borderTopRightRadius: "8px",
  },
  gridContent: {
    padding: "10px 12px",
  },
  gridTitle: {
    fontSize: "1rem",
    fontWeight: "700",
    marginBottom: "6px",
    whiteSpace: "normal",
    overflow: "visible",
    textOverflow: "unset",
    color: "#121212",
  },
  gridMeta: {
    fontSize: "0.9rem",
    color: "#444",
  },
};

const MovieCard = ({ movie, onClick, isGridMode = false }) => {
  if (!movie) return null;

  const title = movie.title || movie.name || "Untitled";
  const image =
    typeof movie.image === "string"
      ? movie.image
      : movie.image?.medium || movie.image?.original || "/images/placeholder.png";

  const year = movie.year || (movie.premiered ? movie.premiered.split("-")[0] : "N/A");

  let duration = movie.duration || movie.runtime || "—";
  if (typeof duration === "number") duration = `${duration} min`;

  const rating =
    movie.rating?.average !== undefined ? movie.rating.average : movie.rating;

  const handleKeyDown = (e) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  const [hovered, setHovered] = React.useState(false);

  if (isGridMode) {
    return (
      <div
        style={{ ...styles.gridCard, ...(hovered ? styles.gridCardHovered : {}) }}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`View details for ${title}`}
      >
        <img src={image} alt={title} loading="lazy" style={styles.gridImage} />
        <div style={styles.gridContent}>
          <h3 style={styles.gridTitle}>{title}</h3>
          <div style={styles.gridMeta}>
            {year} &bull; {duration} &bull; {rating ? `${rating} ★` : "No rating"}
          </div>
        </div>
      </div>
    );
  }

  // Default (non-grid) layout
  return (
    <div
      style={{ ...styles.movieCard, ...(hovered ? styles.movieCardHovered : {}) }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View details for ${title}`}
    >
      <div style={styles.cardImg}>
        <img src={image} alt={title || "Movie poster"} loading="lazy" style={styles.moviePosterImg} />
        <div style={styles.overlayInfo}>
          <h3 style={styles.cardTitle}>{title}</h3>
          <div style={styles.movieDetails}>
            <span style={styles.movieDuration}>{duration}</span>
            <span style={styles.movieYear}>{year}</span>
          </div>
          {rating !== undefined && rating !== null && (
            <div style={styles.movieRating} aria-label={`Rating: ${rating} out of 10`}>
              <span style={styles.ratingStar} aria-hidden="true">★</span>
              <span style={styles.ratingValue}>{rating}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
