
import { searchNearbyHotels } from "../services/places";
import { searchDestination } from "../services/geoapify";
import { calculateRoute } from "../services/routing";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DestinationMap from "../components/DestinationMap";
import { useSearchParams } from "react-router-dom";

function Explore() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
const initialDestination = searchParams.get("destination") || "";

const [search, setSearch] = useState(initialDestination);
  const [origin, setOrigin] = useState("");
  const [travelMode, setTravelMode] = useState("drive");
const [routeInfo, setRouteInfo] = useState(null);
const [routeDestination, setRouteDestination] = useState("");
const [routeCoordinates, setRouteCoordinates] = useState(null);
  const [results, setResults] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [hotels, setHotels] = useState([]);
const [hotelLoading, setHotelLoading] = useState(false);

const destinations = [
  {
    name: "Manali",
    country: "India",
    description: "Mountains, snow and adventure.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600",
  },
  {
    name: "Goa",
    country: "India",
    description: "Beaches, sunsets and nightlife.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600",
  },
  {
    name: "Jaipur",
    country: "India",
    description: "Palaces, forts and culture.",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600",
  },
  {
    name: "Shimla",
    country: "India",
    description: "Beautiful hills and peaceful views.",
    image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600",
  },
];

  const filteredDestinations = destinations.filter((place) =>
    place.name.toLowerCase().includes(search.toLowerCase())
  );
  const handleSearch = async () => {
  if (!search.trim()) return;

  try {
    setLoading(true);
    setError("");

    const data = await searchDestination(search);
    setResults(data || []);

    if (!data || data.length === 0) {
      setError("No destinations found.");
    }
  } catch (err) {
    setError("Unable to search destinations.");
  } finally {
    setLoading(false);
  }
  useEffect(() => {
  if (initialDestination) {
    handleSearch();
  }
}, []);
};

const handleRoute = async (destination) => {
  if (!origin.trim()) {
    setError("Please enter your starting location.");
    return;
  }

  try {
    setError("");

    // Get starting location coordinates
    const startResults = await searchDestination(origin);

    if (!startResults || startResults.length === 0) {
      setError("Starting location not found.");
      return;
    }

    const start = startResults[0];

    // Calculate route
   const route = await calculateRoute(
  start.lat,
  start.lon,
  destination.lat,
  destination.lon,
  travelMode
);

   const distance = route.properties.distance / 1000;
const duration = route.properties.time / 60;

let estimatedCost = 0;

if (travelMode === "drive") {
  estimatedCost = (distance / 15) * 105;
} else if (travelMode === "motorcycle") {
  estimatedCost = (distance / 40) * 105;
}

setRouteInfo({
  distance: distance.toFixed(2),
  duration: duration.toFixed(0),
  cost: estimatedCost.toFixed(2),
});
const rawCoordinates = route.geometry.coordinates;

// Handle both LineString and MultiLineString responses
const lineCoordinates =
  route.geometry.type === "MultiLineString"
    ? rawCoordinates.flat()
    : rawCoordinates;

const coordinates = lineCoordinates.map(
  ([longitude, latitude]) => [latitude, longitude]
);

console.log("Converted coordinates:", coordinates);

setRouteCoordinates(coordinates);

setRouteCoordinates(coordinates);
console.log("Route coordinates:", coordinates);
console.log("Route destination:", destination);
setRouteDestination(destination.place_id || destination.formatted);
  } catch (err) {
    console.error(err);
    setError("Unable to calculate route.");
  }
};

