/**
 * Upload Routes
 */

const express = require("express");
const fs = require("fs").promises;
const { constants } = require("../config");
const { cleanupTempFile } = require("../utils/cleanup");

function createUploadRouter(services) {
  const router = express.Router();
  const { storageService, apiService, videoProcessingService } = services;

  /**
   * Web upload endpoint for direct video uploads
   */
  router.post(
    "/upload",
    express.raw({ type: "video/*", limit: constants.MAX_UPLOAD_SIZE }),
    async (req, res) => {
      let tmpPath = null;

      try {
        const { userId, filename } = req.query;

        // Validate required parameters
        if (!userId || !filename) {
          return res.status(400).json({
            status: 400,
            message: "userId and filename are required",
          });
        }

        console.log(`📤 Processing web upload: ${filename} for user ${userId}`);

        // Save file temporarily
        tmpPath = `${constants.TEMP_DIR}/${filename}`;
        await fs.writeFile(tmpPath, req.body);

        // Start processing notification
        const processing = await apiService.startProcessing(userId, filename);

        // Upload to S3/MinIO
        const contentType =
          req.headers["content-type"] || constants.CONTENT_TYPES.MP4;
        console.log("☁️  Uploading to S3/MinIO...");
        await storageService.uploadFile(filename, req.body, contentType);
        console.log("✅ File uploaded to S3");

        // Handle transcription for PRO users (non-blocking)
        if (processing.plan === "PRO") {
          // Process transcription asynchronously to not block the response
          videoProcessingService
            .processTranscription(userId, tmpPath, filename)
            .catch((error) => {
              console.error("❌ Transcription failed:", error.message);
            })
            .finally(() => {
              cleanupTempFile(tmpPath);
            });
        } else {
          // Clean up immediately if not PRO
          await cleanupTempFile(tmpPath);
        }

        // Mark processing as complete
        await apiService.completeProcessing(userId, filename);

        res.json({
          status: 200,
          message: "Video uploaded successfully",
          plan: processing.plan,
        });
      } catch (error) {
        console.error("❌ Error in upload endpoint:", error);

        // Clean up temp file in case of error
        if (tmpPath) {
          await cleanupTempFile(tmpPath);
        }

        res.status(500).json({
          status: 500,
          message: error.message || "Internal server error",
        });
      }
    }
  );

  return router;
}

module.exports = createUploadRouter;
