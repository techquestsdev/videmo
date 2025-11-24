/**
 * Environment Variable Validation
 */

const requiredEnvVars = [
  "NEXT_API_HOST",
  "ELECTRON_HOST",
  "BUCKET_NAME",
  "AWS_ENDPOINT",
  "AWS_REGION",
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "MISTRAL_API",
  "MISTRAL_API_KEY",
];

/**
 * Validate that all required environment variables are set
 * @throws {Error} If any required variables are missing
 */
function validateEnv() {
  const missingVars = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  );

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(", ")}`
    );
  }
}

module.exports = { validateEnv };
