import React, { useState, useEffect } from "react";
import "../components css/Apis.css";
import MovieCard from "./MovieCard";
import { fetchSeries } from "../services/seriesApi";

export default function SeriesComponent() {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const query = searchQuery.trim() || "popular";
        const seriesData = await fetchSeries(query);
        if (!cancelled) setSeries(seriesData);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load series");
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
    <div className="movies-page">
      {/* Hero */}
      <div className="movies-hero">
        <h1>Watch Series</h1>
        <p>Stream the latest and greatest Series anytime</p>
      </div>

      {/* Search */}
      <div className="movies-search">
        <input
          type="text"
          placeholder="Search Series..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Grid */}
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="movies-grid">
        {series.map((show) => (
          <MovieCard key={show.id} movie={show} />
        ))}
      </div>
    </div>
  );
}
