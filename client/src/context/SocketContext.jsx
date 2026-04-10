import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

export function SocketProvider({ children }) {
  const [room, setRoom] = useState(null);
  const [connected, setConnected] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    newSocket.on('connect', () => {
      console.log('✦ Connected to server');
      setConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('✦ Disconnected from server');
      setConnected(false);
    });

    newSocket.on('room-update', (updatedRoom) => {
      setRoom(updatedRoom);
    });

    socketRef.current = newSocket;

    return () => {
      newSocket.close();
    };
  }, []);

  const createRoom = useCallback(
    (facultyName) => {
      return new Promise((resolve) => {
        const socket = socketRef.current;
        if (!socket || !socket.connected) {
          resolve({ success: false, error: 'Not connected to server. Please refresh.' });
          return;
        }
        socket.emit('create-room', { facultyName }, (response) => {
          if (response.success) {
            setRoom(response.room);
            setUserName(facultyName);
            setUserRole('faculty');
          }
          resolve(response);
        });
      });
    },
    []
  );

  const joinRoom = useCallback(
    (roomId, studentName) => {
      return new Promise((resolve) => {
        const socket = socketRef.current;
        if (!socket || !socket.connected) {
          resolve({ success: false, error: 'Not connected to server. Please refresh.' });
          return;
        }
        socket.emit('join-room', { roomId, studentName }, (response) => {
          if (response.success) {
            setRoom(response.room);
            setUserName(studentName);
            setUserRole('student');
          }
          resolve(response);
        });
      });
    },
    []
  );

  const postDoubt = useCallback((text) => {
    socketRef.current?.emit('post-doubt', { text });
  }, []);

  const markAnswered = useCallback((doubtId) => {
    socketRef.current?.emit('mark-answered', { doubtId });
  }, []);

  const markImportant = useCallback((doubtId) => {
    socketRef.current?.emit('mark-important', { doubtId });
  }, []);

  const deleteDoubt = useCallback((doubtId) => {
    socketRef.current?.emit('delete-doubt', { doubtId });
  }, []);

  const respondToDoubt = useCallback((doubtId, response) => {
    socketRef.current?.emit('respond-doubt', { doubtId, response });
  }, []);

  return (
    <SocketContext.Provider
      value={{
        room,
        connected,
        userName,
        userRole,
        createRoom,
        joinRoom,
        postDoubt,
        markAnswered,
        markImportant,
        deleteDoubt,
        respondToDoubt,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
}
