import React, { useState } from "react";
import "../components css/Apis.css";
import { useUserInteraction } from "../context/useUserInteraction";

export default function PhotosCard({ photos }) {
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
    toggleLike("photos", photos.id, {
      title: photos.title,
      image: photos.image,
      photographer: photos.photographer,
    });
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    toggleDownload("photos", photos.id, {
      title: photos.title,
      image: photos.image,
      photographer: photos.photographer,
    });
  };

  const handleSaveForLater = (e) => {
    e.stopPropagation();
    toggleSavedForLater("photos", photos.id, {
      title: photos.title,
      image: photos.image,
      photographer: photos.photographer,
    });
  };

  return (
    <div
      className="photos-card"
      tabIndex={0}
      aria-label={photos.title}
      onMouseEnter={handleOpenModal}
      onMouseLeave={handleCloseModal}
      style={{ position: "relative" }}
    >
      <img
        className="photos-poster"
        src={photos.image}
        alt={photos.title}
        loading="lazy"
      />

      <div className="photos-info">
        <h3 className="photos-title">{photos.title}</h3>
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
          <h2>{photos.title}</h2>
          <div className="modal-body">
            <img
              src={photos.image}
              alt={photos.title}
              className="modal-image"
            />
            <div className="modal-info">
              <p className="modal-photographer">
                Photographer: {photos.photographer}
              </p>
              <p className="modal-desc">{photos.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
