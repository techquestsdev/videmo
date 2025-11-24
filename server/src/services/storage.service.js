/**
 * Storage Service
 * Handles S3/MinIO operations
 */

const { PutObjectCommand } = require("@aws-sdk/client-s3");
const { constants } = require("../config");

class StorageService {
  constructor(s3Client) {
    this.s3Client = s3Client;
  }

  /**
   * Upload file to S3/MinIO
   * @param {string} filename - Name of the file
   * @param {Buffer} fileBuffer - File content
   * @param {string} contentType - MIME type
   * @returns {Promise<Object>} Upload result
   */
  async uploadFile(
    filename,
    fileBuffer,
    contentType = constants.CONTENT_TYPES.WEBM
  ) {
    const command = new PutObjectCommand({
      Bucket: constants.BUCKET_NAME,
      Key: filename,
      Body: fileBuffer,
      ContentType: contentType,
    });

    const result = await this.s3Client.send(command);

    if (result.$metadata.httpStatusCode !== 200) {
      throw new Error(
        `S3 upload failed with status ${result.$metadata.httpStatusCode}`
      );
    }

    return result;
  }
}

module.exports = StorageService;
