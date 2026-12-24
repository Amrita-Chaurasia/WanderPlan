
const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

export const calculateRoute = async (
  startLat,
  startLon,
  endLat,
  endLon,
  mode = "drive"
) => {
  try {
    const response = await fetch(
      `https://api.geoapify.com/v1/routing?waypoints=${startLat},${startLon}|${endLat},${endLon}&mode=${mode}&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Unable to calculate route");
    }

    const data = await response.json();

    return data.features[0];
  } catch (error) {
    console.error("Routing API Error:", error);
    throw error;
  }
};
