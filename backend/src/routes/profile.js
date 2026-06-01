const express = require("express");
const { requireApiKey } = require("../middleware/apiKeyAuth");
const { csrfProtection } = require("../middleware/csrfProtection");

const router = express.Router();

const demoProfile = {
  id: 1,
  name: "Cybersecurity Intern",
  email: "intern@example.com"
};

router.get("/api/csrf-token", csrfProtection, (req, res) => {
  return res.json({
    success: true,
    csrfToken: req.csrfToken(),
    usage: "Send this token in csrf-token header with state-changing requests."
  });
});

router.get("/api/profile", requireApiKey, (req, res) => {
  return res.json({
    success: true,
    data: demoProfile
  });
});

// LAB ROUTE: intentionally missing CSRF protection for Burp demonstration.
router.post("/lab/no-csrf-profile-email", (req, res) => {
  const { email } = req.body || {};

  if (!email || !String(email).includes("@")) {
    return res.status(400).json({
      success: false,
      error: "Valid email is required."
    });
  }

  demoProfile.email = email;
  return res.json({
    success: true,
    vulnerable: true,
    warning: "This lab endpoint intentionally has no CSRF protection.",
    data: demoProfile
  });
});

// SECURE ROUTE: requires API key and valid CSRF token.
router.post("/api/profile/email", requireApiKey, csrfProtection, (req, res) => {
  const { email } = req.body || {};

  if (!email || !String(email).includes("@")) {
    return res.status(400).json({
      success: false,
      error: "Valid email is required."
    });
  }

  demoProfile.email = email;
  return res.json({
    success: true,
    fixed: true,
    protection: "API key + CSRF token required.",
    data: demoProfile
  });
});

module.exports = router;
