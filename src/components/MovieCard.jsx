import React, { useState } from "react";
import "../components css/Apis.css";
import { useUserInteraction } from "../context/useUserInteraction";

export default function MovieCard({ movie }) {
  // Removed modal logic

  const {
    toggleLike,
    toggleDownload,
    toggleSavedForLater,
    isLiked,
    isDownloaded,
    isSavedForLater,
  } = useUserInteraction();

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLike("movie", movie.id, {
      title: movie.title,
      poster: movie.poster,
      rating: movie.rating,
    });
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    toggleDownload("movie", movie.id, {
      title: movie.title,
      poster: movie.poster,
      rating: movie.rating,
    });
  };

  const handleSaveForLater = (e) => {
    e.stopPropagation();
    toggleSavedForLater("movie", movie.id, {
      title: movie.title,
      poster: movie.poster,
      rating: movie.rating,
    });
  };

  return (
    <div
      className="movie-card"
      tabIndex={0}
      aria-label={movie.title}
      style={{ position: "relative" }}
    >
      <img
        className="movie-poster"
        src={movie.poster}
        alt={movie.title}
        loading="lazy"
      />

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <span className="movie-rating">⭐ {movie.rating}</span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.5rem",
          margin: "0.7rem 0 0.5rem 0",
        }}
      >
        <button
          className={`download-btn`}
          title="Download"
          aria-label="Download"
          onClick={handleDownload}
        >
          <span role="img" aria-label="Download">
            ⬇️
          </span>
        </button>
        <button
          className={`favorite-btn${isLiked && isLiked("movie", movie.id) ? " active" : ""}`}
          title="Like"
          aria-label="Like"
          onClick={handleLike}
        >
          <span role="img" aria-label="Like">
            ❤️
          </span>
        </button>
        <button
          className={`save-btn${isSavedForLater && isSavedForLater("movie", movie.id) ? " active" : ""}`}
          title="Save for Later"
          aria-label="Save for Later"
          onClick={handleSaveForLater}
        >
          <span role="img" aria-label="Save for Later">
            💾
          </span>
        </button>
      </div>
    </div>
  );
}
