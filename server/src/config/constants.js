/**
 * Application Constants
 */

module.exports = {
  // Server configuration
  PORT: process.env.PORT || 5000,

  // File handling
  MAX_TRANSCRIPTION_SIZE: 1024 * 1024 * 1024, // 1GB
  TEMP_DIR: process.env.TEMP_DIR || "/tmp",
  MAX_UPLOAD_SIZE: "2gb",

  // API endpoints
  NEXT_API_HOST: process.env.NEXT_API_HOST,
  ELECTRON_HOST: process.env.ELECTRON_HOST,

  // Storage
  BUCKET_NAME: process.env.BUCKET_NAME,
  AWS_ENDPOINT: process.env.AWS_ENDPOINT,
  AWS_REGION: process.env.AWS_REGION,

  // AI Services
  MISTRAL_API: process.env.MISTRAL_API,
  WHISPER_SERVER: "http://localhost:8000",

  // Content Types
  CONTENT_TYPES: {
    WEBM: "video/webm",
    MP4: "video/mp4",
  },
};
