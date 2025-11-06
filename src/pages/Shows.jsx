import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ShowsGrid from "../components/ShowsGrid";
import ShowDetail from "../pages/ShowDetail";
import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const styles = {
  showsPage: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  container: {
    width: "100%",
  },
  pageHeader: {
    marginBottom: "1rem",
    paddingTop: "1rem",
  },
  pageTitle: {
    fontSize: "2.25rem",
    fontWeight: "700",
    color: "#121212",
    margin: 0,
  },
  pageSubtitle: {
    fontSize: "1rem",
    color: "#666666",
    marginTop: "0.25rem",
    marginBottom: "1rem",
  },
  filters: {
    display: "flex",
    gap: "2rem",
    marginBottom: "1.5rem",
    justifyContent: "flex-end",
    flexWrap: "wrap",
  },
  filterGroup: {
    display: "flex",
    flexDirection: "column",
    minWidth: "160px",
    gap: "0.6rem",
  },
  filterLabel: {
    color: "#212121",
    fontWeight: "500",
    fontSize: "1rem",
    marginBottom: "2px",
  },
  filterSelect: {
    padding: "8px 16px",
    border: "2px solid #ffd600",
    borderRadius: "8px",
    background: "#fffbea",
    fontSize: "1.02rem",
    color: "#323232",
    boxShadow: "0 1px 4px -2px #21212133",
    outline: "none",
    transition: "border-color 0.2s",
  },
};

const Shows = () => {
  const location = useLocation();
  const showsFromState = location.state?.shows || null;
  const listType = location.state?.listType || null;

  const [shows, setShows] = useState(showsFromState || []);
  const [loading, setLoading] = useState(!showsFromState);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("title");
  const [selectedShow, setSelectedShow] = useState(null);

  const formatStatus = (status) => {
    if (!status) return "Unknown";
    if (status.toLowerCase() === "returning series") return "continuing";
    return status.toLowerCase();
  };

  const fetchShowDetails = async (showId) => {
    const res = await axios.get(`https://api.themoviedb.org/3/tv/${showId}`, {
      params: { api_key: API_KEY },
    });
    return res.data;
  };

  useEffect(() => {
    if (showsFromState) {
      setLoading(false);
      return;
    }

    const fetchShowsMultiPage = async (maxPages = 30) => {
      try {
        setLoading(true);
        let allShows = [];
        for (let page = 1; page <= maxPages; page++) {
          const res = await axios.get(`https://api.themoviedb.org/3/tv/popular`, {
            params: {
              api_key: API_KEY,
              page,
            },
          });
          allShows = allShows.concat(res.data.results);
          if (res.data.results.length < 20) break;
        }

        // Fetch detailed show info for all shows to get accurate seasons & status
        const detailedShows = await Promise.all(allShows.map((show) => fetchShowDetails(show.id)));

        // Deduplicate shows by id
        const uniqueShows = [];
        const ids = new Set();
        for (const show of detailedShows) {
          if (!ids.has(show.id)) {
            ids.add(show.id);
            uniqueShows.push(show);
          }
        }

        setShows(uniqueShows);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch shows.");
      } finally {
        setLoading(false);
      }
    };

    fetchShowsMultiPage();
  }, [showsFromState]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;


const mappedShows = shows.map((show) => ({
  title: show.name,
    seasons: typeof show.number_of_seasons === "number" ? show.number_of_seasons : 0,
  year: show.first_air_date ? show.first_air_date.split("-")[0] : "N/A",
  status: formatStatus(show.status),
  image: show.poster_path ? IMAGE_BASE + show.poster_path : "/images/placeholder.png",
  ...show,
}));

const filteredShows = mappedShows.filter((show) => {
  const normalizedStatus = formatStatus(show.status).toLowerCase();
  if (filter === "all") return true;
  if (filter === "continuing") return normalizedStatus === "continuing";
  if (filter === "ended") return normalizedStatus === "ended";
  return true;
});

const sortedShows = [...filteredShows].sort((a, b) => {
  if (sortBy === "title") return a.title.localeCompare(b.title);
  if (sortBy === "year") return (b.year || 0) - (a.year || 0);
if (sortBy === "seasons") return (b.seasons || 0) - (a.seasons || 0);

  return 0;
});

  return (
    <div style={styles.showsPage}>
      <div style={styles.container}>
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>{listType || "All Shows"}</h1>
          <p style={styles.pageSubtitle}>Discover and track your favorite TV series</p>
        </div>
        <div style={styles.filters}>
          <div style={styles.filterGroup}>
            <label htmlFor="status-filter" style={styles.filterLabel}>
              Status:
            </label>
            <select
              id="status-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">All Shows</option>
              <option value="continuing">Continuing</option>
              <option value="ended">Ended</option>
            </select>
          </div>
          <div style={styles.filterGroup}>
            <label htmlFor="sort-select" style={styles.filterLabel}>
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="title">Title (A-Z)</option>
              <option value="year">Year (Newest)</option>
              <option value="seasons">Seasons (Most)</option>
            </select>
          </div>
        </div>
        <ShowsGrid title={`popular shows found`} shows={sortedShows} onCardClick={setSelectedShow} />
        {selectedShow && <ShowDetail show={selectedShow} onClose={() => setSelectedShow(null)} />}
      </div>
    </div>
  );
};

export default Shows;
