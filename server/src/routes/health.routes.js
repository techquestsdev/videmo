/**
 * Health Check Routes
 */

const express = require("express");
const { constants } = require("../config");

function createHealthRouter() {
  const router = express.Router();

  router.get("/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: {
        nodeVersion: process.version,
        platform: process.platform,
        tempDir: constants.TEMP_DIR,
      },
    });
  });

  return router;
}

module.exports = createHealthRouter;
