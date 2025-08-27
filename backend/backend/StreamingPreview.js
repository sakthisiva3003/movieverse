import React, { useState } from "react";
import Film from "./Film";
import axios from "axios";
import "./StreamingPreview.css";

export default function StreamingPreview({ movie }) {
  const [streamUrl, setStreamUrl] = useState("");
  const [error, setError] = useState("");

  if (!movie) return null;

  const handlePlay = async () => {
    try {
      setError("");
      // ✅ Call backend to get streaming URL
      const response = await axios.get(
        `http://localhost:5000/api/movies/${movie._id}/stream`
      );

      if (response.data?.streamUrl) {
        setStreamUrl(response.data.streamUrl);
        window.open(response.data.streamUrl, "_blank"); // Opens in new tab
      } else {
        setError("No streaming link available for this movie.");
      }
    } catch (err) {
      setError("Failed to fetch streaming link.");
    }
  };

  return (
    <div className="streaming-preview">
      <h2 className="preview-title">🎥 Streaming Preview</h2>
      <Film movie={movie} />

      {error && <p className="error">{error}</p>}

      <button className="watch-btn" onClick={handlePlay}>
        ▶ Play
      </button>

      {/* Optional: Show the link below instead of opening directly */}
      {streamUrl && (
        <p className="stream-link">
          <a href={streamUrl} target="_blank" rel="noopener noreferrer">
            Watch Now
          </a>
        </p>
      )}
    </div>
  );
}
