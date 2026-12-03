# PulseChat — Real-Time Chat Application

A modern, responsive, room-based real-time chat application built with **React**, **Tailwind CSS**, **Socket.IO**, **Express**, and **Node.js**.

---

## Features

### Frontend (`frontend/`)
- **Modern Three-Panel Layout:** Desktop sidebar (`300px`), flexible conversation area, and collapsible active-users panel; separate mobile navigation between Sidebar and Chat view.
- **Light & Dark Mode:** CSS variable-driven theming (`#4F46E5` / `#6366F1` primary palette) with `Inter` typography and `lucide-react` icons.
- **Rich Messaging UX:** Sent/received bubbles, sender initials avatars, timestamps, date separators, admin join/leave notifications, auto-scroll, quick emoji picker, and in-room message search.
- **Multi-User Testing:** Built-in **"Add Person (New Tab)"** button in the People panel that opens a new tab with the current room pre-filled.

### Backend (`backend/`)
- **Room-Based Messaging:** Real-time Socket.IO events (`join`, `sendMessage`, `message`, `roomData`, `disconnect`).
- **Unique Room Usernames:** Enforces unique usernames (trimmed and lowercased) per room; duplicate names return `"Username is taken"`.
- **System Notifications & User Lists:** Emits admin welcome/join/leave notices and broadcasts updated room participant lists.
- **Health Check Endpoint:** `GET /` responds with `"server is up and running"`.
- **Session-Only State:** In-memory state during active socket connections with no database persistence.

---

## Project Structure

```text
Chat-Application/
├── backend/                  # Node.js / Express / Socket.IO server
│   ├── index.js              # HTTP server and Socket.IO event handlers
│   ├── router.js             # Express health-check router
│   ├── users.js              # In-memory room & user state helpers
│   ├── package.json
│   └── package-lock.json
├── frontend/                 # React + Tailwind CSS client
│   ├── public/               # Static HTML, manifest, and icons
│   ├── src/
│   │   ├── components/       # Join, Chat, Sidebar, ChatHeader, MessageArea, MessageInput, UserPanel
│   │   ├── context/          # Light/Dark theme provider
│   │   ├── styles/           # Tailwind input & generated CSS with theme variables
│   │   └── utils/            # Time, date, and avatar formatters
│   ├── tailwind.config.js
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

---

## Setup & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) and `npm`

### 1. Start the Backend Server
```powershell
cd backend
npm install
npm start
```
The server listens on `process.env.PORT` or defaults to port `5000` (`http://localhost:5000`).

### 2. Start the Frontend Client
In a separate terminal:
```powershell
cd frontend
npm install
npm start
```
The React development server will start on `http://localhost:3000`.

---

## Author

**Dheeraj Kumar**
- GitHub: [@DheerajKumar6647](https://github.com/DheerajKumar6647)
- Email: [connecttodheerajkumar@gmail.com](mailto:connecttodheerajkumar@gmail.com)
- Repository: [Chat-Application](https://github.com/DheerajKumar6647/Chat-Application)
