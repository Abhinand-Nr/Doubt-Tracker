<div align="center">
  <img src="./screenshots/landing.png" alt="Doubt Tracker Banner" width="100%" />

  <h1>Doubt Tracker</h1>
  <p><strong>Your doubts, answered in real-time — bridge the gap between students and faculty</strong></p>
  
  <p>
    <a href="https://doubt-tracker-one.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-Vercel-success?style=for-the-badge&logo=vercel" alt="Live Demo" /></a>
    <a href="https://render.com/"><img src="https://img.shields.io/badge/Status-Online-success?style=for-the-badge&logo=render" alt="Deployment Status" /></a>
  </p>
</div>

<br />

## Problem Statement

During high-stakes exam preparation or intensive coding bootcamps, the traditional digital communication gap between educators and learners becomes critical. Emails get lost in overflowing inboxes, forum posts go unnoticed for days, and standard chat messages quickly become disorganized during active lectures. Doubt Tracker is engineered to eliminate this friction by providing a premium, synchronous platform where students can seamlessly submit questions and faculty can efficiently triage, track, and resolve them in real-time.

## Key Features

- **Student Doubt Submission:** Frictionless interface for students to submit detailed technical and conceptual doubts instantly.
- **Faculty Answer Dashboard:** A centralized, live command center for educators to view incoming student queries.
- **Faculty Reply Interface:** Direct inline response capabilities allowing faculty to answer individual doubts clearly.
- **Doubt Categorization and Flagging:** Faculty can mark specific doubts as "Important," "Answered," or "Pending" to streamline the resolution workflow.
- **Real-Time Updates:** Powered by WebSockets, ensuring that every submission, status change, and response is broadcasted instantly to all active participants in the specific room without page refreshes.
- **Doubt History and Status:** Students can easily track the resolution status of their doubts in real-time alongside peer questions.
- **Filtering and Dashboard Views:** Segmented views allowing participants to filter doubts by pending or answered statuses.

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React (Vite) | High-performance, component-driven client architecture |
| **Styling** | Tailwind CSS v4 & Framer Motion | Modern utility-first styling and fluid micro-interactions |
| **Backend Runtime** | Node.js with Express | Scalable API serving and realtime connection handling |
| **Database** | In-Memory Stores | Ephemeral room and doubt state tracking for live sessions |
| **Realtime APIs** | Socket.io | Bi-directional, low-latency WebSocket communication |
| **Hosting (Client)** | Vercel | Global CDN deployment for static frontend assets |
| **Hosting (Server)** | Render | Persistent runtime environment for Node.js WebSocket backend |

## Architecture Diagram

```mermaid
graph TD
    subgraph Frontend - Vercel
    A[Student Submission Interface] -->|WebSocket| C(Socket.io Gateway)
    B[Faculty Dashboard] -->|WebSocket| C(Socket.io Gateway)
    end
    
    subgraph Backend - Render
    C --> D[Express Server Logic]
    D --> E[(In-Memory Room State)]
    end
    
    E -.->|Live Sync Broadcast| C
    C -.->|State Update| A
    C -.->|State Update| B
```

## Getting Started

### Prerequisites

You will need the following tools installed on your local machine:
- Node.js (v18 or higher)
- npm (Node Package Manager)
- Git

### Installation

Clone the repository and install dependencies for both the client and server.

```bash
git clone https://github.com/Abhinand-Nr/Doubt-Tracker.git
cd Doubt-Tracker

# Install Backend Dependencies
cd server
npm install

# Install Frontend Dependencies
cd ../client
npm install
```

### Environment Variables

Create a `.env` file in the `client` directory matching the configuration below:

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `VITE_SOCKET_URL` | The WebSocket endpoint for the backend | `http://localhost:3001` |

### Running Locally

You need to start both the backend server and the frontend client concurrently.

```bash
# Terminal 1 - Start the Backend Server
cd server
npm start 

# Terminal 2 - Start the Frontend Client
cd client
npm run dev
```

The application will be available at [Localhost:5173](http://localhost:5173).

## Screenshots

### Landing Page
<img src="./screenshots/landing.png" alt="Doubt Tracker Landing Page" width="100%" />
*The Doubt Tracker entry point guiding users to their designated roles.*

### Student Doubt Submission Form
<img src="./screenshots/student-submission.png" alt="Student Doubt Submission Form" width="100%" />
*Clean interface for students to securely join a room and submit real-time doubts.*

### Student Doubt History View
<img src="./screenshots/student-history.png" alt="Student Doubt History" width="100%" />
*Live feed of posted doubts, their assigned status, and faculty responses.*

### Faculty Dashboard
<img src="./screenshots/faculty-dashboard.png" alt="Faculty Dashboard" width="100%" />
*Centralized dashboard for tracking incoming questions.*

### Faculty Reply Interface
<img src="./screenshots/faculty-reply.png" alt="Faculty Reply Interface" width="100%" />
*Inline tools for educators to respond directly to student queries.*

### Faculty Marking tools
<img src="./screenshots/faculty-marking.png" alt="Faculty Marking Tools" width="100%" />
*Capabilities to mark doubts as Important or Answered.*

## Contributing

Contributions are essential to improving the technical foundation and feature set of Doubt Tracker. 

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/Optimization`)
3. Commit your Changes (`git commit -m 'Implement Optimization'`)
4. Push to the Branch (`git push origin feature/Optimization`)
5. Open a Pull Request

## License

Distributed under the MIT License. See the LICENSE file for more information.
