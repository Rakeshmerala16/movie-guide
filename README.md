# 🎬 Movie Guide

Movie Guide is a modern and responsive web application that allows users to explore movies and TV shows with ease. It provides trending lists, top-rated content, genre-based filtering, and powerful search features. The UI is clean, fast, and mobile-friendly, making it enjoyable for movie enthusiasts to discover and track entertainment content.

👉 **Live Demo:** https://movie-guide1.vercel.app  
⭐ **Give it a Star:** If you like this project, please consider starring it!

---

## ✨ Highlights

- 🔥 **Trending & Popular Browsing** – Stay updated with what’s hot.
- ⭐ **Top-Rated Collections** – Explore community-loved films and shows.
- 🎭 **Genre-Based Filtering** – Find movies that match your taste.
- 🔍 **Instant Search** – Quickly search movies and series by name.
- 📱 **Fully Responsive Design** – Smooth experience on mobile, tablet, and desktop.
- ⚡ **Fast & Optimized** – Built with caching + rate-limiting to prevent API throttling.
- 🎨 **Modern UI** – Styled with Tailwind CSS for a smart and clean interface.

---

## 🛠️ Tech Stack & Tools

### **Core Technologies**
| Technology | Description |
|-----------|-------------|
| **React 18** | Building dynamic, component-driven UI |
| **Vite** | Fast dev server and optimized production build |
| **JavaScript (ES6+)** | Logic and browser event handling |
| **Tailwind CSS** | Modern utility-first styling approach |

### **Routing & Data Handling**
| Library | Purpose |
|--------|---------|
| **React Router DOM** | Client-side routing & navigation |
| **Axios** | API request management and data fetching |

### **Performance & Optimization**
- Custom **API Rate Limiter** (prevents 429 errors)
- **Local Response Caching** (reduces repeated API calls)
- Graceful error handling + retry logic

### **Development & Deployment**
| Tool | Purpose |
|-----|---------|
| **Git & GitHub** | Version control and collaboration |
| **Vercel** | Lightweight and fast deployment platform |

---

## 🎥 API Integration (TMDB)

This application integrates with the **TMDB (The Movie Database)** API to fetch real-time movie and TV show data.

### API Features
- Trending, popular, and top-rated content
- Genre-based filtering and suggestions
- Detailed movie/show information pages

### Performance Enhancements
- **Rate Limiting (3 requests/second)** to avoid throttling
- **5-minute response caching** for optimized speed
- **Retry logic** for temporary API failures

---

## 🚀 Getting Started (Local Setup)

```bash
# Clone the repository
git clone https://github.com/your-username/movie-guide.git

# Navigate to project
cd movie-guide

# Install dependencies
npm install

# Add your TMDB API Key in .env file
VITE_TMDB_API_KEY=your_api_key_here

# Start development server
npm run dev
