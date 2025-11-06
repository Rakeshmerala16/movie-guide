import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const styles = {
  tvtimeHeader: {
    backgroundColor: "#f2ec38ff",
    color: "#212121",
    padding: "0.6rem 0",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  tvtimeHeaderInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 16px",
    flexWrap: "wrap", // ✅ allows wrapping on small screens
    gap: "10px",
  },
  tvtimeLogo: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "#212121",
    gap: "8px",
  },
  logoImg: {
    width: "80px",
    height: "auto",
  },
  logoText: {
    userSelect: "none",
    whiteSpace: "nowrap",
  },
  tvtimeNav: {
    display: "flex",
    gap: "1.5rem",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#212121",
    alignItems: "center",
    transition: "all 0.3s ease",
  },
  navItem: {
    cursor: "pointer",
    userSelect: "none",
  },
  tvtimeSearchAuth: {
    display: "flex",
    alignItems: "center",
    gap: "0.8em",
    fontWeight: "500",
  },
  tvtimeSearchInput: {
    padding: "6px 12px",
    borderRadius: "20px",
    border: "none",
    background: "#fff",
    fontSize: "1em",
    minWidth: "150px",
  },
};

const Header = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleShowsClick = () => navigate("/shows");
  const handleMoviesClick = () => navigate("/movies");
  const handleGenresClick = () => {
    if (window.location.pathname === "/") {
      const el = document.getElementById("browse-genres");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/";
      setTimeout(() => {
        const el = document.getElementById("browse-genres");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* Inline responsive CSS */}
      <style>
        {`
          @media (max-width: 900px) {
            .nav-links {
              gap: 1rem !important;
              font-size: 0.95rem !important;
            }
            .search-input {
              min-width: 120px !important;
            }
            .logo-text {
              font-size: 1rem !important;
            }
          }

          @media (max-width: 600px) {
            .header-inner {
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 8px !important;
            }
            .tvtime-nav {
              width: 100%;
              justify-content: space-around;
              font-size: 0.9rem !important;
            }
            .search-input {
              width: 100% !important;
              font-size: 0.9rem !important;
            }
            .logo-text {
              display: none; /* Hide long title on tiny screens */
            }
          }
        `}
      </style>

      <header style={styles.tvtimeHeader}>
        <div className="header-inner" style={styles.tvtimeHeaderInner}>
          {/* Logo */}
          <Link to="/" style={styles.tvtimeLogo}>
            <img
              src={`${import.meta.env.BASE_URL}images/movie-guide-logo.png`}
              alt="Logo"
              style={styles.logoImg}
            />
            <span className="logo-text" style={styles.logoText}>
              Movie Guide
            </span>
          </Link>

          {/* Navigation */}
          <nav className="tvtime-nav nav-links" style={styles.tvtimeNav}>
            <div style={styles.navItem} onClick={handleShowsClick}>
              Shows
            </div>
            <div style={styles.navItem} onClick={handleMoviesClick}>
              Movies
            </div>
            <div style={styles.navItem} onClick={handleGenresClick}>
              Genres
            </div>
          </nav>

          {/* Search */}
          <div style={styles.tvtimeSearchAuth}>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search titles"
                aria-label="Search titles"
                className="search-input"
                style={styles.tvtimeSearchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
