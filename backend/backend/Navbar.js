import React, { useState } from "react";
import axios from "axios";
import Film from "./Film";   // ✅ use Film component
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (query.trim() === "") return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/movies?title=${query}`
      );
      setResults(res.data); // ✅ movies from backend
    } catch (err) {
      console.error("Error searching movies:", err);
      setResults([]);
    }
  };

  return (
    <>
      <nav className="navbar">
        {/* Left */}
        <div className="nav-section nav-left">
          <ul className="nav-links">
            <li>Home</li>
            <li>Movies</li>
          </ul>
        </div>

        {/* Center */}
        <div className="nav-section nav-center">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button onClick={handleSearch}>Search</button>
          </div>
        </div>

        {/* Right */}
        <div className="nav-section nav-right">
          <ul className="nav-links">
            <li>Series</li>
            <li>Setting</li>
          </ul>
        </div>
      </nav>

      {/* Search Results */}
      <div className="search-results">
        {results.length > 0 ? (
          <div className="movie-row">
            {results.map((movie) => (
              <Film key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          query && <p>No movies found</p>
        )}
      </div>
    </>
  );
}
