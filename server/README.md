# Videmo Server

Express.js server that handles video uploads, processing, and transcription for the Videmo application.

## Features

- **Web Upload Endpoint**: Direct video uploads via HTTP POST
- **Socket.io Integration**: Real-time streaming from Electron desktop app
- **S3/MinIO Storage**: Cloud storage integration
- **Automatic Transcription**: Using Faster Whisper for PRO users
- **AI-Powered Summaries**: Mistral AI generates titles and summaries
- **Graceful Error Handling**: Comprehensive error handling and logging

## Prerequisites

- Node.js 16+ and pnpm
- Docker and Docker Compose (for MinIO and Whisper)
- Mistral AI API key (for PRO features)

## Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` and set your credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
TEMP_DIR=/tmp

# Main API Configuration
NEXT_API_HOST=http://localhost:3000/api
ELECTRON_HOST=http://localhost:5173

# S3/MinIO Configuration
BUCKET_NAME=videmo
AWS_ENDPOINT=http://localhost:9000
AWS_REGION=local
AWS_ACCESS_KEY_ID=local
AWS_SECRET_ACCESS_KEY=locallocal

# Mistral AI Configuration (for title and summary generation)
MISTRAL_API=https://api.mistral.ai
MISTRAL_API_KEY=your-mistral-api-key-here

# Whisper Server Configuration (runs locally via docker-compose)
# The server automatically uses http://localhost:8000 for transcription
```

### 3. Start Required Services

Start MinIO (storage) and Whisper (transcription) services:

```bash
docker-compose up -d
```

This will start:

- **MinIO** on ports 9000 (API) and 9001 (Console)
- **Faster Whisper Server** on port 8000

### 4. Create MinIO Bucket

Access MinIO console at <http://localhost:9001> and login with:

- Username: `local`
- Password: `locallocal`

Create a bucket named `videmo` and set it to public access.

Alternatively, uncomment the `createbuckets` service in `docker-compose.yaml` to auto-create the bucket.

## Running the Server

### Development Mode (with auto-reload)

```bash
pnpm dev
```

### Production Mode

```bash
pnpm start
```

## API Endpoints

### Health Check

```bash
GET /health
```

Returns server status and configuration info.

### Upload Video

```bash
POST /api/upload?userId={userId}&filename={filename}
Content-Type: video/mp4 (or video/webm)

[Binary video data]
```

**Response:**

```json
{
  "status": 200,
  "message": "Video uploaded successfully",
  "plan": "PRO"
}
```

## Socket.io Events

### Client → Server

#### `video-chunks`

Send video chunks for streaming upload.

```javascript
socket.emit('video-chunks', {
  filename: 'video.webm',
  chunks: Buffer
});
```

#### `process-video`

Process complete video after all chunks are sent.

```javascript
socket.emit('process-video', {
  userId: 'user-id',
  filename: 'video.webm'
});
```

### Server → Client

#### `processing-complete`

Video processing finished successfully.

```javascript
socket.on('processing-complete', (data) => {
  console.log(data.message);
});
```

#### `transcription-error`

Transcription failed (PRO users only).

```javascript
socket.on('transcription-error', (data) => {
  console.error(data.message);
});
```

#### `error`

General error occurred.

```javascript
socket.on('error', (data) => {
  console.error(data.message);
});
```

## Architecture

### Video Processing Flow

1. **Upload**: Video is received via HTTP POST or Socket.io
2. **Storage**: File is temporarily saved to `/tmp`
3. **Processing Notification**: Main API is notified that processing started
4. **S3 Upload**: Video is uploaded to MinIO/S3
5. **Transcription** (PRO only):
   - Video is transcribed using Faster Whisper
   - Mistral AI generates title and summary
   - Results are sent to main API
6. **Completion**: Main API is notified, temp files are cleaned up

### Helper Functions

- `uploadToS3()` - Upload file to S3/MinIO
- `startProcessing()` - Notify API processing started
- `completeProcessing()` - Notify API processing completed
- `transcribeVideo()` - Transcribe using Faster Whisper
- `generateTitleAndSummary()` - Generate AI summary
- `saveTranscription()` - Save transcription to API
- `processTranscription()` - Full transcription workflow
- `cleanupTempFile()` - Delete temporary files

## Configuration

### File Size Limits

- **Upload limit**: 2GB per video
- **Transcription limit**: 25MB (Whisper AI limitation)

## Troubleshooting

### MinIO Connection Issues

Ensure MinIO is running:

```bash
docker-compose ps
```

Access MinIO console at <http://localhost:9001>

### Whisper Transcription Fails

Check if Whisper service is running:

```bash
curl http://localhost:8000/health
```

Restart the service:

```bash
docker-compose restart local-whisper-service
```

### Missing Environment Variables

The server will exit with an error listing missing variables. Ensure all required variables are set in `.env`.

## Development

### Adding New Endpoints

Add routes after the middleware section and before Socket.io handlers:

```javascript
app.post("/api/new-endpoint", async (req, res) => {
  // Your logic here
});
```

### Modifying Transcription Logic

Edit the `processTranscription()` helper function to customize the transcription workflow.

## License

GNU General Public License v3.0 - See [LICENSE](../LICENSE) for details.
