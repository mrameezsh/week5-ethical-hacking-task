const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error("CORS policy blocked this origin.");
    error.statusCode = 403;
    return callback(error);
  },
  credentials: true,
  optionsSuccessStatus: 204
};

module.exports = { corsOptions, allowedOrigins };
