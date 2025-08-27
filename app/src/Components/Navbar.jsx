import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim() === "") return;

    // Example: Perform a real search here
    alert(`Searching for: ${query}`);

    // You could instead call an API, navigate to a search page, etc.
    // e.g., navigate(`/search?query=${query}`);
  };

  return (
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
  );
}