const handleHotelSearch = async (place) => {
  try {
    setHotelLoading(true);
    setError("");
    setHotels([]);

    const data = await searchNearbyHotels(place.lat, place.lon);
    console.log("Hotel API Results:", data);

    setHotels(data || []);

    if (!data || data.length === 0) {
      setError("No nearby hotels found.");
    }
  } catch (err) {
    console.error(err);
    setError("Unable to find nearby hotels.");
  } finally {
    setHotelLoading(false);
  }
};



  return (
    <div style={{ padding: "40px 20px", maxWidth: "1100px", margin: "auto" }}>
     <h1 style={{
  color: "#123B4A",
  fontSize: "32px",
  fontWeight: "bold"
}}>
  Explore Destinations
</h1>
      <p>Find your next travel destination.</p>
      <input
  type="text"
  placeholder="Enter starting location (e.g. Delhi)"
  value={origin}
  onChange={(e) => setOrigin(e.target.value)}
  style={{
    width: "100%",
    maxWidth: "450px",
    padding: "14px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  }}
/>
<select
  value={travelMode}
  onChange={(e) => setTravelMode(e.target.value)}
  style={{
    display: "block",
    width: "100%",
    maxWidth: "450px",
    padding: "14px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  }}
>
  <option value="drive">Car</option>
  <option value="motorcycle">Motorcycle</option>
  <option value="bicycle">Bicycle</option>
  <option value="walk">Walking</option>
</select>
      <input
        type="text"
        placeholder="Search destinations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "450px",
          padding: "14px",
          margin: "20px 0",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      /><button onClick={handleSearch} disabled={loading}>
  {loading ? "Searching..." : "Search Destinations"}
</button>
{error && <p>{error}</p>}
{results.length > 0 && (
  <div style={{ marginTop: "25px" }}>
    <h2>Search Results</h2>

   <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  }}
>
      {results.map((place, index) => (
        <div
  key={place.place_id || index}
  style={{
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "#fff",
    color: "#222",
  }}
>
          <h3>{place.formatted}</h3>

          <p>
            <strong>City:</strong> {place.city || "Not available"}
          </p>

          <p>
            <strong>Country:</strong> {place.country || "Not available"}
          </p>

          <p>
            <strong>Latitude:</strong> {place.lat}
          </p>

          <p>
            <strong>Longitude:</strong> {place.lon}
          </p>
         <DestinationMap
  lat={place.lat}
  lon={place.lon}
  name={place.formatted}
  routeCoordinates={
    routeDestination === (place.place_id || place.formatted)
      ? routeCoordinates
      : null
  }
/>
<button
  onClick={() => handleRoute(place)}
  style={{
    marginTop: "12px",
    padding: "12px 18px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Calculate Route
</button>
<button
  onClick={() => handleHotelSearch(place)}
  disabled={hotelLoading}
  style={{
    marginTop: "10px",
    marginLeft: "8px",
    padding: "12px 18px",
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  {hotelLoading ? "Finding Hotels..." : "Find Nearby Hotels"}
</button>

{hotels.length > 0 && (
  <div
    style={{
      marginTop: "20px",
      padding: "15px",
      backgroundColor: "#f5f9ff",
      borderRadius: "10px",
      color: "#222",
    }}
  >
    <h3>Nearby Hotels & Stays 🏨</h3>

    {hotels.map((hotel, index) => {
      const details = hotel.properties;

      return (
        <div
          key={details.place_id || index}
          style={{
            padding: "15px",
            marginBottom: "12px",
            backgroundColor: "white",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
        <h4>
  {details.name || details.address_line1 || "Name unavailable"}
</h4>

          <p>
            <strong>Address:</strong>{" "}
            {details.formatted || "Address unavailable"}
          </p>

          <p>
            <strong>City:</strong> {details.city || "Not available"}
          </p>

          <p>
            <strong>Type:</strong>{" "}
            {details.categories
              ?.filter(category => category.startsWith("accommodation."))
              .join(", ") || "Accommodation"}
          </p>
        </div>
      );
    })}
  </div>
)}

{routeInfo && (
  <div
    style={{
      marginTop: "15px",
      padding: "15px",
      backgroundColor: "#f0f7ff",
      borderRadius: "10px",
      border: "1px solid #cce0ff",
    }}
  >
    <h3>Journey Details</h3>

    <p>
      <strong>Distance:</strong> {routeInfo.distance} km
    </p>

    <p>
      <strong>Estimated time:</strong> {routeInfo.duration} minutes
    </p>

    <p>
      <strong>Estimated travel cost:</strong> ₹{routeInfo.cost}
    </p>

    <p>
      <strong>Transport:</strong> {travelMode}
    </p>
  </div>
)}
        </div>
      ))}
    </div>
  </div>
)}

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  }}
>
        {filteredDestinations.map((place) => (
          <div  key={place.name} style={{
  padding: "15px",
  borderRadius: "12px",
  backgroundColor: "#ffffff",
  border: "1px solid #eeeeee",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "transform 0.2s ease",
}}>
            <img
  src={place.image}
  alt={place.name}
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "12px",
  }}
/>
            <h2>{place.name}</h2>
            <p>{place.country}</p>
            <p>{place.description}</p>
            <button
  onClick={() => navigate(`/destination/${place.name}`)}
  style={{
    marginTop: "10px",
    padding: "10px 16px",
    backgroundColor: "#e69b45",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  View Details
</button>
          </div>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <p>No destinations found.</p>
      )}
    </div>
  );
}

export default Explore;