import React from "react";
import "./Film.css";

export default function Film({ movie }) {
  if (!movie) return null;

  return (
    <div className="movie-card">
      <img src={movie.Poster} alt={movie.Title} />
      <div className="overlay">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
}
