# 🎬 Movie Guide

Movie Guide is a modern web application that helps users discover and explore movies and TV shows effortlessly. It features trending content, top-rated films, and genre-based filtering with an intuitive, responsive interface. Built with React and Vite, the app integrates with TMDB API to provide real-time movie data. Smart rate limiting and intelligent caching ensure fast performance without API throttling. Perfect for movie enthusiasts who want to browse, filter, and track their favorite entertainment in one place. The clean, mobile-friendly design delivers a seamless experience across all devices.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://your-live-link-here.com)

---

## 🌟 Features

- **🔥 Trending Content** - Discover what's popular in movies and TV shows
- **⭐ Top Rated** - Browse highly-rated content curated by the community
- **🎭 Genre Filtering** - Explore content by your favorite genres
- **🔍 Search Functionality** - Find specific movies and shows instantly
- **📱 Responsive Design** - Seamless experience across desktop, tablet, and mobile
- **⚡ Fast Performance** - Optimized with caching and rate limiting
- **🎨 Modern UI** - Clean, intuitive interface built with Tailwind CSS

---

## 🚀 Live Demo

Check out the live application: **[Movie Guide](https://your-live-link-here.com)**

---

## 📸 Screenshots

*(Add screenshots of your application here)*

---

## 🛠️ Technologies Used

### Frontend Stack

| Technology | Purpose |
|------------|---------|
| **React 18.x** | Component-based UI library for building interactive interfaces |
| **Vite** | Lightning-fast build tool and development server |
| **Tailwind CSS** | Utility-first CSS framework for rapid styling |
| **React Router** | Client-side routing for seamless navigation |
| **Axios** | Promise-based HTTP client for API requests |

### Key Libraries

- **React Hooks** - State management and lifecycle methods
- **Custom Rate Limiter** - Prevents API throttling and 429 errors
- **Response Caching** - Improves performance and reduces redundant requests

---

## 📡 API Integration

This application integrates with **[The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api)** to fetch real-time movie and TV show data.

### API Features

✅ **Dynamic Content Fetching**
- Trending movies and TV shows
- Popular and top-rated content
- Genre-specific filtering
- Detailed movie/show information

✅ **Smart Rate Limiting**
- Custom rate limiter (3 requests/second)
- Prevents HTTP 429 errors
- Automatic retry mechanism with exponential backoff

✅ **Intelligent Caching**
- 5-minute cache duration for API responses
- Reduces redundant network requests
- Significantly improves load times

✅ **Error Handling**
- Graceful fallbacks for failed requests
- User-friendly error messages
- Retry functionality for failed fetches

---

## 🏗️ Project Structure

movie-guide/
├── public/
│ └── images/ # Static images and placeholders
├── src/
│ ├── api/
│ │ └── tmdb.js # TMDB API service with rate limiting
│ ├── components/
│ │ ├── GenreGrid.jsx # Genre selection grid
│ │ ├── MovieCard.jsx # Individual movie card component
│ │ ├── MovieList.jsx # Horizontal scrolling movie list
│ │ └── MoviesGrid.jsx # Grid layout for movies
│ ├── pages/
│ │ ├── Home.jsx # Homepage with trending content
│ │ ├── Movies.jsx # Movies listing page
│ │ ├── Shows.jsx # TV shows listing page
│ │ └── Genres.jsx # Genre browsing page
│ ├── utils/
│ │ └── rateLimiter.js # Custom rate limiting utility
│ ├── App.jsx # Main app component
│ ├── index.css # Global styles
│ └── main.jsx # Application entry point
├── .env # Environment variables (API keys)
├── package.json
├── vite.config.js
└── tailwind.config.js