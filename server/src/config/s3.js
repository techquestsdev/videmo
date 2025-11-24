/**
 * S3 Client Configuration
 */

const { S3Client } = require("@aws-sdk/client-s3");

/**
 * Initialize and return S3 client
 * @returns {S3Client} Configured S3 client
 */
function createS3Client() {
  return new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
    endpoint: process.env.AWS_ENDPOINT,
    forcePathStyle: true,
  });
}

module.exports = { createS3Client };
