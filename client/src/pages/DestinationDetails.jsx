import { useParams, useNavigate } from "react-router-dom";
function DestinationDetails() {
  const { name } = useParams();
  const navigate = useNavigate();
  const images = {
  Manali: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200",
  Goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",
  Jaipur: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200",
  Shimla: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=1200",
};

  const destinations = {
    Manali: {
      description: "Manali is a beautiful hill station in Himachal Pradesh, known for snow-capped mountains, adventure sports and scenic valleys.",
      bestTime: "October to June",
      attractions: ["Solang Valley", "Rohtang Pass", "Hadimba Temple"],
    },
    Goa: {
      description: "Goa is famous for its beautiful beaches, Portuguese architecture, water sports and vibrant nightlife.",
      bestTime: "November to February",
      attractions: ["Baga Beach", "Fort Aguada", "Dudhsagar Falls"],
    },
    Jaipur: {
      description: "Jaipur, the Pink City, is known for its royal palaces, historic forts and colourful markets.",
      bestTime: "October to March",
      attractions: ["Hawa Mahal", "Amber Fort", "City Palace"],
    },
    Shimla: {
      description: "Shimla is a peaceful hill station famous for colonial architecture, mountain views and pleasant weather.",
      bestTime: "March to June",
      attractions: ["Mall Road", "Kufri", "Jakhoo Temple"],
    },
  };

  const destination = destinations[name];

  if (!destination) {
    return <h2 style={{ textAlign: "center" }}>Destination not found.</h2>;
  }

  return (
   <div style={{
  padding: "40px 20px",
  maxWidth: "1000px",
  margin: "auto",
  minHeight: "70vh",
  color: "#263746",
  lineHeight: "1.7",
}}>
     <h1 style={{
  fontSize: "36px",
  color: "#17324d",
  marginBottom: "20px",
}}>
  {name}
</h1>
      <button
  onClick={() => navigate("/explore")}
  style={{
    padding: "10px 18px",
    marginBottom: "20px",
    backgroundColor: "#17324d",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  }}
>
  ← Back to Explore
</button>
      <img
  src={images[name]}
  alt={name}
  style={{
    width: "100%",
    height: "350px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "25px",
  }}
/>

      <h2>About {name}</h2>
      <p>{destination.description}</p>

      <h2>Best Time to Visit</h2>
      <p>{destination.bestTime}</p>

      <h2>Popular Attractions</h2>
      <ul>
        {destination.attractions.map((place) => (
          <li key={place}>{place}</li>
        ))}
      </ul>
    </div>
  );
}

export default DestinationDetails;