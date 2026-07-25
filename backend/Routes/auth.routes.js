const express = require("express");
const {
  register,
  login,
  changePassword,
  forgotPassword,
  verifyOtp,
  resetPassword,
  getProfile,
  updateProfile,
} = require("../Controllers/auth.controller");
const authMiddleware = require("../Middleware/auth.middleware");

const router = express.Router();

// Register
router.post("/register", register);

// Login
router.post("/login", login);
router.put("/change-password", authMiddleware, changePassword);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);
router.get("/profile", authMiddleware, getProfile);

router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
