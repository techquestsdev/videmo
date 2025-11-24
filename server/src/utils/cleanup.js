/**
 * File Cleanup Utilities
 */

const fs = require("fs").promises;

/**
 * Clean up temporary file
 * @param {string} filepath - Path to file to delete
 */
async function cleanupTempFile(filepath) {
  try {
    await fs.unlink(filepath);
    console.log(`🗑️  Cleaned up temp file: ${filepath}`);
  } catch (error) {
    console.error(`⚠️  Failed to delete temp file ${filepath}:`, error.message);
  }
}

module.exports = { cleanupTempFile };
