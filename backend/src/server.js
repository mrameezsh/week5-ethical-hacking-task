require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const path = require("path");

const { securityHeaders } = require("./middleware/securityHeaders");
const { corsOptions, allowedOrigins } = require("./middleware/corsOptions");
const { apiLimiter } = require("./middleware/rateLimiters");
const { csrfErrorHandler } = require("./middleware/csrfProtection");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");
const { ensureLogFile, authLogPath } = require("./utils/logger");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const profileRoutes = require("./routes/profile");

const app = express();
const port = process.env.PORT || 5000;

ensureLogFile();

app.use(securityHeaders);
app.use(cors(corsOptions));
// Keep global rate limiting enabled for secured API routes, but bypass it for the
// local intentionally vulnerable lab routes so SQLMap can complete its tests.
app.use((req, res, next) => {
  if (req.path.startsWith("/lab/")) {
    return next();
  }
  return apiLimiter(req, res, next);
});
app.use(cookieParser());
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));

app.use("/static", express.static(path.join(__dirname, "..", "public")));

app.get("/health", (req, res) => {
  return res.json({
    success: true,
    message: "Week 5 Ethical Hacking API is running.",
    scope: "Local authorized testing only.",
    features: {
      reconnaissanceRoutes: true,
      sqlInjectionLabRoute: "/lab/vulnerable-products?id=1",
      sqlInjectionFixedRoute: "/api/products?id=1",
      csrfVulnerableLabRoute: "/lab/no-csrf-profile-email",
      csrfFixedRoute: "/api/profile/email",
      csrfTokenRoute: "/api/csrf-token",
      apiKeyAuth: true,
      cors: true,
      securityHeaders: true
    },
    allowedOrigins,
    authLogPath
  });
});

app.use(authRoutes);
app.use(productRoutes);
app.use(profileRoutes);

app.use(csrfErrorHandler);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Week 5 Ethical Hacking API running on http://localhost:${port}`);
  console.log(`Authorized local testing only. Auth log path: ${authLogPath}`);
});
