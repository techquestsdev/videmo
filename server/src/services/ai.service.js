/**
 * AI Service
 * Handles AI operations using Mistral
 */

const axios = require("axios");
const { constants } = require("../config");

class AiService {
  /**
   * Generate title and summary using Mistral AI
   * @param {string} transcription - Video transcription text
   * @returns {Promise<string>} JSON string with title and summary
   */
  async generateTitleAndSummary(transcription) {
    const response = await axios.post(
      `${constants.MISTRAL_API}/v1/chat/completions`,
      {
        model: "mistral-small-latest",
        messages: [
          {
            role: "system",
            content:
              'You are going to generate a title and a summary in JSON format: {"title": "...", "summary": "..."}.',
          },
          {
            role: "user",
            content: transcription,
          },
        ],
        max_tokens: 500,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
        },
      }
    );

    return response.data.choices[0].message.content;
  }
}

module.exports = AiService;
