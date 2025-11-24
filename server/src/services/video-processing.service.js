/**
 * Video Processing Service
 * Orchestrates the complete video processing workflow
 */

const fs = require("fs").promises;
const { constants } = require("../config");
const { parseSrtToText } = require("../utils/srt-parser");

class VideoProcessingService {
  constructor(storageService, apiService, transcriptionService, aiService) {
    this.storageService = storageService;
    this.apiService = apiService;
    this.transcriptionService = transcriptionService;
    this.aiService = aiService;
  }

  /**
   * Process transcription for PRO users
   * @param {string} userId - User ID
   * @param {string} filepath - Path to video file
   * @param {string} filename - Video filename
   */
  async processTranscription(userId, filepath, filename) {
    try {
      const stats = await fs.stat(filepath);

      // Check if file size is within Whisper AI limitation
      if (!this.transcriptionService.isWithinSizeLimit(stats.size)) {
        console.log(
          `⚠️  File too large for transcription: ${stats.size} bytes (max: ${constants.MAX_TRANSCRIPTION_SIZE})`
        );
        return;
      }

      console.log("🎤 Starting transcription...");
      const srtTranscription = await this.transcriptionService.transcribeVideo(
        filepath
      );

      // Parse SRT to extract plain text for AI processing
      const plainTextTranscription = parseSrtToText(srtTranscription);
      console.log("📝 Extracted plain text from SRT");

      console.log("🤖 Generating title and summary...");
      const titleAndSummary = await this.aiService.generateTitleAndSummary(
        plainTextTranscription
      );

      console.log("💾 Saving transcription...");
      await this.apiService.saveTranscription(
        userId,
        filename,
        plainTextTranscription, // Plain text for display
        srtTranscription, // SRT format for captions/subtitles
        titleAndSummary
      );

      console.log("✅ Transcription completed successfully");
    } catch (error) {
      console.error("❌ Error during transcription:", error.message);
      throw error;
    }
  }
}

module.exports = VideoProcessingService;
