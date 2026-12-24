
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const handleDelete = async (tripId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this trip?"
  );

  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    await API.delete(`/trips/${tripId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setTrips((previousTrips) =>
      previousTrips.filter((trip) => trip._id !== tripId)
    );
  } catch (error) {
    alert(error.response?.data?.message || "Failed to delete trip");
  }
};
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/trips/my-trips", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTrips(response.data.trips);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to fetch trips"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading your trips...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center" }}>{error}</h2>;
  }

  return (
    <div style={styles.container}>
     <h1 style={{
  color: "#123B4A",
  fontSize: "32px",
  fontWeight: "bold"
}}>
 My Saved Trips
</h1>
      <p>Your personal travel plans in one place.</p>

      {trips.length === 0 ? (
        <div style={styles.empty}>
          <h2>No trips planned yet!</h2>
          <p>Start planning your next adventure.</p>
          <Link to="/create-trip" style={styles.button}>
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div style={styles.grid}>
          {trips.map((trip) => (
            <div key={trip._id} style={styles.card}>
              <h2>{trip.destination}</h2>

              <p><strong>From:</strong> {trip.source}</p>

              <p>
                <strong>Start:</strong>{" "}
                {new Date(trip.startDate).toLocaleDateString()}
              </p>

              <p>
                <strong>End:</strong>{" "}
                {new Date(trip.endDate).toLocaleDateString()}
              </p>

              <p><strong>Budget:</strong> ₹{trip.budget}</p>

              <p><strong>Travelers:</strong> {trip.travelers}</p>
              <button
  onClick={() => handleDelete(trip._id)}
  style={styles.deleteButton}
>
  Delete Trip
</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: "1100px",
    margin: "auto",
    minHeight: "70vh",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
    marginTop: "30px",
  },
  card: {
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #eeeeee",
  },
  empty: {
    textAlign: "center",
    padding: "50px 20px",
    marginTop: "30px",
    backgroundColor: "#f5f7fa",
    borderRadius: "12px",
  },
  button: {
    display: "inline-block",
    marginTop: "15px",
    padding: "12px 22px",
    backgroundColor: "#e69b45",
    color: "white",
    borderRadius: "7px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  deleteButton: {
  marginTop: "12px",
  padding: "10px 16px",
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
  fontWeight: "bold",
},
};

export default MyTrips;
