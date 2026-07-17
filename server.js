/**
 * server.js
 * ------------------------------------------------------------------
 * Entry point. Loads environment variables and starts the HTTP
 * server. All application logic lives in src/app.js.
 * ------------------------------------------------------------------
 */

require("dotenv").config();
const app = require("./src/app");

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 TaskFlow API running at http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
});
