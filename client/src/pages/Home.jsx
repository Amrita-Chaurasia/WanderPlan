import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [destination, setDestination] = useState("");

  const navigate = useNavigate();
 const destinations = [
  {
    name: "Manali",
    country: "Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600"
  },
  {
    name: "Goa",
    country: "India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
  },
  {
    name: "Jaipur",
    country: "Rajasthan",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600"
  },
  {
    name: "Shimla",
    country: "Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600"
  },
];

  function handleSearch() {
  if (!destination.trim()) {
    alert("Please enter a destination");
    return;
  }

  navigate(`/explore?destination=${encodeURIComponent(destination)}`);
}

  return (
   <div style={{ textAlign: "center" }}>

  <section style={{
    backgroundImage: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "420px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    padding: "20px"
  }}>

    <h1 style={{ fontSize: "42px" }}>
      Explore the World with WanderPlan
    </h1>

    <p style={{ fontSize: "18px" }}>
      Your journey. Your adventure. Your memories.
    </p>

    <button
      onClick={() => window.location.href = "/create-trip"}
      style={{
        padding: "13px 25px",
        backgroundColor: "#e69b45",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px"
      }}
    >
      Start Planning
    </button>

  </section>
      <h1>Explore the World with WanderPlan</h1>

      <p>Plan your trips, discover new places and create memories.</p>

      <div style={{ margin: "30px" }}>
        <input
          type="text"
          placeholder="Where do you want to go?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          style={{ padding: "12px", width: "250px" }}
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      <h2>Popular Destinations</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "25px"
      }}>
        {destinations.map((place, index) => (
  <div
    key={index}
    style={{
      width: "220px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    }}
  >
    <img
      src={place.image}
      alt={place.name}
      style={{
        width: "100%",
        height: "150px",
        objectFit: "cover"
      }}
    />

    <div style={{ padding: "15px" }}>
      <h3>{place.name}</h3>
      <p>{place.country}</p>
    </div>
  </div>
))}
      </div>

      <h2 style={{ marginTop: "50px" }}>
        Why Choose WanderPlan?
      </h2>

      <p>Plan smarter, explore more and enjoy every journey.</p>
    </div>
  );
}

export default Home;