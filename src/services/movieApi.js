// TMDB API Service for Movies
// Get your free API key from https://www.themoviedb.org/settings/api

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || "your_api_key_here";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const fetchMovies = async (query = "popular") => {
  try {
    let allResults = [];
    
    // Fetch multiple pages to get more results (4 pages = 80 items)
    for (let page = 1; page <= 4; page++) {
      let url;
      
      if (query === "popular") {
        url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${page}`;
      } else if (query === "top_rated") {
        url = `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&page=${page}`;
      } else if (query === "upcoming") {
        url = `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}&page=${page}`;
      } else {
        url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch movies");
      
      const data = await response.json();
      allResults = allResults.concat(data.results || []);
    }
    
    return allResults.map((movie) => ({
      id: movie.id,
      title: movie.title,
      poster: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : "https://via.placeholder.com/500x750",
      rating: movie.vote_average?.toFixed(1) || "N/A",
      description: movie.overview || "No description available",
      releaseDate: movie.release_date || "N/A",
    }));
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};

export const fetchMovieDetails = async (movieId) => {
  try {
    const url = `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch movie details");
    
    const data = await response.json();
    
    return {
      id: data.id,
      title: data.title,
      poster: data.poster_path ? `${IMAGE_BASE_URL}${data.poster_path}` : "https://via.placeholder.com/500x750",
      rating: data.vote_average?.toFixed(1) || "N/A",
      description: data.overview || "No description available",
      releaseDate: data.release_date || "N/A",
      genres: data.genres?.map(g => g.name) || [],
      runtime: data.runtime || "N/A",
    };
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};
