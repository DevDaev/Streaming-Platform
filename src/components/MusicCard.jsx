import React, { useState } from "react";
import "../components css/Apis.css";
import { useUserInteraction } from "../context/useUserInteraction";

export default function MusicCard({ track }) {
  const [showMore, setShowMore] = useState(false);

  const handleOpenModal = () => setShowMore(true);
  const handleCloseModal = () => setShowMore(false);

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
    toggleLike("music", track.id, {
      title: track.title,
      cover: track.cover,
      artist: track.artist,
      album: track.album,
    });
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    toggleDownload("music", track.id, {
      title: track.title,
      cover: track.cover,
      artist: track.artist,
      album: track.album,
    });
  };

  const handleSaveForLater = (e) => {
    e.stopPropagation();
    toggleSavedForLater("music", track.id, {
      title: track.title,
      cover: track.cover,
      artist: track.artist,
      album: track.album,
    });
  };

  return (
    <div
      className="music-card"
      tabIndex={0}
      aria-label={track.title}
      onMouseEnter={handleOpenModal}
      onMouseLeave={handleCloseModal}
      style={{ position: "relative" }}
    >
      <div className="music-cover-wrapper">
        <img
          className="music-cover"
          src={track.cover}
          alt={track.title}
          loading="lazy"
        />
      </div>

      <div className="music-info">
        <div className="music-text">
          <h3 className="music-title">{track.title}</h3>
          <p className="music-artist">{track.artist}</p>
          <p className="music-album">{track.album}</p>
        </div>
        <div className="music-meta">
          <span className="music-rating">⭐ {track.rating}</span>
          <span className="music-duration">{track.duration}</span>
        </div>
      </div>

      {showMore && (
        <div
          className="modal-content"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 10,
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          }}
          onMouseLeave={handleCloseModal}
          onClick={handleCloseModal}
        >
          <button
            className="modal-close"
            onClick={handleCloseModal}
            style={{ zIndex: 11 }}
          >
            ✕
          </button>
          <h2>{track.title}</h2>
          <div className="modal-body">
            <img src={track.cover} alt={track.title} className="modal-image" />
            <div className="modal-info">
              <p className="modal-artist">Artist: {track.artist}</p>
              <p className="modal-album">Album: {track.album}</p>
              <p className="modal-desc">{track.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
