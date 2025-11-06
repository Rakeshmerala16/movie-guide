import React, { useRef, useState, useEffect } from "react";
import MovieCard from "./MovieCard";

const styles = {
  movieListSection: { padding: "20px" },
  sectionHeader: { marginBottom: "28px" },
  sectionTitle: { fontSize: "2.05rem", fontWeight: 700, color: "#121212", margin: "36px 0 6px 0", lineHeight: 1.1, letterSpacing: "-0.5px" },
  sectionSubtitle: { fontSize: "1.06rem", fontWeight: 400, color: "#666666", marginBottom: 0, lineHeight: 1.4, maxWidth: "540px" },
  listSliderContainer: { position: "relative", width: "100vw", left: "50%", transform: "translateX(-50%)", overflowX: "hidden" },
  movieList: { display: "flex", gap: "22px", overflowX: "auto", scrollBehavior: "smooth", padding: "0 48px", width: "100%", minHeight: "240px" },
  arrowButton: { position: "absolute", top: "50%", transform: "translateY(-50%)", background: "rgba(32,32,32,0.8)", border: "none", color: "#fff", fontSize: "36px", width: "54px", height: "54px", borderRadius: "50%", cursor: "pointer", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 18px rgba(0,0,0,0.23)" },
  leftArrow: { left: "10px" },
  rightArrow: { right: "10px" },
  arrowDisabled: { opacity: 0.3, cursor: "default", filter: "grayscale(70%)" },
};

const MovieList = ({ movies = [], title, subtitle, onCardClick, className = "" }) => {
  const listRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    if (!listRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = listRef.current;
    const tolerance = 5;
    setCanScrollLeft(scrollLeft > tolerance);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - tolerance);
  };

  useEffect(() => {
    setTimeout(checkScroll, 100);
    const current = listRef.current;
    if (!current) return;
    current.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      current.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (direction) => {
    if (!listRef.current || !listRef.current.firstChild) return;
    const cardWidth = listRef.current.firstChild.offsetWidth;
    const gap = 22;
    const scrollAmount = cardWidth + gap;
    listRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
    setTimeout(checkScroll, 150);
  };

  const getArrowStyle = (enabled, sideStyle) => ({
    ...styles.arrowButton,
    ...sideStyle,
    ...(enabled ? {} : styles.arrowDisabled),
  });

  if (!movies.length) {
    return (
      <section style={styles.movieListSection} className={className}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>{title}</h2>
          {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
        </div>
        <p>No movies available.</p>
      </section>
    );
  }

  return (
    <section style={styles.movieListSection} className={className}>
      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>{title}</h2>
        {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
      </div>
      <div style={styles.listSliderContainer}>
        <button
          style={getArrowStyle(canScrollLeft, styles.leftArrow)}
          onClick={() => scroll("left")}
          aria-label="Scroll left"
        >
          {"<"}
        </button>
        <div style={styles.movieList} ref={listRef}>
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={() => onCardClick && onCardClick(movie)}
            />
          ))}
        </div>
        <button
          style={getArrowStyle(canScrollRight, styles.rightArrow)}
          onClick={() => scroll("right")}
          aria-label="Scroll right"
        >
          {">"}
        </button>
      </div>
    </section>
  );
};

export default MovieList;
