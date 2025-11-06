import React from "react";

const styles = {
  showCard: {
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
  showCardHovered: {
    transform: "scale(1.06)",
    boxShadow: "0 10px 50px rgba(0,0,0,0.4)",
  },
  cardImg: {
    position: "relative",
    flexGrow: 1,
    overflow: "hidden",
    borderRadius: "16px",
  },
  showPosterImg: {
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
  showDetails: {
    marginTop: "4px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#ccc",
    textShadow: "0 1px 2px rgba(0,0,0,0.7)",
  },
  showSeasons: {
    color: "#aaa",
  },
  showYear: {
    color: "#aaa",
  },
  showStatus: {
    fontWeight: "600",
    color: "#4ade80",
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

const ShowCard = ({ show, onClick, isGridMode = false }) => {
  if (!show) return null;

  const title = show.title || show.name || "Untitled";
  const image =
    typeof show.image === "string"
      ? show.image
      : show.image?.medium || show.image?.original || "/images/placeholder.png";

  const seasons = Array.isArray(show.seasons) ? show.seasons.length : show.number_of_seasons || "—";


  const year = show.year || (show.first_air_date ? show.first_air_date.split("-")[0] : "N/A");
 const formatStatus = (status) => {
  if (!status) return "Unknown";
  if (status.toLowerCase() === "returning series") return "Continuing";
  return status;
};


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
            {seasons} season{seasons > 1 ? "s" : ""} &bull; {year} &bull; {formatStatus(show.status)}
          </div>
        </div>
      </div>
    );
  }

  // Default carousel/home card style
  return (
    <div
      style={{ ...styles.showCard, ...(hovered ? styles.showCardHovered : {}) }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View details for ${title}`}
    >
      <div style={styles.cardImg}>
        <img src={image} alt={title} loading="lazy" style={styles.showPosterImg} />
        <div style={styles.overlayInfo}>
          <h3 style={styles.cardTitle}>{title}</h3>
          <div style={styles.showDetails}>
           <span style={styles.showSeasons}>
  {seasons} season{seasons > 1 ? "s" : ""}
</span>

            <span style={styles.showYear}>{year}</span>
            <span style={styles.showStatus}>{formatStatus(show.status)}</span>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowCard;


