/**
 * Transcription Service
 * Handles video transcription using Faster Whisper
 */

const axios = require("axios");
const FormData = require("form-data");
const fsSync = require("fs");
const { constants } = require("../config");

class TranscriptionService {
  /**
   * Transcribe video using Faster Whisper
   * @param {string} filepath - Path to video file
   * @returns {Promise<string>} Transcription text
   */
  async transcribeVideo(filepath) {
    const form = new FormData();
    form.append("file", fsSync.createReadStream(filepath));
    form.append("model", "Systran/faster-distil-whisper-large-v3");
    form.append("response_format", "srt");

    const response = await axios.post(
      `${constants.WHISPER_SERVER}/v1/audio/transcriptions`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          Authorization: "Bearer cant-be-empty",
        },
      }
    );

    return response.data;
  }

  /**
   * Check if file is within transcription size limit
   * @param {number} fileSize - File size in bytes
   * @returns {boolean} True if within limit
   */
  isWithinSizeLimit(fileSize) {
    return fileSize < constants.MAX_TRANSCRIPTION_SIZE;
  }
}

module.exports = TranscriptionService;
