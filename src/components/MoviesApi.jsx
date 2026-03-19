import React, { useState, useEffect } from "react";
import "../components css/Apis.css";
import MovieCard from "./MovieCard";
import { fetchMovies } from "../services/movieApi";

export default function Movies() {
  const [movies, setMovies] = useState([]);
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
        const moviesData = await fetchMovies(query);
        if (!cancelled) setMovies(moviesData);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load movies");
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
        <h1>Watch Movies</h1>
        <p>Stream the latest and greatest movies anytime</p>
      </div>

      {/* Search */}
      <div className="movies-search">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Grid */}
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
