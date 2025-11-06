import React from "react";

const styles = {
  aboutPageSection: {
    minHeight: "80vh",
    background: "linear-gradient(120deg,#f8fafc 60%,#e3e3ee 100%)",
    padding: "40px 0",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  aboutContainer: {
    backgroundImage: `url(${import.meta.env.BASE_URL}images/hero1.jpeg)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderRadius: "14px",
    boxShadow: "0 4px 22px rgba(0,0,0,0.08)",
    maxWidth: "750px",
    width: "90%",
    padding: "32px 28px 28px 28px",
  },
  aboutLogoRow: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    marginBottom: "24px",
  },
  aboutLogo: {
    height: "60px",
    width: "60px",
    objectFit: "contain",
    borderRadius: "6px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.09)",
    background: "#f3f3f8",
  },
  aboutTitle: {
    fontSize: "2.25rem",
    fontWeight: "700",
    color: "#ffffff",
    margin: 0,
  },
  aboutContent: {
    color: "#f0f4f8",
  },
  aboutLead: {
    fontSize: "1.2rem",
    fontWeight: "500",
    marginBottom: "28px",
  },
  aboutFeatures: {
    marginBottom: "20px",
  },
  aboutSubtitle: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: "8px",
    marginTop: "18px",
    letterSpacing: "0.02em",
  },
  aboutFeaturesList: {
    paddingLeft: "24px",
  },
  aboutFeaturesListItem: {
    marginBottom: "6px",
    fontSize: "1rem",
    lineHeight: 1.6,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  aboutMission: {
    marginBottom: "16px",
  },
  aboutCredits: {
    fontSize: "0.98rem",
    color: "#e5e7eb",
    marginTop: "22px",
    borderTop: "1px solid #ececf4",
    paddingTop: "16px",
  },
  aboutCreditsLink: {
    color: "#ffffff",
    textDecoration: "underline",
    fontWeight: "600",
  },
};

const About = () => (
  <section style={styles.aboutPageSection}>
    <div style={styles.aboutContainer}>
      <div style={styles.aboutLogoRow}>
        <h1 style={styles.aboutTitle}>About Movie Guide</h1>
      </div>
      <div style={styles.aboutContent}>
        <p style={styles.aboutLead}>
          Movie GUide is your ultimate platform to track, discover, and share your love for movies and TV shows. Whether you're a casual watcher or a passionate cinephile, we make it easy to stay organized and inspired in your viewing journey.
        </p>
        <div style={styles.aboutFeatures}>
          <h2 style={styles.aboutSubtitle}>Why Choose Us?</h2>
          <ul style={styles.aboutFeaturesList}>
            <li style={styles.aboutFeaturesListItem}>
              <span role="img" aria-label="Track">🎬</span>
              Effortless tracking for both movies and TV shows.
            </li>
            <li style={styles.aboutFeaturesListItem}>
              <span role="img" aria-label="Discover">🔎</span>
              Smart recommendations based on your viewing habits.
            </li>
            <li style={styles.aboutFeaturesListItem}>
              <span role="img" aria-label="Community">💬</span>
              Join a growing community of reviewers and critics.
            </li>
            <li style={styles.aboutFeaturesListItem}>
              <span role="img" aria-label="Library">📚</span>
              Personalized library to revisit your favorites any time.
            </li>
          </ul>
        </div>
        <div style={styles.aboutMission}>
          <h2 style={styles.aboutSubtitle}>Our Mission</h2>
          <p>
            At Movie Guide, we believe in making quality entertainment more accessible and enjoyable for all. Our sleek platform is designed for movie fans, by movie fans—constantly evolving to bring you the best tools for managing your watchlist and discovering new content.
          </p>
        </div>
        <div style={styles.aboutCredits}>
        </div>
      </div>
    </div>
  </section>
);

export default About;
