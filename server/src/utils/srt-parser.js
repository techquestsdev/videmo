/**
 * SRT Parser Utility
 * Parses SRT subtitle format and extracts text
 */

/**
 * Parse SRT format and extract plain text
 * @param {string} srtContent - SRT formatted text
 * @returns {string} Plain text without timestamps, formatted with sentence breaks
 */
function parseSrtToText(srtContent) {
  if (!srtContent || typeof srtContent !== "string") {
    return "";
  }

  // Split by double newlines to get subtitle blocks
  const blocks = srtContent.trim().split(/\n\n+/);

  const textLines = blocks
    .map((block) => {
      // Split each block into lines
      const lines = block.trim().split("\n");

      // Skip if less than 3 lines (need: number, timestamp, text)
      if (lines.length < 3) {
        return null;
      }

      // First line is the number (skip)
      // Second line is the timestamp (skip)
      // Remaining lines are the actual text
      return lines.slice(2).join(" ").trim();
    })
    .filter((text) => text !== null && text.length > 0);

  // Join with spaces and clean up
  let fullText = textLines.join(" ").replace(/\s+/g, " ").trim();

  // Add line breaks after sentence-ending punctuation for readability
  // This makes long transcripts easier to read
  fullText = fullText
    .replace(/([.!?])\s+/g, "$1\n\n") // Double line break after sentences
    .replace(/,\s+/g, ", "); // Keep commas with single space

  return fullText;
}

/**
 * Validate if content is in SRT format
 * @param {string} content - Content to validate
 * @returns {boolean} True if valid SRT format
 */
function isSrtFormat(content) {
  if (!content || typeof content !== "string") {
    return false;
  }

  // Check for SRT pattern: number followed by timestamp
  const srtPattern =
    /^\d+\s*\n\d{2}:\d{2}:\d{2},\d{3}\s*-->\s*\d{2}:\d{2}:\d{2},\d{3}/m;
  return srtPattern.test(content);
}

module.exports = {
  parseSrtToText,
  isSrtFormat,
};
