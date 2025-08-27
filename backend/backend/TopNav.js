import React, { useState } from "react";
import "./TopNav.css";

export default function TopNav({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    onSearch(query); // 🔹 Call backend search (from App.js)
  };

  return (
    <nav className="top-nav">
      <div className="nav-left">
        <h1 className="logo">🎬 MyMovies</h1>
      </div>

      {/* Search Bar inside TopNav */}
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="nav-right">
        <button className="nav-btn">⭐ Favorites</button>
        <button className="nav-btn">⚙ Settings</button>
      </div>
    </nav>
  );
}
