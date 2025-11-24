/**
 * Video Socket Handlers
 * Handles Socket.io events for Electron app streaming
 */

const fs = require("fs").promises;
const fsSync = require("fs");
const { Readable } = require("stream");
const { constants } = require("../config");
const { cleanupTempFile } = require("../utils/cleanup");

// Store chunks per socket session
const socketSessions = new Map();

function setupVideoSocket(io, services) {
  const { storageService, apiService, videoProcessingService } = services;

  io.on("connection", (socket) => {
    console.log("🔌 New connection:", socket.id);

    // Initialize session for this socket
    socketSessions.set(socket.id, {
      startTime: Date.now(),
    });

    /**
     * Handle incoming video chunks from Electron app
     */
    socket.on("video-chunks", async (data) => {
      try {
        console.log("📦 Received video chunk");

        const session = socketSessions.get(socket.id);
        if (!session) {
          console.error("❌ Session not found for socket:", socket.id);
          return;
        }

        const filepath = `${constants.TEMP_DIR}/${data.filename}`;

        // Create a blob from ONLY the new chunk
        const videoBlob = new Blob([data.chunks], {
          type: "video/webm; codecs=vp9",
        });

        const buffer = Buffer.from(await videoBlob.arrayBuffer());

        // Append only the new chunk to the file
        await fs.appendFile(filepath, buffer);
        console.log("✅ Chunk saved");
      } catch (error) {
        console.error("❌ Error handling video chunks:", error.message);
        socket.emit("error", { message: "Failed to process video chunk" });
      }
    });

    /**
     * Process complete video from Electron app
     */
    socket.on("process-video", async (data) => {
      const tmpPath = `${constants.TEMP_DIR}/${data.filename}`;

      try {
        console.log("🎬 Processing video:", data.filename);

        const file = await fs.readFile(tmpPath);

        // Start processing notification
        const processing = await apiService.startProcessing(
          data.userId,
          data.filename
        );

        // Upload to S3/MinIO
        console.log("☁️  Uploading to S3/MinIO...");
        await storageService.uploadFile(
          data.filename,
          file,
          constants.CONTENT_TYPES.WEBM
        );
        console.log("✅ File uploaded to S3");

        // Handle transcription for PRO users (non-blocking)
        if (processing.plan === "PRO") {
          videoProcessingService
            .processTranscription(data.userId, tmpPath, data.filename)
            .catch((error) => {
              console.error("❌ Transcription failed:", error.message);
              socket.emit("transcription-error", { message: error.message });
            })
            .finally(() => {
              cleanupTempFile(tmpPath);
            });
        } else {
          await cleanupTempFile(tmpPath);
        }

        // Mark processing as complete
        await apiService.completeProcessing(data.userId, data.filename);

        socket.emit("processing-complete", {
          status: 200,
          message: "Video processed successfully",
          filename: data.filename,
        });

        console.log("✅ Video processing completed");
      } catch (error) {
        console.error("❌ Error processing video:", error.message);

        // Clean up temp file
        await cleanupTempFile(tmpPath);

        socket.emit("error", {
          message: "Failed to process video",
          details: error.message,
        });
      }
    });

    /**
     * Handle disconnection
     */
    socket.on("disconnect", () => {
      console.log("🔌 Disconnected:", socket.id);
      socketSessions.delete(socket.id);
    });

    /**
     * Handle errors
     */
    socket.on("error", (error) => {
      console.error("❌ Socket error:", error);
    });
  });
}

module.exports = setupVideoSocket;
