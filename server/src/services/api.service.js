/**
 * API Service
 * Handles communication with the main API
 */

const axios = require("axios");
const { constants } = require("../config");

class ApiService {
  /**
   * Notify the main API that video processing has started
   * @param {string} userId - User ID
   * @param {string} filename - Video filename
   * @returns {Promise<Object>} Processing data including user plan
   */
  async startProcessing(userId, filename) {
    const response = await axios.post(
      `${constants.NEXT_API_HOST}/recording/${userId}/processing`,
      { filename }
    );

    if (response.data.status !== 200) {
      throw new Error("Failed to start processing");
    }

    return response.data;
  }

  /**
   * Notify the main API that video processing is complete
   * @param {string} userId - User ID
   * @param {string} filename - Video filename
   * @returns {Promise<Object>} Completion response
   */
  async completeProcessing(userId, filename) {
    const response = await axios.post(
      `${constants.NEXT_API_HOST}/recording/${userId}/complete`,
      { filename }
    );

    if (response.data.status !== 200) {
      throw new Error("Failed to complete processing");
    }

    return response.data;
  }

  /**
   * Send transcription and summary to main API
   * @param {string} userId - User ID
   * @param {string} filename - Video filename
   * @param {string} transcription - Plain text transcription for display
   * @param {string} srt - SRT format for captions/subtitles
   * @param {string} titleAndSummary - JSON string with title and summary
   * @returns {Promise<Object>} Save response
   */
  async saveTranscription(
    userId,
    filename,
    transcription,
    srt,
    titleAndSummary
  ) {
    const response = await axios.post(
      `${constants.NEXT_API_HOST}/recording/${userId}/transcribe`,
      {
        filename,
        transcription,
        srt,
        content: titleAndSummary,
      }
    );

    if (response.data.status !== 200) {
      throw new Error("Failed to save transcription");
    }

    return response.data;
  }
}

module.exports = ApiService;
