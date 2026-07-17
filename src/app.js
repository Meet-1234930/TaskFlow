/**
 * app.js
 * ------------------------------------------------------------------
 * Configures the Express application: middleware, routes, and error
 * handling. Kept separate from server.js (which just starts the
 * server) so the app can be imported into tests without binding
 * to a real port.
 * ------------------------------------------------------------------
 */

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const taskRoutes = require("./routes/taskRoutes");
const { notFoundHandler, globalErrorHandler } = require("./middleware/errorHandler");

const app = express();

// ---- Global middleware ----------------------------------------------
app.use(cors());
app.use(express.json()); // parse application/json bodies
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Basic rate limiting: 100 requests per 15 minutes per IP.
// Demonstrates the 429 "Too Many Requests" status from the API spec.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later.",
  },
});
app.use("/api", apiLimiter);

// ---- Routes ------------------------------------------------------------
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy.",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/tasks", taskRoutes);

// ---- Error handling (must be last) --------------------------------------
app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;
