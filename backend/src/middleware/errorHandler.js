function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    error: "Route not found. Check README.md for valid endpoints."
  });
}

function errorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON body."
    });
  }

  const status = err.statusCode || err.status || 500;

  return res.status(status).json({
    success: false,
    error: status === 500 ? "Internal server error." : err.message
  });
}

module.exports = { notFoundHandler, errorHandler };
