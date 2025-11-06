import React from "react";

const styles = {
  tvtimeHero: {
    width: "100vw",
    marginLeft: "calc(50% - 50vw)",
    background: "url('/images/hero2.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "#fff",
    minHeight: "90vh",
    padding: "6rem 0 4rem 0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    textAlign: "center",
  },
  heroFlex: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "2rem",
  },
  heroCard: {
    background: "rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(15px)",
    borderRadius: "24px",
    padding: "2.5rem 1.5rem",
    maxWidth: "450px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  heroLeft: {
    maxWidth: "700px",
  },
  heroTitle: {
    fontSize: "2.5rem",
    fontWeight: "800",
    marginBottom: "1.5rem",
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    textTransform: "capitalize",
    background: "linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  heroFeatures: {
    listStyle: "none",
    marginBottom: "0",
    padding: 0,
    display: "inline-block",
    textAlign: "left",
  },
  heroFeature: {
    display: "flex",
    alignItems: "center",
    fontSize: "0.95rem",
    marginBottom: "0.8rem",
    fontWeight: "400",
    letterSpacing: "0.01em",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  featureIcon: {
    fontSize: "1.2em",
    marginRight: "0.7em",
  },
  heroRight: {
    minWidth: "320px",
    textAlign: "center",
  },
  heroImage: {
    width: "92%",
    maxWidth: "300px",
    borderRadius: "30px",
    boxShadow: "0 12px 32px -10px #21212150",
  },
};

const features = [
  { icon: "✓", text: "Keep track of everything you are watching" },
  { icon: "👁️", text: "Find out where you can watch it" },
  { icon: "🔔", text: "Get notifications when it's available" },
  { icon: "🔎", text: "Discover what to watch next!" },
];

// Updated feature texts and icons - SHORT 3 LINES
const cleanFeatures = [
  { icon: "🎬", text: "Track & discover movies" },
  { icon: "📺", text: "Find streaming options" },
  { icon: "🔔", text: "Get release alerts" },
];

const Hero = () => (
  <>
    {/* Responsive CSS */}
    <style>
      {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        @media (max-width: 1024px) {
          .hero-title {
            font-size: 2.2rem !important;
          }
          .hero-card {
            padding: 2.2rem 1.4rem !important;
            max-width: 400px !important;
          }
          .hero-left {
            max-width: 600px !important;
          }
          .hero-flex {
            flex-direction: column !important;
            text-align: center !important;
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem !important;
          }
          .hero-card {
            padding: 2rem 1.2rem !important;
            max-width: 360px !important;
          }
          .hero-feature {
            font-size: 0.9rem !important;
          }
          .hero-right img {
            max-width: 240px !important;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 1.8rem !important;
          }
          .hero-card {
            padding: 1.8rem 1rem !important;
            max-width: 320px !important;
          }
          .hero-feature {
            font-size: 0.88rem !important;
          }
          .hero-left {
            padding: 0 10px !important;
          }
          .hero-right img {
            max-width: 200px !important;
          }
        }

        @media (max-width: 360px) {
          .hero-title {
            font-size: 1.6rem !important;
          }
          .hero-card {
            padding: 1.5rem 0.8rem !important;
            max-width: 280px !important;
          }
          .hero-feature {
            font-size: 0.85rem !important;
          }
          .hero-right img {
            max-width: 180px !important;
          }
        }
      `}
    </style>

    <section style={styles.tvtimeHero}>
      <div style={styles.container}>
        <div className="hero-flex" style={styles.heroFlex}>
          <div className="hero-card" style={styles.heroCard}>
            <div className="hero-left" style={styles.heroLeft}>
              <h1 className="hero-title" style={styles.heroTitle}>
                Explore Cinema Worldwide
              </h1>
              <ul style={styles.heroFeatures}>
                {cleanFeatures.map((f, i) => (
                  <li key={i} className="hero-feature" style={styles.heroFeature}>
                    <span style={styles.featureIcon}>{f.icon}</span>
                    {f.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right-side logo removed */}
        </div>
      </div>
    </section>
  </>
);

export default Hero;
