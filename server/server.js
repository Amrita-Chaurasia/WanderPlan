
const tripRoutes = require("./routes/trip.routes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const itineraryRoutes = require("./routes/itinerary.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/itinerary", itineraryRoutes);

// Connect MongoDB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("WanderPlan API is running successfully!");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`WanderPlan server running on port ${PORT}`);
});
