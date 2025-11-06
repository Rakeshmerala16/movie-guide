import React from "react";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const MovieDetail = ({ movie, onClose }) => {
  if (!movie) return null;

  const {
    title,
    release_date,
    runtime,
    overview,
    poster_path,
    backdrop_path,
    genres = [],
    vote_average,
  } = movie;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(12, 14, 24, 0.93)",
        backdropFilter: "blur(12px) brightness(0.9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflowY: "auto",
      }}
    >
      {/* Click outside to close */}
      <div
        style={{ position: "fixed", inset: 0, cursor: "pointer" }}
        onClick={onClose}
      />

      {/* Modal Content */}
      <section
        style={{
          position: "relative",
          zIndex: 10000,
          background: "linear-gradient(115deg, #232949 60%, #212324 100%)",
          borderRadius: "18px",
          width: "98vw",
          maxWidth: "820px",
          minWidth: "340px",
          maxHeight: "88vh",
          display: "flex",
          flexDirection: "row",
            overflowY: "auto", // ✅ Added this line
    overflowX: "hidden", 
          boxShadow:
            "0 12px 40px 8px rgba(14,16,34,0.28), 0 0 0 3px #348cff44",
          color: "#f8f9fa",
        }}
        className="movie-detail-container"
      >
        {/* Close Button */}
        <button
          aria-label="Close"
          onClick={onClose}
          style={{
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
            zIndex: 10001,
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "#465db0")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(38, 44, 70, 0.85)")
          }
        >
          ✕
        </button>

        {/* Poster */}
        <div
          style={{
            flexBasis: "45%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderTopLeftRadius: "18px",
            borderBottomLeftRadius: "18px",
            minHeight: "400px",
            maxHeight: "600px",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "hidden",
            backgroundImage: `url(${
              backdrop_path
                ? IMAGE_BASE + backdrop_path
                : poster_path
                ? IMAGE_BASE + poster_path
                : "/images/placeholder.png"
            })`,
          }}
          className="movie-detail-poster"
        >
          <img
            src={
              poster_path ? IMAGE_BASE + poster_path : "/images/placeholder.png"
            }
            alt={title}
            style={{
              borderRadius: "12px",
              boxShadow: "0 16px 38px 4px #181c35cc",
              maxWidth: "160px",
              maxHeight: "340px",
              margin: "18px 0 30px 0",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            flex: "1 1 0px",
            padding: "44px 16px 30px 28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            minWidth: "250px",
          }}
          className="movie-detail-content"
        >
          <h1
            style={{
              fontSize: "2.3rem",
              fontWeight: "600",
              marginBottom: "0.45em",
              letterSpacing: "1px",
              color: "#e5eaff",
              textShadow: "0 2px 8px #191c2880",
            }}
          >
            {title}
          </h1>

          {/* Meta */}
          <div
            style={{
              fontSize: "1.08rem",
              fontWeight: "400",
              color: "#c3d2f7",
              marginBottom: "0.8em",
              paddingBottom: "4px",
              borderBottom: "1px solid #34407A",
              display: "flex",
              gap: "15px",
              alignItems: "center",
            }}
            className="movie-detail-meta"
          >
            <span>{release_date ? release_date.split("-")[0] : "N/A"}</span>
            <span>{runtime ? `${runtime} min` : "—"}</span>
            <span>
              {vote_average !== undefined
                ? `★ ${vote_average.toFixed(1)}`
                : "Unrated"}
            </span>
          </div>

          {/* Genres */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "18px",
            }}
            className="movie-detail-genres"
          >
            {genres.map((genre) => (
              <span
                key={genre.id}
                style={{
                  backgroundColor: "#3b446f",
                  borderRadius: "12px",
                  fontWeight: "500",
                  padding: "6px 14px",
                  fontSize: "1rem",
                  color: "#fff",
                  letterSpacing: "0.5px",
                  boxShadow: "0 1px 4px #272a45af",
                }}
              >
                {genre.name}
              </span>
            ))}
          </div>

          {/* Description */}
          <div
            style={{
              marginBottom: "20px",
              marginTop: "10px",
              fontSize: "1.11rem",
              lineHeight: "1.6",
              color: "#c7d2e9",
              fontWeight: "400",
              overflowY: "auto",
              maxHeight: "14em",
            }}
            className="movie-detail-description"
          >
            {overview || "No description available."}
          </div>

          {/* Buttons */}
          <div
            style={{
              marginTop: "6px",
              display: "flex",
              gap: "15px",
              flexDirection: "row",
              flexWrap: "wrap",
            }}
            className="movie-detail-buttons"
          >
            <button
              style={{
                backgroundColor: "#478ef8",
                color: "white",
                border: "none",
                borderRadius: "9px",
                fontWeight: "600",
                padding: "10px 28px",
                fontSize: "1.06rem",
                boxShadow: "0 2px 12px #1436984f",
                cursor: "pointer",
                flex: "1 1 45%",
              }}
            >
              + Add to Watchlist
            </button>
            <button
              style={{
                backgroundColor: "#34a0ff",
                color: "white",
                border: "none",
                borderRadius: "9px",
                fontWeight: "600",
                padding: "10px 28px",
                fontSize: "1.06rem",
                boxShadow: "0 2px 12px #1436984f",
                cursor: "pointer",
                flex: "1 1 45%",
              }}
            >
              ▶ Watch Now
            </button>
          </div>
        </div>
      </section>

      {/* ✅ Responsive Mobile Styling */}
      <style>{`
        @media (max-width: 768px) {
          .movie-detail-container {
            flex-direction: column !important;
            max-width: 95vw;
            min-width: auto;
            border-radius: 12px;
          }
          .movie-detail-poster {
            flex-basis: auto !important;
            min-height: 250px !important;
            max-height: none !important;
            border-radius: 0;
          }
          .movie-detail-content {
            padding: 18px 16px !important;
            text-align: center !important;
          }

          .movie-detail-content h1 {
            font-size: 1.3rem !important;
            margin-bottom: 0.3em !important;
          }

          .movie-detail-meta {
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            gap: 6px !important;
            font-size: 0.9rem !important;
            margin-bottom: 0.6em !important;
          }

          .movie-detail-meta span::after {
            content: " •";
            margin-left: 3px;
          }

          .movie-detail-meta span:last-child::after {
            content: "";
          }

          .movie-detail-genres {
            justify-content: center !important;
            margin-bottom: 12px !important;
          }

          .movie-detail-description {
            font-size: 0.9rem !important;
            line-height: 1.4 !important;
            margin-top: 4px !important;
            margin-bottom: 10px !important;
          }

          .movie-detail-buttons {
            flex-direction: column !important;
            gap: 8px !important;
            align-items: center !important;
          }

          .movie-detail-buttons button {
            flex: 1 1 100% !important;
            font-size: 0.9rem !important;
            padding: 8px 20px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default MovieDetail;
