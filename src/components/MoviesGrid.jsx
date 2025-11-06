import React from "react";
import MovieCard from "./MovieCard";

const styles = {
  moviesGridSection: {
    padding: "36px 24px 48px 24px",
    background: "linear-gradient(135deg, #f8fafc 0%, #eef3f8 100%)",
    borderRadius: "18px",
    boxShadow: "0 8px 28px rgba(80, 100, 120, 0.11)",
    margin: "32px 0",
  },
  sectionHeader: {
    marginBottom: "30px",
    borderLeft: "5px solid #296BCE",
    paddingLeft: "14px",
  },
  sectionTitle: {
    fontSize: "2.05rem",
    fontWeight: "700",
    color: "#296BCE",
    margin: "24px 0 4px 0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  sectionSubtitle: {
    fontSize: "1.06rem",
    fontWeight: "400",
    color: "#4070a0",
    marginBottom: 0,
    lineHeight: 1.4,
    maxWidth: "540px",
  },
  moviesGridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    padding: "10px 0",
  },
};

const MoviesGrid = ({ movies = [], title, subtitle, onCardClick }) => {
  if (!movies.length) {
    return (
      <section style={styles.moviesGridSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>{title}</h2>
          {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
        </div>
        <p>No movies available.</p>
      </section>
    );
  }


  return (
    <section style={styles.moviesGridSection}>
      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>{title}</h2>
        {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
      </div>


      <div style={styles.moviesGridContainer}>
        {movies.map((movie, i) => (
          <MovieCard
            key={movie.id || movie.title || i}
            movie={movie}
            isGridMode={true}  // Pass this prop to switch to grid card style
            onClick={() => onCardClick && onCardClick(movie)}
          />
        ))}
      </div>
    </section>
  );
};


export default MoviesGrid;
