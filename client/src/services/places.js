
const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

export const searchNearbyHotels = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.geoapify.com/v2/places?categories=accommodation.hotel,accommodation.hostel,accommodation.guest_house&filter=circle:${lon},${lat},5000&bias=proximity:${lon},${lat}&limit=20&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Unable to find nearby hotels");
    }

    const data = await response.json();

    return data.features;
  } catch (error) {
    console.error("Hotel Search Error:", error);
    throw error;
  }
};
