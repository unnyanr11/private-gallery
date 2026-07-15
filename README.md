# PrivateSync

PrivateSync is a personal, self-hosted photo backup and gallery application.
It consists of a Python FastAPI backend that runs on your personal computer (or server) and a React Native Expo mobile app that automatically backs up your media in the background.

## Features

- **Zero Cloud**: Your photos stay on your devices. No third-party servers.
- **Original Quality**: Files are uploaded exactly as they are. No compression, no EXIF stripping.
- **Background Sync**: The mobile app uses Expo Task Manager to sync photos in the background.
- **Deduplication**: SHA-256 hashing ensures files are never duplicated on the server.
- **Modern Gallery**: Browse your backed-up and local photos in a beautiful, fast interface using FlashList.

## Project Structure

- `/mobile` - React Native Expo Application (TypeScript)
- `/server` - Python FastAPI Server
- `/src` - React Web Dashboard (The UI currently visible in the preview!)

## Server Setup (Windows/Linux/Mac)

1. Ensure Python 3.10+ is installed.
2. Open a terminal and navigate to the `/server` directory.
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   python main.py
   ```
   The server will start on `http://0.0.0.0:8000`. 
5. Configure your Backup Directory by setting the `BACKUP_DIR` environment variable, or it defaults to `./backups`.

## Mobile App Setup

1. Ensure Node.js and Expo CLI are installed.
2. Navigate to the `/mobile` directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Expo bundler:
   ```bash
   npx expo start
   ```
5. Scan the QR code with the Expo Go app on your phone, or run on a local emulator.
6. Open the **Settings** tab in the app and set your Server Address (e.g., `http://192.168.1.100:8000`).

## Dashboard

The current preview window runs the **PrivateSync Dashboard** web interface. You can use this dashboard to monitor your server's storage, active uploads, and configure server settings. In a real deployment, this React app would be built and served statically by the FastAPI server.
