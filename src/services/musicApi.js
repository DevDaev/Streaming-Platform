// Last.fm API Service for Music
// Get your free API key from https://www.last.fm/api/account/create

const LASTFM_API_KEY = import.meta.env.VITE_LASTFM_API_KEY || "your_api_key_here";
const LASTFM_BASE_URL = "https://ws.audioscrobbler.com/2.0";

export const fetchMusic = async (query = "chart") => {
  try {
    let url;
    
    if (query === "chart") {
      url = `${LASTFM_BASE_URL}?method=chart.gettracks&api_key=${LASTFM_API_KEY}&limit=20&format=json`;
    } else {
      url = `${LASTFM_BASE_URL}?method=track.search&track=${encodeURIComponent(query)}&api_key=${LASTFM_API_KEY}&limit=20&format=json`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch music");
    
    const data = await response.json();
    const tracks = data.tracks?.track || data.results?.trackmatches?.track || [];
    
    return (Array.isArray(tracks) ? tracks : [tracks]).map((track, index) => ({
      id: track.mbid || index,
      title: track.name || "Unknown Track",
      artist: Array.isArray(track.artist) ? track.artist[0] : track.artist?.name || "Unknown Artist",
      album: track.album?.name || track.album || "Unknown Album",
      cover: track.image?.[3]?.["#text"] || "https://via.placeholder.com/200/1a1a2e/00d4ff?text=Music",
      duration: track.duration ? Math.round(track.duration / 1000) : "N/A",
      rating: track.listeners ? (parseFloat(track.listeners) / 1000).toFixed(1) : "N/A",
      description: track.wiki?.summary || "No description available",
      url: track.url || "#",
    }));
  } catch (error) {
    console.error("Error fetching music:", error);
    throw error;
  }
};

export const fetchArtistMusic = async (artistName) => {
  try {
    const url = `${LASTFM_BASE_URL}?method=artist.gettoptracks&artist=${encodeURIComponent(artistName)}&api_key=${LASTFM_API_KEY}&limit=20&format=json`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch artist music");
    
    const data = await response.json();
    const tracks = data.toptracks?.track || [];
    
    return tracks.map((track, index) => ({
      id: track.mbid || index,
      title: track.name || "Unknown Track",
      artist: track.artist?.name || artistName || "Unknown Artist",
      album: "Top Track",
      cover: track.image?.[3]?.["#text"] || "https://via.placeholder.com/200/1a1a2e/00d4ff?text=Music",
      duration: track.duration || "N/A",
      rating: track.playcount ? parseFloat(track.playcount).toFixed(0) : "N/A",
      description: `Plays: ${track.playcount || "N/A"}`,
      url: track.url || "#",
    }));
  } catch (error) {
    console.error("Error fetching artist music:", error);
    throw error;
  }
};
