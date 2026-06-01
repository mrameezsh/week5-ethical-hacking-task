const express = require("express");
const { authLimiter } = require("../middleware/rateLimiters");
const { logFailedLogin } = require("../utils/logger");

const router = express.Router();

router.post("/login", authLimiter, (req, res) => {
  const { email, password } = req.body || {};

  if (email !== "intern@example.com" || password !== "StrongPassword123") {
    logFailedLogin({
      ip: req.ip,
      email,
      reason: "invalid_credentials"
    });

    return res.status(401).json({
      success: false,
      error: "Invalid email or password."
    });
  }

  return res.json({
    success: true,
    message: "Login successful. This demo route is for Week 5 testing only."
  });
});

module.exports = router;
