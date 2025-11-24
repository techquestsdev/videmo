/**
 * Error Handling Middleware
 */

/**
 * 404 handler - Route not found
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    status: 404,
    message: "Endpoint not found",
  });
}

/**
 * Global error handler
 */
function errorHandler(err, req, res, next) {
  console.error("❌ Unhandled error:", err);
  res.status(500).json({
    status: 500,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
}

module.exports = { notFoundHandler, errorHandler };
