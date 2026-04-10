import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSocket } from '../context/SocketContext';

export default function JoinPage({ role, onJoinSuccess, onBack }) {
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { createRoom, joinRoom, connected } = useSocket();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (role === 'student' && !roomId.trim()) {
      setError('Please enter the Room ID.');
      return;
    }
    if (!connected) {
      setError('Not connected to server. Please wait or refresh.');
      return;
    }

    setLoading(true);
    try {
      if (role === 'faculty') {
        const result = await createRoom(name.trim());
        if (result.success) {
          onJoinSuccess();
        } else {
          setError(result.error || 'Failed to create room.');
        }
      } else {
        const result = await joinRoom(roomId.trim().toUpperCase(), name.trim());
        if (result.success) {
          onJoinSuccess();
        } else {
          setError(result.error || 'Failed to join room.');
        }
      }
    } catch {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-2xl p-8 w-full max-w-md relative z-10"
      >
        {/* Back Button */}
        <button
          onClick={onBack}
          className="text-muted hover:text-white transition-colors duration-200 mb-8 flex items-center gap-2 text-sm group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        {/* Icon + Title */}
        <div className="text-4xl mb-4">{role === 'faculty' ? '👨‍🏫' : '🎓'}</div>
        <h2 className="text-2xl font-bold text-white mb-1">
          {role === 'faculty' ? 'Create a Room' : 'Join a Room'}
        </h2>
        <p className="text-muted text-sm mb-8 leading-relaxed">
          {role === 'faculty'
            ? 'Set up your classroom session and share the Room ID with students.'
            : 'Enter the Room ID shared by your faculty to join the session.'}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm text-muted mb-2 block font-medium">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/40 focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-200"
              autoFocus
              maxLength={30}
            />
          </div>

          {role === 'student' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <label className="text-sm text-muted mb-2 block font-medium">Room ID</label>
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                placeholder="e.g. ABC123"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/40 focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-200 font-mono tracking-[0.25em] text-center text-lg"
                maxLength={6}
              />
            </motion.div>
          )}

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-danger/10 border border-danger/20 rounded-xl px-4 py-3 text-danger text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              {error}
            </motion.div>
          )}

          {/* Connection status */}
          {!connected && (
            <div className="flex items-center gap-2 text-xs text-warning">
              <div className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" />
              Connecting to server...
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !connected}
            className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed glow-sm hover:glow"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                {role === 'faculty' ? 'Creating Room...' : 'Joining Room...'}
              </span>
            ) : (
              role === 'faculty' ? '✦ Create Room' : '→ Join Room'
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
