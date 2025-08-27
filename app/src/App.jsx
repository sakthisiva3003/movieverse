import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./Components/Login";
import Navbar from "./Components/Navbar";
import Film from "./Components/Film";
import StreamingPreview from "./Components/StreamingPreview";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const API_BASE = "http://localhost:5000/api";

  const fetchMovies = async (title) => {
    if (!title) return;
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        `${API_BASE}/movies?title=${encodeURIComponent(title)}`
      );
      setMovies(response.data);
    } catch (err) {
      setMovies([]);
      setError("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const keywords = [
      "coolie","leo","mersal","sillunu oru kadhal"
    ];

    const fetchMultipleMovies = async () => {
      setLoading(true);
      setError("");

      try {
        const allMovies = [];

        // Pick 3 random unique keywords
        const randomKeywords = [];
        while(randomKeywords.length < 3) {
          const kw = keywords[Math.floor(Math.random() * keywords.length)];
          if (!randomKeywords.includes(kw)) randomKeywords.push(kw);
        }

        // Fetch movies for each keyword sequentially
        for (const keyword of randomKeywords) {
          const response = await axios.get(
            `${API_BASE}/movies?title=${encodeURIComponent(keyword)}`
          );
          if (response.data && response.data.length > 0) {
            allMovies.push(...response.data);
          }
        }

        // Remove duplicates by imdbID
        const uniqueMoviesMap = new Map();
        allMovies.forEach(movie => {
          uniqueMoviesMap.set(movie.imdbID, movie);
        });

        // Convert to array and shuffle movies
        const uniqueMovies = Array.from(uniqueMoviesMap.values());
        const shuffledMovies = uniqueMovies.sort(() => Math.random() - 0.5);

        setMovies(shuffledMovies);
      } catch (err) {
        setError("Failed to fetch movies. Please try again.");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMultipleMovies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(search);
  };

  return (
    <div className="app">
      {!user ? (
        <Login apiBase={API_BASE} setUser={setUser} />
      ) : (
        <>
          <Navbar search={search} setSearch={setSearch} handleSearch={handleSearch} />

          <div className="app-container">
            {/* Hero Slideshow */}
            {movies.length > 0 && (
              <Swiper
                modules={[Navigation, Autoplay]}
                navigation
                autoplay={{ delay: 3000 }}
                loop={true}
                className="hero-swiper"
              >
                {movies.slice(0, 5).map((movie) => (
                  <SwiperSlide key={movie.imdbID}>
                    <div className="hero">
                      <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="hero-img"
                      />
                      <div className="hero-overlay">
                        <h1>{movie.Title}</h1>
                        <p>{movie.Year}</p>
                        <button className="play-btn">▶ Play</button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Streaming Preview */}
            {movies.length > 1 && <StreamingPreview movie={movies[1]} />}

            {/* Loading & Error */}
            {loading && <p className="center-text">Loading...</p>}
            {!loading && error && <p className="center-text">{error}</p>}

            {/* Trending Now */}
            <div className="section">
              <h2 className="section-title">🔥 Trending Now</h2>
              <div className="movie-row">
                {movies.map((movie) => (
                  <Film key={movie.imdbID} movie={movie} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
