/**
 * errorHandler.js
 * ------------------------------------------------------------------
 * Centralized error handling so every route returns errors in the
 * same predictable JSON shape, and unexpected crashes never leak
 * stack traces to the client in production.
 * ------------------------------------------------------------------
 */

/** Catches requests to routes that don't exist. */
function notFoundHandler(req, res, next) {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.originalUrl} does not exist.`,
  });
}

/** Final safety net for any error thrown or passed to next(err). */
// eslint-disable-next-line no-unused-vars
function globalErrorHandler(err, req, res, next) {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  res.status(statusCode).json({
    success: false,
    error: isProduction ? "Something went wrong on the server." : err.message,
  });
}

module.exports = { notFoundHandler, globalErrorHandler };
