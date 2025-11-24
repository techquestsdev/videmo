/**
 * Videmo Server
 * Main entry point for the application
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

// Configuration
const { validateEnv, createS3Client, constants } = require("./src/config");

// Middleware
const logger = require("./src/middleware/logger");
const {
  notFoundHandler,
  errorHandler,
} = require("./src/middleware/errorHandler");

// Routes
const createUploadRouter = require("./src/routes/upload.routes");
const createHealthRouter = require("./src/routes/health.routes");

// Sockets
const setupVideoSocket = require("./src/sockets/video.socket");

// Services
const StorageService = require("./src/services/storage.service");
const ApiService = require("./src/services/api.service");
const TranscriptionService = require("./src/services/transcription.service");
const AiService = require("./src/services/ai.service");
const VideoProcessingService = require("./src/services/video-processing.service");

// ============================================================================
// Validate Environment
// ============================================================================

try {
  validateEnv();
  console.log("✅ Environment variables validated");
} catch (error) {
  console.error("❌", error.message);
  process.exit(1);
}

// ============================================================================
// Initialize Services
// ============================================================================

const s3Client = createS3Client();
const storageService = new StorageService(s3Client);
const apiService = new ApiService();
const transcriptionService = new TranscriptionService();
const aiService = new AiService();
const videoProcessingService = new VideoProcessingService(
  storageService,
  apiService,
  transcriptionService,
  aiService
);

const services = {
  storageService,
  apiService,
  transcriptionService,
  aiService,
  videoProcessingService,
};

// ============================================================================
// Initialize Express App
// ============================================================================

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use("/api", createUploadRouter(services));
app.use("/", createHealthRouter());

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

// ============================================================================
// Initialize Socket.io
// ============================================================================

const io = new Server(server, {
  cors: {
    origin: constants.ELECTRON_HOST,
    methods: ["GET", "POST"],
  },
});

setupVideoSocket(io, services);

// ============================================================================
// Start Server
// ============================================================================

server.listen(constants.PORT, () => {
  console.log("=".repeat(60));
  console.log("🚀 Videmo Server");
  console.log("=".repeat(60));
  console.log(`📡 Server running on port ${constants.PORT}`);
  console.log(`🌐 Health check: http://localhost:${constants.PORT}/health`);
  console.log(
    `📤 Upload endpoint: http://localhost:${constants.PORT}/api/upload`
  );
  console.log(`🔌 Socket.io enabled for: ${constants.ELECTRON_HOST}`);
  console.log(`☁️  S3 Endpoint: ${constants.AWS_ENDPOINT}`);
  console.log(`🪣 Bucket: ${constants.BUCKET_NAME}`);
  console.log(`🎤 Whisper Server: ${constants.WHISPER_SERVER}`);
  console.log(`🤖 Mistral API: ${constants.MISTRAL_API}`);
  console.log("=".repeat(60));
});

// ============================================================================
// Graceful Shutdown
// ============================================================================

function gracefulShutdown(signal) {
  console.log(`\n🛑 ${signal} signal received: closing server`);
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));
