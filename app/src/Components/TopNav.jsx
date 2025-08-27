import React from "react";
import "./TopNav.css";

export default function TopNav({ search, setSearch, handleSearch }) {
  return (
    <nav className="top-nav">
      <div className="nav-left">
        <h1 className="logo">🎬 MyMovies</h1>
      </div>

      {/* Search Bar inside TopNav */}
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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
