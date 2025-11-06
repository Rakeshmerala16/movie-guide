import React from "react";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    background: "rgba(12, 14, 24, 0.93)",
    backdropFilter: "blur(12px) brightness(0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflowY: "auto",
    animation: "fadeInScale 0.25s ease",
  },
  overlayBackground: {
    position: "fixed",
    inset: 0,
    cursor: "pointer",
  },
  mediaDetailContainer: {
    position: "relative",
    zIndex: 10000,
    background: "linear-gradient(115deg, #232949 60%, #212324 100%)",
    borderRadius: "18px",
    width: "98vw",
    maxWidth: "820px",
    minWidth: "340px",
    maxHeight: "88vh",
    overflowY: "auto",
    boxShadow: "0 12px 40px 8px rgba(14,16,34,0.28), 0 0 0 3px #348cff44",
    color: "#f8f9fa",
    padding: 0,
    display: "flex",
    flexDirection: "row",
    gap: 0,
  },
  closeBtn: {
    position: "absolute",
    top: "20px",
    right: "30px",
    fontSize: "2.2rem",
    background: "rgba(38, 44, 70, 0.85)",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    borderRadius: "9px",
    padding: "0 10px 2px 10px",
    transition: "background 0.18s",
    zIndex: 10001,
  },
  closeBtnHover: { background: "#465db0" },
  movieDetailBg: {
    flexBasis: "45%",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderTopLeftRadius: "18px",
    borderBottomLeftRadius: "18px",
    minHeight: "400px",
    maxHeight: "600px",
    position: "relative",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    overflow: "hidden",
  },
  mediaPoster: {
    borderRadius: "12px",
    boxShadow: "0 16px 38px 4px #181c35cc",
    maxWidth: "160px",
    maxHeight: "340px",
    margin: "18px 0 30px 0",
    background: "#2a304a",
    border: "2px solid #348cff33",
    objectFit: "cover",
  },
  movieDetailContent: {
    flex: "1 1 0px",
    padding: "44px 16px 30px 28px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    minWidth: "250px",
  },
  movieDetailTitle: {
    fontSize: "2.3rem",
    fontWeight: "600",
    marginBottom: "0.45em",
    letterSpacing: "1px",
    color: "#e5eaff",
    textShadow: "0 2px 8px #191c2880",
  },
  movieDetailMeta: {
    fontSize: "1.08rem",
    fontWeight: "400",
    color: "#c3d2f7",
    marginBottom: "0.8em",
    paddingBottom: "4px",
    borderBottom: "1px solid #34407A",
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  movieDetailGenres: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "18px",
  },
  movieDetailTag: {
    backgroundColor: "#3b446f",
    borderRadius: "12px",
    fontWeight: "500",
    padding: "6px 14px 5px 14px",
    fontSize: "1rem",
    color: "#fff",
    letterSpacing: "0.5px",
    boxShadow: "0 1px 4px #272a45af",
  },
  movieDetailDescription: {
    marginBottom: "20px",
    marginTop: "10px",
    fontSize: "1.11rem",
    lineHeight: "1.6",
    color: "#c7d2e9",
    fontWeight: "400",
    maxHeight: "14em",
    overflowY: "auto",
  },
  movieDetailButtons: { marginTop: "6px", display: "flex", gap: "15px" },
  movieDetailBtn: {
    backgroundColor: "#478ef8",
    color: "white",
    border: "none",
    borderRadius: "9px",
    fontWeight: "600",
    padding: "10px 28px",
    fontSize: "1.06rem",
    boxShadow: "0 2px 12px #1436984f",
    marginBottom: "4px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  movieDetailBtnHover: { backgroundColor: "#3460b9" },
};

const formatStatus = (status) => {
  if (!status) return "Unknown";
  if (status.toLowerCase() === "returning series") return "Continuing";
  return status;
};

