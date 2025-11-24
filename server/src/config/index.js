/**
 * Configuration Module
 * Aggregates all configuration components
 */

const { validateEnv } = require("./env");
const { createS3Client } = require("./s3");
const constants = require("./constants");

module.exports = {
  validateEnv,
  createS3Client,
  constants,
};
