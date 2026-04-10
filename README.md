<div align="center">
  <img src="./screenshots/landing.png" alt="Doubt Tracker Banner" width="100%" />

  <h1>💬 Doubt Tracker</h1>
  <p><strong>Your doubts, answered in real-time — bridge the gap between students and faculty</strong></p>
  
  <p>
    <a href="https://doubt-tracker-one.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-Vercel-success?style=for-the-badge&logo=vercel" alt="Live Demo" /></a>
    <a href="https://render.com/"><img src="https://img.shields.io/badge/Backend-Render-blue?style=for-the-badge&logo=render" alt="Backend" /></a>
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react" alt="React" /></a>
  </p>
</div>

<br />

## 🎯 Problem Statement

During high-stakes exam preparation or intensive coding bootcamps, the traditional digital communication gap between educators and learners becomes critical. Emails get lost, forum posts go unnoticed, and chat messages become disorganized. **Doubt Tracker** is engineered to eliminate this friction by providing a premium, synchronous platform where students can seamlessly ask questions and faculty can efficiently triage, track, and resolve them live. 

## ✨ Key Features

- 🎓 **Student Doubt Submission:** Frictionless interface for students (e.g., Abhinand Nair, Ravi Kumar) to submit detailed doubts instantly.
- 👨‍🏫 **Faculty Answer Dashboard:** A centralized command center for educators to view incoming doubts, categorize them, and respond.
- ⚡ **Real-Time Updates:** Powered by Socket.io, ensuring that every submission, status change, and response is broadcasted instantly to all participants in the room without refreshing.
- 🏷 **Doubt Categorization:** Faculty can tag doubts as "Important," "Answered," or "Pending" to streamline the resolution workflow.
- 🌙 **Premium Dark UI:** Beautiful, accessible, glassmorphism-inspired design crafted with Tailwind CSS v4 and Framer Motion.

## 🛠 Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Frontend** | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="20"/> React (Vite) <br/> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-plain.svg" width="20"/> Tailwind CSS v4 <br/> <img src="https://pagepro.co/blog/wp-content/uploads/2020/03/framer-motion.png" width="20"/> Framer Motion |
| **Backend** | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" width="20"/> Node.js <br/> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" width="20" style="filter: invert(1);"/> Express |
| **Realtime APIs** | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/socketio/socketio-original.svg" width="20" style="filter: invert(1);"/> Socket.io (WebSockets) |
| **Hosting** | <img src="https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png" width="20" style="filter: invert(1);"/> Vercel (Frontend) <br/> <img src="https://intellyx.com/wp-content/uploads/2019/08/Render-cloud-intellyx-BC-logo.png" width="20"/> Render (Backend) |

## 🏗 Architecture Diagram

```mermaid
graph TD
    subgraph Frontend - Vercel
    A[Student Interface] -->|WebSocket| C(Socket.io Gateway)
    B[Faculty Dashboard] -->|WebSocket| C(Socket.io Gateway)
    end
    
    subgraph Backend - Render.com
    C --> D[Express Server]
    D --> E[(In-Memory Room State)]
    end
    
    E -.->|Live Sync Broadcast| C
    C -.->|State Update| A
    C -.->|State Update| B
```

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Abhinand-Nr/Doubt-Tracker.git
cd Doubt-Tracker
```

### 2. Install Dependencies
You need to install dependencies for both the client and the server.
```bash
# Terminal 1 - Backend
cd server
npm install

# Terminal 2 - Frontend
cd client
npm install
```

### 3. Environment Setup
Create a `.env` file in the `client` directory:
```env
VITE_SOCKET_URL=http://localhost:3001
```

### 4. Run the Platform locally
```bash
# Terminal 1 - Start the WebSocket/Express Server
cd server
npm start # runs on port 3001

# Terminal 2 - Start the Vite Dev Server
cd client
npm run dev # runs on port 5173
```

## 📸 Screenshots

### Student Doubt Submission Interface
*Student "Abhinand Nair" submitting a conceptual React doubt, alongside incoming doubts from peers like "Ravi Kumar".*
<img src="./screenshots/student.png" alt="Student Interface" width="100%" />

### Faculty Answer Dashboard
*Faculty command center handling the live stream of doubts, marking them answered, and flagging important conceptual questions.*
<img src="./screenshots/faculty.png" alt="Faculty Dashboard" width="100%" />

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
