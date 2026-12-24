const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

export const searchDestination = async (place) => {
  try {
    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(place)}&format=json&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch destination");
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Geoapify Error:", error);
    throw error;
  }
};