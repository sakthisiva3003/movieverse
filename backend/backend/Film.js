import React from "react";
import "./Film.css";

export default function Film({ movie }) {
  if (!movie) return null;

  return (
    <div className="movie-card">
      {/* ✅ Match backend field names */}
      <img src={movie.posterUrl} alt={movie.title} />

      <div className="overlay">
        <p>{movie.title}</p>
        <span>{movie.year}</span>
      </div>
    </div>
  );
}
