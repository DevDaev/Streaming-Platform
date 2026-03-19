import React, { useState, useEffect } from "react";
import "../components css/Apis.css";
import PhotosCard from "./PhotosCard";
import { fetchPhotos } from "../services/photosApi";

export default function PhotosApi() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const query = searchQuery.trim() || "nature";
        const photosData = await fetchPhotos(query);
        if (!cancelled) setPhotos(photosData);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load photos");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [searchQuery]);
  return (
    <div className="photos-page">
      {/* Hero */}
      <div className="photos-hero">
        <h1>View Photos</h1>
        <p>Browse a vast collection of stunning photos</p>
      </div>
      {/* Search */}
      <div className="photos-search">
        <input
          type="text"
          placeholder="Search photos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {/* Grid */}
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      <div className="photos-grid">
        {photos.map((photo) => (
          <PhotosCard key={photo.id} photos={photo} />
        ))}
      </div>
    </div>
  );
}
