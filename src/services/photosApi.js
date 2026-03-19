// Unsplash API Service for Photos
// Get your free API key from https://unsplash.com/oauth/applications

const UNSPLASH_API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY || "your_api_key_here";
const UNSPLASH_BASE_URL = "https://api.unsplash.com";

export const fetchPhotos = async (query = "nature") => {
  try {
    let url;
    
    if (query === "featured" || query === "popular") {
      url = `${UNSPLASH_BASE_URL}/photos?page=1&per_page=20&client_id=${UNSPLASH_API_KEY}`;
    } else {
      url = `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(query)}&page=1&per_page=20&client_id=${UNSPLASH_API_KEY}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch photos");
    
    const data = await response.json();
    const photos = Array.isArray(data) ? data : data.results || [];
    
    return photos.map((photo) => ({
      id: photo.id,
      title: photo.alt_description || "Unsplash Photo",
      image: photo.urls?.regular || photo.urls?.small || "https://via.placeholder.com/400",
      rating: photo.likes || 0,
      description: photo.description || photo.alt_description || "No description available",
      photographer: photo.user?.name || "Unknown",
      photographerUrl: photo.user?.portfolio_url || photo.links?.html || "#",
      url: photo.links?.html || "#",
    }));
  } catch (error) {
    console.error("Error fetching photos:", error);
    throw error;
  }
};

export const fetchPhotosByCategory = async (category = "landscape") => {
  try {
    const url = `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(category)}&page=1&per_page=20&client_id=${UNSPLASH_API_KEY}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch photos by category");
    
    const data = await response.json();
    const photos = data.results || [];
    
    return photos.map((photo) => ({
      id: photo.id,
      title: photo.alt_description || `${category} Photo`,
      image: photo.urls?.regular || photo.urls?.small || "https://via.placeholder.com/400",
      rating: photo.likes || 0,
      description: photo.description || photo.alt_description || "No description available",
      photographer: photo.user?.name || "Unknown",
      photographerUrl: photo.user?.portfolio_url || photo.links?.html || "#",
      category: category,
      url: photo.links?.html || "#",
    }));
  } catch (error) {
    console.error("Error fetching photos by category:", error);
    throw error;
  }
};
