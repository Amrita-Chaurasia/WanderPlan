const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");
const {
  createTrip,
  getMyTrips,
  deleteTrip,
  updateTrip,
  getTripById,
} = require("../controllers/trip.controller");

// Protected route: only logged-in users can create trips
router.post("/", protect, createTrip);
router.get("/my-trips", protect, getMyTrips);
router.delete("/:id", protect, deleteTrip);
router.put("/:id", protect, updateTrip);
router.get("/:id", protect, getTripById);
module.exports = router;