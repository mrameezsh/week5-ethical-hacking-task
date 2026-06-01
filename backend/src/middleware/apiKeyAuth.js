function requireApiKey(req, res, next) {
  const providedKey = req.header("x-api-key");
  const validKeys = (process.env.API_KEYS || "")
    .split(",")
    .map((key) => key.trim())
    .filter(Boolean);

  if (!providedKey || !validKeys.includes(providedKey)) {
    return res.status(401).json({
      success: false,
      error: "Missing or invalid API key. Send x-api-key header."
    });
  }

  return next();
}

module.exports = { requireApiKey };
