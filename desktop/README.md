# Videmo Desktop

Cross-platform Electron desktop application for screen and camera recording with automatic upload to the Videmo platform.

## Features

- **Multi-Mode Recording** - Screen only, camera only, or picture-in-picture mode
- **Real-Time Upload** - Automatic upload with live progress tracking via WebSockets
- **Audio Capture** - System audio and microphone support
- **Clean UI** - Modern interface with camera/screen preview
- **Authentication** - Clerk-powered sign-in integration
- **Cross-Platform** - Built with Electron for macOS, Windows, and Linux

## Tech Stack

- [Electron](https://www.electronjs.org/) - Cross-platform desktop framework
- [Vite](https://vitejs.dev/) - Fast build tool and dev server
- [React](https://react.dev/) 19 - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling
- [Radix UI](https://www.radix-ui.com/) - Accessible components
- [Clerk](https://clerk.com/) - Authentication
- [TanStack Query](https://tanstack.com/query) - Data fetching
- [Zod](https://zod.dev/) - Schema validation
- [Socket.io](https://socket.io/) - Real-time communication

## Prerequisites

- Node.js >= 16.0.0
- pnpm >= 8.0.0
- Running Videmo backend server (see [main README](../README.md))
- Running Videmo web app (for authentication and API)

## Installation

### 1. Install Dependencies

```bash
cd desktop
pnpm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Clerk Authentication
# Get this from your Clerk dashboard (same as web app)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...

# API Endpoints
# Web app API endpoint
VITE_HOST_URL=http://localhost:3000/api

# Backend server WebSocket endpoint
VITE_SOCKET_URL=http://localhost:5000/

# Desktop app URL (Vite dev server)
VITE_APP_URL=http://localhost:5173
```

## Development

### Run Development Server

```bash
pnpm dev
```

This starts Vite dev server at `http://localhost:5173` and launches the Electron app.

### Build for Production

Build for all platforms:

```bash
pnpm build
```

Build for specific platform:

```bash
# macOS
pnpm build --mac

# Windows
pnpm build --win

# Linux
pnpm build --linux
```

Built applications will be in the `dist/` directory.

## Usage

### Recording a Video

1. **Launch** - Start the Videmo desktop application
2. **Sign In** - Authenticate with your Clerk account
3. **Configure** - Select camera and microphone from settings
4. **Choose Mode** - Select recording mode:
   - **Screen Only** - Capture screen content
   - **Camera Only** - Record from webcam
   - **Picture-in-Picture** - Screen + camera overlay
5. **Record** - Click "Start Recording" to begin
6. **Stop** - Click "Stop Recording" when finished
7. **Upload** - Video automatically uploads with real-time progress
8. **Process** - Backend handles transcription and AI summary generation

### Multiple Windows

The app includes different window modes:

- **Main Window** (`index.html`) - Primary recording interface
- **Studio Window** (`studio.html`) - Advanced recording settings
- **Webcam Window** (`webcam.html`) - Dedicated camera view

## Project Structure

```txt
desktop/
├── electron/              # Electron main process
│   ├── main.ts           # Main entry point
│   └── preload.ts        # Preload script for IPC
├── src/                  # React application
│   ├── components/       # UI components
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Layout components
│   └── lib/             # Utilities and helpers
├── public/              # Static assets
├── dist-electron/       # Built Electron code
└── vite.config.ts       # Vite configuration
```

## Troubleshooting

### Authentication Issues

- Ensure `VITE_CLERK_PUBLISHABLE_KEY` matches your web app
- Check that web app is running on configured `VITE_HOST_URL`

### Upload Failures

- Verify backend server is running on `VITE_SOCKET_URL`
- Check network connectivity
- Ensure MinIO/S3 storage is accessible

### Recording Issues

- Grant screen recording permissions in system settings
- Check camera/microphone permissions
- Verify audio/video devices are properly connected

## License

GNU General Public License v3.0 - See [LICENSE](../LICENSE) for details.
