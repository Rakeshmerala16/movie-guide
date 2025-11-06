import React from "react";
import ShowCard from "./ShowCard";

const styles = {
  showsGridSection: {
    padding: "36px 24px 48px 24px", // same as MoviesGrid for consistent padding
    background: "linear-gradient(135deg, #f8fafc 0%, #eef3f8 100%)", // same light background
    borderRadius: "18px",
    boxShadow: "0 8px 28px rgba(80, 100, 120, 0.11)",
    margin: "32px 0",
  },
  sectionHeader: {
    marginBottom: "30px",
    borderLeft: "5px solid #296BCE", // same accent bar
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
  showsGridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", // same minimum width for 4-5 per row
    gap: "16px", // smaller gap for tighter layout
    padding: "10px 0",
  },
};

const ShowsGrid = ({ shows = [], title, subtitle, onCardClick }) => {
  if (!shows.length) {
    return (
      <section style={styles.showsGridSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>{title}</h2>
          {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
        </div>
        <p>No shows available.</p>
      </section>
    );
  }

  return (
    <section style={styles.showsGridSection}>
      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>{title}</h2>
        {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
      </div>

      <div style={styles.showsGridContainer}>
        {shows.map((show, i) => (
          <ShowCard
            key={show.id || show.name || i}
            show={show}
            isGridMode={true}  // grid mode styling for card
            onClick={() => onCardClick && onCardClick(show)}
          />
        ))}
      </div>
    </section>
  );
};

export default ShowsGrid;
