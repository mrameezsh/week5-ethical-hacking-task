const csrf = require("csurf");

const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production"
  }
});

function csrfErrorHandler(err, req, res, next) {
  if (err.code === "EBADCSRFTOKEN") {
    return res.status(403).json({
      success: false,
      error: "Invalid or missing CSRF token."
    });
  }

  return next(err);
}

module.exports = { csrfProtection, csrfErrorHandler };
