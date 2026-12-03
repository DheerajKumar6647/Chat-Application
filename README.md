# Chat Application

A real-time room-based chat application using **Socket.IO**, **Express**, **Node.js**, and **React**.

> **Note:** This repository is initialized from an existing upstream project template for further development. Currently, the backend (`server/`) and Create React App `public/` assets are present, while the React client `src/` directory is not included and must be added or restored before building or starting the frontend.

---

## Project Structure

```text
Chat-Application/
├── public/                 # Static HTML, manifest, and icons for the React client
├── server/                 # Node.js / Express / Socket.IO backend
│   ├── index.js            # HTTP server and Socket.IO event handlers
│   ├── router.js           # Express router (health-check route)
│   ├── users.js            # In-memory room & user state helpers
│   ├── package.json        # Server manifest and scripts
│   └── package-lock.json
├── package.json            # Frontend (Create React App) dependencies and scripts
├── package-lock.json
└── .gitignore
```

---

## Features (Backend Implemented in `server/`)

- **Room-Based Messaging:** Users join named rooms and exchange messages in real time via Socket.IO events (`join`, `sendMessage`, `message`, `disconnect`).
- **Unique Room Usernames:** Enforces unique usernames (trimmed and lowercased) per room; duplicate names in the same room return a `"Username is taken"` error.
- **System Notifications & User Lists:** Emits admin welcome/join/leave notices and broadcasts updated room participant lists (`roomData`).
- **Health Check Endpoint:** `GET /` responds with `"server is up and running"`.
- **Session-Only State:** Users and messages are kept in memory during active socket connections with no database persistence.

---

## Dependencies

### Backend (`server/package.json`)
- `express` (`^4.17.1`)
- `socket.io` (`^2.3.0`)
- `cors` (`^2.8.5`)
- `nodemon` (`^2.0.5`, dev dependency)

### Frontend (`package.json`)
- `react`, `react-dom`, `react-scripts`
- `react-router`, `react-router-dom`
- `socket.io-client`
- `query-string`, `react-emoji`, `react-scroll-to-bottom`

---

## Setup & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) and `npm`

### 1. Run the Backend Server
```bash
cd server
npm install
npm start
```
For auto-reload during development:
```bash
npm run dev
```
The server listens on `process.env.PORT` or defaults to port `5000`.

### 2. Frontend Client
Once the React `src/` source files are present:
```bash
npm install
npm start
```
The React development server will start on `http://localhost:3000`.
