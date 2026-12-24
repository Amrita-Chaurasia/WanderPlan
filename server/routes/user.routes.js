
const protect = require("../middleware/auth.middleware");
const User = require("../models/user.model");
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/user.controller");

// Registration API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user).select("-password");

    res.status(200).json({
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch profile",
    });
  }
});

module.exports = router;
