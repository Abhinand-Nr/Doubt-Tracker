const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

app.use(cors());
app.use(express.json());

// ─── In-Memory Storage ─────────────────────────────────────────────
const rooms = new Map();

// ─── REST Endpoints ────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', rooms: rooms.size });
});

app.get('/api/rooms/:id/check', (req, res) => {
  const room = rooms.get(req.params.id.toUpperCase());
  res.json({ exists: !!room });
});

// ─── Helper ────────────────────────────────────────────────────────
function generateRoomId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// ─── Socket.io ─────────────────────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`✦ Connected: ${socket.id}`);

  // ── Create Room (Faculty) ──────────────────────────────────────
  socket.on('create-room', ({ facultyName }, callback) => {
    let roomId = generateRoomId();
    // Ensure uniqueness
    while (rooms.has(roomId)) roomId = generateRoomId();

    const room = {
      id: roomId,
      faculty: { id: socket.id, name: facultyName },
      students: [],
      doubts: [],
      createdAt: new Date().toISOString(),
    };

    rooms.set(roomId, room);
    socket.join(roomId);
    socket.roomId = roomId;
    socket.role = 'faculty';
    socket.userName = facultyName;

    console.log(`✦ Room ${roomId} created by ${facultyName}`);
    callback({ success: true, roomId, room });
  });

  // ── Join Room (Student) ────────────────────────────────────────
  socket.on('join-room', ({ roomId, studentName }, callback) => {
    const normalizedId = roomId.toUpperCase();
    const room = rooms.get(normalizedId);

    if (!room) {
      callback({ success: false, error: 'Room not found. Check the Room ID and try again.' });
      return;
    }

    const student = { id: socket.id, name: studentName, joinedAt: new Date().toISOString() };
    room.students.push(student);

    socket.join(normalizedId);
    socket.roomId = normalizedId;
    socket.role = 'student';
    socket.userName = studentName;

    console.log(`✦ ${studentName} joined room ${normalizedId}`);
    io.to(normalizedId).emit('room-update', room);
    callback({ success: true, room });
  });

  // ── Post Doubt (Student) ───────────────────────────────────────
  socket.on('post-doubt', ({ text }) => {
    const room = rooms.get(socket.roomId);
    if (!room) return;

    const doubt = {
      id: uuidv4(),
      studentName: socket.userName || 'Anonymous',
      studentId: socket.id,
      text,
      status: 'pending',
      important: false,
      response: null,
      timestamp: new Date().toISOString(),
    };

    room.doubts.push(doubt);
    console.log(`✦ Doubt posted in ${socket.roomId} by ${socket.userName}`);
    io.to(socket.roomId).emit('room-update', room);
  });

  // ── Mark Answered (Faculty) ────────────────────────────────────
  socket.on('mark-answered', ({ doubtId }) => {
    const room = rooms.get(socket.roomId);
    if (!room || socket.role !== 'faculty') return;

    const doubt = room.doubts.find((d) => d.id === doubtId);
    if (doubt) {
      doubt.status = doubt.status === 'answered' ? 'pending' : 'answered';
      io.to(socket.roomId).emit('room-update', room);
    }
  });

  // ── Mark Important (Faculty) ───────────────────────────────────
  socket.on('mark-important', ({ doubtId }) => {
    const room = rooms.get(socket.roomId);
    if (!room || socket.role !== 'faculty') return;

    const doubt = room.doubts.find((d) => d.id === doubtId);
    if (doubt) {
      doubt.important = !doubt.important;
      io.to(socket.roomId).emit('room-update', room);
    }
  });

  // ── Delete Doubt (Faculty) ─────────────────────────────────────
  socket.on('delete-doubt', ({ doubtId }) => {
    const room = rooms.get(socket.roomId);
    if (!room || socket.role !== 'faculty') return;

    room.doubts = room.doubts.filter((d) => d.id !== doubtId);
    io.to(socket.roomId).emit('room-update', room);
  });

  // ── Respond to Doubt (Faculty) ─────────────────────────────────
  socket.on('respond-doubt', ({ doubtId, response }) => {
    const room = rooms.get(socket.roomId);
    if (!room || socket.role !== 'faculty') return;

    const doubt = room.doubts.find((d) => d.id === doubtId);
    if (doubt) {
      doubt.response = response;
      doubt.status = 'answered';
      io.to(socket.roomId).emit('room-update', room);
    }
  });

  // ── Disconnect ─────────────────────────────────────────────────
  socket.on('disconnect', () => {
    const room = rooms.get(socket.roomId);
    if (room) {
      if (socket.role === 'student') {
        room.students = room.students.filter((s) => s.id !== socket.id);
        io.to(socket.roomId).emit('room-update', room);
      }
      // If faculty disconnects and no students left, clean up room
      if (socket.role === 'faculty' && room.students.length === 0) {
        rooms.delete(socket.roomId);
        console.log(`✦ Room ${socket.roomId} cleaned up`);
      }
    }
    console.log(`✦ Disconnected: ${socket.id}`);
  });
});

// ─── Start Server ──────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`\n  ╔══════════════════════════════════════╗`);
  console.log(`  ║  Doubt Tracker Server                ║`);
  console.log(`  ║  Running on http://localhost:${PORT}    ║`);
  console.log(`  ╚══════════════════════════════════════╝\n`);
});
