import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '../context/SocketContext';
import Header from '../components/Header';
import DoubtCard from '../components/DoubtCard';

export default function FacultyDashboard() {
  const { room, userName, connected, markAnswered, markImportant, deleteDoubt, respondToDoubt } =
    useSocket();
  const [filter, setFilter] = useState('all');
  const [copied, setCopied] = useState(false);

  const doubts = room?.doubts || [];
  const pendingCount = doubts.filter((d) => d.status === 'pending').length;
  const answeredCount = doubts.filter((d) => d.status === 'answered').length;
  const importantCount = doubts.filter((d) => d.important).length;

  const filteredDoubts = doubts
    .filter((d) => {
      if (filter === 'pending') return d.status === 'pending';
      if (filter === 'answered') return d.status === 'answered';
      if (filter === 'important') return d.important;
      return true;
    })
    .sort((a, b) => {
      // Important doubts first, then newest first
      if (a.important !== b.important) return b.important - a.important;
      return new Date(b.timestamp) - new Date(a.timestamp);
    });

  const handleCopyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(room?.id || '');
    } catch {
      const inp = document.createElement('input');
      inp.value = room?.id || '';
      document.body.appendChild(inp);
      inp.select();
      document.execCommand('copy');
      document.body.removeChild(inp);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-base">
      <Header
        roomId={room?.id}
        userName={userName}
        role="faculty"
        studentCount={room?.students?.length || 0}
        connected={connected}
      />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* ── Stats Bar ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8"
        >
          {[
            { label: 'Total Doubts', value: doubts.length, color: 'text-white', bg: 'bg-white/5' },
            { label: 'Pending', value: pendingCount, color: 'text-warning', bg: 'bg-warning/5' },
            { label: 'Answered', value: answeredCount, color: 'text-success', bg: 'bg-success/5' },
            { label: 'Important', value: importantCount, color: 'text-accent', bg: 'bg-accent/5' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`glass rounded-xl p-4 text-center ${stat.bg}`}
            >
              <p className={`text-2xl sm:text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-muted text-xs mt-1 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Room ID Share Card ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted mb-2 font-medium">
                Share this Room ID with your students
              </p>
              <div className="flex items-center gap-3">
                <p className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-[0.2em]">
                  {room?.id}
                </p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-success pulse-glow" />
                  <span className="text-success text-xs font-medium">Live</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleCopyRoomId}
              className="bg-primary/20 hover:bg-primary/30 text-primary-light px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 shrink-0"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>📋 Copy ID</>
              )}
            </button>
          </div>

          {/* Students online */}
          {room?.students?.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/5">
              <p className="text-xs text-muted mb-2 font-medium">
                Students online ({room.students.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {room.students.map((s) => (
                  <span
                    key={s.id}
                    className="bg-white/5 text-white/80 text-xs px-3 py-1.5 rounded-full font-medium"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* ── Filter Tabs ───────────────────────────────────────── */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {[
            { key: 'all', label: 'All Doubts', count: doubts.length },
            { key: 'pending', label: 'Pending', count: pendingCount },
            { key: 'answered', label: 'Answered', count: answeredCount },
            { key: 'important', label: '⭐ Important', count: importantCount },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
                filter === f.key
                  ? 'bg-primary/20 text-primary-light border border-primary/30'
                  : 'bg-white/5 text-muted hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              {f.label}
              <span className="ml-1.5 opacity-60">({f.count})</span>
            </button>
          ))}
        </div>

        {/* ── Doubts List ───────────────────────────────────────── */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredDoubts.map((doubt) => (
              <DoubtCard
                key={doubt.id}
                doubt={doubt}
                isFaculty={true}
                onMarkAnswered={markAnswered}
                onMarkImportant={markImportant}
                onDelete={deleteDoubt}
                onRespond={respondToDoubt}
              />
            ))}
          </AnimatePresence>

          {filteredDoubts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-5xl mb-4">📭</p>
              <p className="text-muted text-sm mb-1">
                {filter === 'all'
                  ? 'No doubts yet.'
                  : `No ${filter} doubts.`}
              </p>
              <p className="text-muted/50 text-xs">
                {filter === 'all' && 'Waiting for students to post their questions...'}
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
