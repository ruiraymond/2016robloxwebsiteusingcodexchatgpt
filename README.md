# Roblox 2016 Clone (Self-Hosted)

A self-hosted web application inspired by the 2016 Roblox blue-and-white interface.

## Features
- 2016-style top navigation, sidebar, and games grid UI.
- Local login and registration simulation powered by Node.js + Express.
- User data stored locally in `data/users.json` (no external services).
- Placeholder avatar/game images in `public/assets/` so you can replace them with your own local files.

## Project Structure
- `server.js` - Express server and authentication API.
- `public/` - Frontend (HTML, CSS, JS, and placeholder assets).
- `data/users.json` - Local JSON database for users.

## Run Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open your browser at:
   ```
   http://localhost:3000
   ```

## Local API Endpoints
- `POST /api/register` with `{ "username": "...", "password": "..." }`
- `POST /api/login` with `{ "username": "...", "password": "..." }`
- `GET /api/users` for non-sensitive user list

## Swapping Assets
- Replace `public/assets/avatar-placeholder.svg` with your avatar image and update the path in `public/index.html` if needed.
- Replace `public/assets/game-placeholder-1.svg` (and others) with your own local game thumbnails.
