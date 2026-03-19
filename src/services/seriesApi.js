// TMDB API Service for TV Series
// Get your free API key from https://www.themoviedb.org/settings/api

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || "your_api_key_here";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const fetchSeries = async (query = "popular") => {
  try {
    let allResults = [];
    
    // Fetch multiple pages to get more results (4 pages = 80 items)
    for (let page = 1; page <= 4; page++) {
      let url;
      
      if (query === "popular") {
        url = `${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&page=${page}`;
      } else if (query === "top_rated") {
        url = `${TMDB_BASE_URL}/tv/top_rated?api_key=${TMDB_API_KEY}&page=${page}`;
      } else if (query === "on_the_air") {
        url = `${TMDB_BASE_URL}/tv/on_the_air?api_key=${TMDB_API_KEY}&page=${page}`;
      } else {
        url = `${TMDB_BASE_URL}/search/tv?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch series");
      
      const data = await response.json();
      allResults = allResults.concat(data.results || []);
    }
    
    return allResults.map((series) => ({
      id: series.id,
      title: series.name,
      poster: series.poster_path ? `${IMAGE_BASE_URL}${series.poster_path}` : "https://via.placeholder.com/500x750",
      rating: series.vote_average?.toFixed(1) || "N/A",
      description: series.overview || "No description available",
      firstAirDate: series.first_air_date || "N/A",
    }));
  } catch (error) {
    console.error("Error fetching series:", error);
    throw error;
  }
};

export const fetchSeriesDetails = async (seriesId) => {
  try {
    const url = `${TMDB_BASE_URL}/tv/${seriesId}?api_key=${TMDB_API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch series details");
    
    const data = await response.json();
    
    return {
      id: data.id,
      title: data.name,
      poster: data.poster_path ? `${IMAGE_BASE_URL}${data.poster_path}` : "https://via.placeholder.com/500x750",
      rating: data.vote_average?.toFixed(1) || "N/A",
      description: data.overview || "No description available",
      firstAirDate: data.first_air_date || "N/A",
      genres: data.genres?.map(g => g.name) || [],
      numberOfSeasons: data.number_of_seasons || "N/A",
      numberOfEpisodes: data.number_of_episodes || "N/A",
    };
  } catch (error) {
    console.error("Error fetching series details:", error);
    throw error;
  }
};
