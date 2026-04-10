# 💬 Doubt Tracker — Real-Time Classroom Q&A

A real-time classroom doubt management platform where students can post doubts during class,
and faculty can view, manage, and respond to them instantly.

---

## ✨ Features

- **Room-based system** — Faculty creates a room, students join via Room ID
- **Real-time updates** — All doubts sync instantly via Socket.io
- **Role-based UI** — Separate dashboards for Student and Faculty
- **Faculty dashboard** — Mark doubts as Answered/Important, respond inline, delete
- **Student dashboard** — Post doubts, see live status updates and faculty responses
- **Premium dark UI** — Glassmorphism, purple gradients, smooth animations

---

## 🛠 Tech Stack

| Layer     | Technology                     |
|-----------|--------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS 4 |
| Animation | Framer Motion                  |
| Backend   | Node.js, Express               |
| Realtime  | Socket.io                      |
| Storage   | In-memory (no DB needed)       |

---

## 📂 Project Structure

```
doubt-tracker/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx     # Sticky room header
│   │   │   └── DoubtCard.jsx  # Individual doubt display
│   │   ├── context/
│   │   │   └── SocketContext.jsx  # Socket.io connection + state
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx      # Role selection
│   │   │   ├── JoinPage.jsx         # Name + Room ID entry
│   │   │   ├── StudentDashboard.jsx # Student view
│   │   │   └── FacultyDashboard.jsx # Faculty management view
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css          # Design system + theme
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                    # Node.js backend
│   ├── index.js               # Express + Socket.io server
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later

### 1. Clone / Navigate

```bash
cd doubt-tracker
```

### 2. Install & Start the Server

```bash
cd server
npm install
npm run dev
```

The server will start on `http://localhost:3001`.

### 3. Install & Start the Client

Open a **new terminal**:

```bash
cd client
npm install
npm run dev
```

The client will start on `http://localhost:5173`.

### 4. Use the App

1. Open `http://localhost:5173` in your browser
2. Click **"Join as Faculty"** → enter your name → click **Create Room**
3. Copy the **Room ID** shown on the dashboard
4. Open another browser tab → go to `http://localhost:5173`
5. Click **"Join as Student"** → enter your name + the Room ID → click **Join Room**
6. Post doubts from the student tab — they appear in real-time on the faculty dashboard!

---

## ⚙️ Environment Variables

| Variable           | Default                  | Description              |
|--------------------|--------------------------|--------------------------|
| `PORT`             | `3001`                   | Server port              |
| `VITE_SOCKET_URL`  | `http://localhost:3001`  | Socket.io server URL     |

To override, create a `.env` file in the respective directory:

**server/.env**
```
PORT=3001
```

**client/.env**
```
VITE_SOCKET_URL=http://localhost:3001
```

---

## 📡 API Endpoints

| Method | Path                   | Description             |
|--------|------------------------|-------------------------|
| GET    | `/api/health`          | Server health check     |
| GET    | `/api/rooms/:id/check` | Check if a room exists  |

---

## 🔌 Socket Events

| Event            | Direction        | Description                  |
|------------------|------------------|------------------------------|
| `create-room`    | Client → Server  | Faculty creates a new room   |
| `join-room`      | Client → Server  | Student joins a room         |
| `post-doubt`     | Client → Server  | Student posts a new doubt    |
| `mark-answered`  | Client → Server  | Faculty toggles answered     |
| `mark-important` | Client → Server  | Faculty toggles important    |
| `delete-doubt`   | Client → Server  | Faculty deletes a doubt      |
| `respond-doubt`  | Client → Server  | Faculty responds to a doubt  |
| `room-update`    | Server → Client  | Broadcast updated room state |

---

## 🎨 Design System

- **Background:** `#0D0D0D`
- **Surface:** `#1A1A2E`
- **Primary:** `#7C3AED` (Purple)
- **Accent:** `#A78BFA`
- **Success:** `#10B981`
- **Warning:** `#F59E0B`
- **Danger:** `#EF4444`
- **Font:** Inter (Google Fonts)

---

## 📝 License

MIT
