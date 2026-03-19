import React, { useState, useEffect } from "react";
import "../components css/Apis.css";
import MusicCard from "./MusicCard";
import { fetchMusic } from "../services/musicApi";

export default function MusicApi() {
  const [music, setMusic] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const query = searchQuery.trim() || "chart";
        const musicData = await fetchMusic(query);
        if (!cancelled) setMusic(musicData);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load music");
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
    <div className="music-page">
      {/* Hero Section */}
      <div className="music-hero">
        <h1>🎵 Music Hub</h1>
        <p>Discover and stream your favorite music anytime, anywhere</p>
      </div>

      {/* Search */}
      <div className="music-search">
        <input
          type="text"
          placeholder="Search songs, artists..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Grid */}
      {loading && <p className="loading-text">Loading music...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="music-grid">
        {music.length > 0 ? (
          music.map((track) => <MusicCard key={track.id} track={track} />)
        ) : (
          <p className="no-results">
            {loading ? "" : "No songs found. Try a different search."}
          </p>
        )}
      </div>
    </div>
  );
}
