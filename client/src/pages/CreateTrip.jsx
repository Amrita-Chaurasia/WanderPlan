
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreateTrip() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    travelers: 1,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login before creating a trip.");
        return;
      }

      const response = await API.post("/trips", {
        ...formData,
        budget: Number(formData.budget),
        travelers: Number(formData.travelers),
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/my-trips");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create trip"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h1>Plan Your Next Trip ✈️</h1>
        <p>Enter your travel details to create your trip.</p>

        <label>Starting Location</label>
        <input
          type="text"
          name="source"
          placeholder="e.g. Delhi"
          value={formData.source}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label>Destination</label>
        <input
          type="text"
          name="destination"
          placeholder="e.g. Manali"
          value={formData.destination}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label>Start Date</label>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label>End Date</label>
        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          min={formData.startDate || undefined}
          required
          style={styles.input}
        />

        <label>Budget (₹)</label>
        <input
          type="number"
          name="budget"
          placeholder="e.g. 15000"
          value={formData.budget}
          onChange={handleChange}
          min="1"
          required
          style={styles.input}
        />

        <label>Number of Travelers</label>
        <input
          type="number"
          name="travelers"
          value={formData.travelers}
          onChange={handleChange}
          min="1"
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Creating Trip..." : "Create Trip"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "50px 20px",
    backgroundColor: "#f5f7fa",
  },
  form: {
    width: "100%",
    maxWidth: "500px",
    padding: "35px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    fontSize: "15px",
  },
  button: {
    padding: "14px",
    marginTop: "10px",
    backgroundColor: "#e69b45",
    color: "white",
    border: "none",
    borderRadius: "7px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default CreateTrip;
