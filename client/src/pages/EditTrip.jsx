import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function EditTrip() {
    const navigate = useNavigate();
const [saving, setSaving] = useState(false);
  const { id } = useParams();

  const [formData, setFormData] = useState({
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    travelers: 1,
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get(`/trips/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const trip = response.data.trip;

        setFormData({
          source: trip.source,
          destination: trip.destination,
          startDate: trip.startDate.split("T")[0],
          endDate: trip.endDate.split("T")[0],
          budget: trip.budget,
          travelers: trip.travelers,
        });
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Failed to load trip"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id]);

  if (loading) return <h2>Loading trip details...</h2>;
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setSaving(true);
    setMessage("");

    const token = localStorage.getItem("token");

    const response = await API.put(`/trips/${id}`, {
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
      error.response?.data?.message || "Failed to update trip"
    );
  } finally {
    setSaving(false);
  }
};
  
  return (
  <div style={{ padding: "40px 20px" }}>
   <form style={styles.form} onSubmit={handleSubmit}>
      <h1>Edit Your Trip</h1>

      <label>Starting Location</label>
      <input
        name="source"
        value={formData.source}
        onChange={handleChange}
      />

      <label>Destination</label>
      <input
        name="destination"
        value={formData.destination}
        onChange={handleChange}
      />

      <label>Start Date</label>
      <input
        type="date"
        name="startDate"
        value={formData.startDate}
        onChange={handleChange}
      />

      <label>End Date</label>
      <input
        type="date"
        name="endDate"
        value={formData.endDate}
        onChange={handleChange}
      />

      <label>Budget (₹)</label>
      <input
        type="number"
        name="budget"
        value={formData.budget}
        onChange={handleChange}
      />

      <label>Travelers</label>
      <input
        type="number"
        name="travelers"
        value={formData.travelers}
        onChange={handleChange}
      />
    <button type="submit" disabled={saving}>
  {saving ? "Saving Changes..." : "Save Changes"}
</button>
      {message && <p>{message}</p>}
    </form>
  </div>
);

}
const styles = {
  form: {
    maxWidth: "500px",
    margin: "auto",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  },
};

export default EditTrip;