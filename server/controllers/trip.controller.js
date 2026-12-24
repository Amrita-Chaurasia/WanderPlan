const Trip = require("../models/trip.model");

const createTrip = async (req, res) => {
  try {
    const {
      destination,
      source,
      startDate,
      endDate,
      budget,
      travelers,
    } = req.body;

    if (!destination || !source || !startDate || !endDate || !budget) {
      return res.status(400).json({
        message: "Please provide all required trip details",
      });
    }

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        message: "End date cannot be before start date",
      });
    }

    const trip = await Trip.create({
      user: req.user,
      destination,
      source,
      startDate,
      endDate,
      budget,
      travelers,
    });

    res.status(201).json({
      message: "Trip created successfully",
      trip,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create trip",
      error: error.message,
    });
  }
};
const getMyTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      user: req.user,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Trips fetched successfully",
      count: trips.length,
      trips,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch trips",
      error: error.message,
    });
  }
};
const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      _id: req.params.id,
      user: req.user,
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    res.status(200).json({
      message: "Trip deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete trip",
    });
  }
};
const updateTrip = async (req, res) => {
  try {
    const {
      source,
      destination,
      startDate,
      endDate,
      budget,
      travelers,
    } = req.body;

    if (
      !source ||
      !destination ||
      !startDate ||
      !endDate ||
      budget == null ||
      Number(budget) <= 0 ||
      travelers == null ||
      Number(travelers) < 1
    ) {
      return res.status(400).json({
        message: "Please provide valid trip details",
      });
    }

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        message: "End date cannot be before start date",
      });
    }

    const trip = await Trip.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user,
      },
      {
        source,
        destination,
        startDate,
        endDate,
        budget: Number(budget),
        travelers: Number(travelers),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    res.status(200).json({
      message: "Trip updated successfully",
      trip,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update trip",
      error: error.message,
    });
  }
};

const getTripById = async (req, res) => {
  try {
   const trip = await Trip.findById(req.params.id);

console.log("Requested Trip ID:", req.params.id);
console.log("Logged-in User ID:", req.user);
console.log("Trip Owner ID:", trip?.user);

if (!trip || trip.user.toString() !== req.user.toString()) {
  return res.status(404).json({
    message: "Trip not found",
  });
}

res.status(200).json({
  message: "Trip fetched successfully",
  trip,
});
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch trip",
      error: error.message,
    });
  }
};
module.exports = {
  createTrip,
  getMyTrips,
  deleteTrip,
  updateTrip,
  getTripById,
};