const ShowDetail = ({ show, onClose }) => {
  if (!show) return null;
  const { name, first_air_date, number_of_seasons, status, overview, poster_path, genres = [] } = show;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="show-detail-title" style={styles.overlay}>
      <div style={styles.overlayBackground} onClick={onClose} />

      {/* Mobile-specific style */}
   <style>
  {`
    @media (max-width: 768px) {
      .show-detail-container {
        flex-direction: column !important;
        max-height: 82vh !important;
        width: 88vw !important;
      }
      .show-detail-bg {
        flex-basis: 100% !important;
        border-radius: 14px 14px 0 0 !important;
        min-height: 150px !important;
        max-height: 220px !important;
      }
      .show-poster {
        max-width: 90px !important;
        max-height: 160px !important;
        margin: 8px 0 10px 0 !important;
      }
      .show-detail-content {
        padding: 14px 12px 14px 12px !important;
      }

      /* 🎬 Centered Title */
      .movie-detail-title {
        font-size: 1.25rem !important;
        margin-bottom: 0.25em !important;
        text-align: center !important;
        width: 100%;
      }

      /* 🎯 Meta Info: Season · Year · Status */
      .movie-detail-meta {
        display: flex !important;
        flex-direction: row !important;
        justify-content: center !important;
        align-items: center !important;
        gap: 6px !important;
        font-size: 0.88rem !important;
        margin-bottom: 0.6em !important;
        color: #cfd8f6 !important;
        text-align: center !important;
      }

      .movie-detail-meta span::after {
        content: " •";
        margin-left: 4px;
      }

      .movie-detail-meta span:last-child::after {
        content: "";
      }

      /* 🎞 Genres Centered */
      .movie-detail-genres {
        justify-content: center !important;
        text-align: center !important;
        margin-bottom: 14px !important;
      }

      .movie-detail-description {
        font-size: 0.9rem !important;
        line-height: 1.35 !important;
        margin-top: 6px !important;
        margin-bottom: 12px !important;
      }

      .movie-detail-buttons {
        flex-direction: column !important;
        gap: 8px !important;
        align-items: center !important;
      }

      .movie-detail-buttons button {
        padding: 7px 18px !important;
        font-size: 0.9rem !important;
      }
    }
  `}
</style>

      <section className="show-detail-container" style={styles.mediaDetailContainer}>
        <button
          aria-label="Close"
          onClick={onClose}
          style={styles.closeBtn}
          onMouseEnter={(e) => (e.currentTarget.style.background = styles.closeBtnHover.background)}
          onMouseLeave={(e) => (e.currentTarget.style.background = styles.closeBtn.background)}
        >
          ✕
        </button>
        <div
          className="show-detail-bg"
          style={{
            ...styles.movieDetailBg,
            backgroundImage: `url(${poster_path ? IMAGE_BASE + poster_path : "/images/placeholder.png"})`,
          }}
        >
          <img
            className="show-poster"
            src={poster_path ? IMAGE_BASE + poster_path : "/images/placeholder.png"}
            alt={name}
            style={styles.mediaPoster}
          />
        </div>
        <div className="show-detail-content" style={styles.movieDetailContent}>
          <h1 id="show-detail-title" style={styles.movieDetailTitle}>
            {name}
          </h1>
          <div className="movie-detail-meta" style={styles.movieDetailMeta}>
            <span>
              {number_of_seasons} season{number_of_seasons > 1 ? "s" : ""}
            </span>
            <span>{first_air_date ? first_air_date.split("-")[0] : "N/A"}</span>
            <span>{formatStatus(status)}</span>
          </div>
          <div style={styles.movieDetailGenres}>
            {genres.map((genre) => (
              <span key={genre.id} style={styles.movieDetailTag}>
                {genre.name}
              </span>
            ))}
          </div>
          <div style={styles.movieDetailDescription}>{overview || "No description available."}</div>
          <div className="movie-detail-buttons" style={styles.movieDetailButtons}>
            <button
              style={styles.movieDetailBtn}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = styles.movieDetailBtnHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = styles.movieDetailBtn.backgroundColor)}
            >
              + Add to Watchlist
            </button>
            <button
              style={styles.movieDetailBtn}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = styles.movieDetailBtnHover.backgroundColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = styles.movieDetailBtn.backgroundColor)}
            >
              ▶ Watch Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShowDetail;
