import React from "react";
import Film from "./Film";
import "./StreamingPreview.css";

export default function StreamingPreview({ movie }) {
  if (!movie) return null;

  return (
    <div className="streaming-preview">
      <h2 className="preview-title">🎥 Streaming Preview</h2>
      <Film movie={movie} />
      <button className="watch-btn">Play</button>
    </div>
  );
}
