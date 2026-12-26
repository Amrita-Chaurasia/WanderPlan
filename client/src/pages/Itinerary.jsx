
import { useState } from "react";
const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "8px 0 20px",
  border: "1px solid #d5dce5",
  borderRadius: "7px",
  boxSizing: "border-box",
  fontSize: "15px"
};
function Itinerary() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState("");
  const [preferences, setPreferences] = useState("");
  const [itinerary, setItinerary] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  
const handleGenerate = async (e) => {
  e.preventDefault();

  setLoading(true);
  setError("");
  setItinerary("");

  try {
    const response = await fetch(
      "https://wanderplan-1.onrender.com/api/itinerary/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          days,
          budget,
          preferences,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    setItinerary(data.itinerary);
  } catch (error) {
    console.error("Itinerary Error:", error);
    setError(error.message || "Unable to generate itinerary.");
  } finally {
    setLoading(false);
  }
};


 
return (
  <div style={{
    minHeight: "80vh",
    padding: "50px 20px",
    background: "#f4f7fb"
  }}>
    <div style={{
      maxWidth: "750px",
      margin: "auto"
    }}>
     <h1 style={{
  color: "#123B4A",
  fontSize: "32px",
  fontWeight: "bold"
}}>
  AI Travel Itinerary Planner
</h1>
       
      

      <p style={{
        textAlign: "center",
        color: "#666",
        marginBottom: "30px"
      }}>
        Create your personalized travel plan with AI.
      </p>

      <form onSubmit={handleGenerate} style={{
        background: "white",
        padding: "30px",
        borderRadius: "14px",
        boxShadow: "0 4px 18px rgba(0,0,0,0.07)"
      }}>
        <label>Destination</label>
        <input
          type="text"
          placeholder="e.g. Manali"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Number of days</label>
        <input
          type="number"
          min="1"
          max="14"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Total Budget (₹)</label>
        <input
          type="number"
          min="1"
          placeholder="Enter your budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Travel Preferences</label>
        <textarea
          placeholder="Adventure, nature, sightseeing..."
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
          style={{
            ...inputStyle,
            minHeight: "100px",
            resize: "vertical"
          }}
        />

        <button type="submit" disabled={loading} style={{
          width: "100%",
          padding: "14px",
          background: "#e69b45",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1
        }}>
          {loading ? "Generating..." : "Generate My Itinerary"}
        </button>
      </form>

      {loading && (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Creating your personalized travel plan...
        </p>
      )}

      {error && (
        <p style={{ color: "red", textAlign: "center" }}>
          {error}
        </p>
      )}

      {itinerary && (
        <div style={{
          marginTop: "30px",
          padding: "25px",
          background: "white",
          borderRadius: "14px",
          boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
          whiteSpace: "pre-wrap",
          lineHeight: "1.8",
          overflowWrap: "anywhere"
        }}>
          <h2 style={{ color: "#17324d" }}>
            Your Travel Itinerary
          </h2>
          <p>{itinerary}</p>
        </div>
      )}
    </div>
  </div>
);

}

export default Itinerary;
