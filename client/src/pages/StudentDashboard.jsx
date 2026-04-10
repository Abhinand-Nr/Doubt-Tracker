import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '../context/SocketContext';
import Header from '../components/Header';
import DoubtCard from '../components/DoubtCard';

export default function StudentDashboard() {
  const { room, userName, connected, postDoubt } = useSocket();
  const [doubtText, setDoubtText] = useState('');
  const [filter, setFilter] = useState('all');
  const [posting, setPosting] = useState(false);

  const handlePostDoubt = async (e) => {
    e.preventDefault();
    if (!doubtText.trim()) return;

    setPosting(true);
    postDoubt(doubtText.trim());
    setDoubtText('');
    // Brief visual feedback
    setTimeout(() => setPosting(false), 300);
  };

  const doubts = room?.doubts || [];

  const filteredDoubts = doubts
    .filter((d) => {
      if (filter === 'pending') return d.status === 'pending';
      if (filter === 'answered') return d.status === 'answered';
      return true;
    })
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const pendingCount = doubts.filter((d) => d.status === 'pending').length;
  const answeredCount = doubts.filter((d) => d.status === 'answered').length;

  return (
    <div className="min-h-screen bg-base">
      <Header roomId={room?.id} userName={userName} role="student" connected={connected} />

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* ── Post Doubt Form ───────────────────────────────────── */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handlePostDoubt}
          className="glass rounded-2xl p-6 mb-8"
        >
          <h2 className="text-lg font-semibold text-white mb-1">Post a Doubt</h2>
          <p className="text-muted text-xs mb-4">
            Your question will appear to the faculty in real-time.
          </p>

          <div className="flex gap-3">
            <textarea
              value={doubtText}
              onChange={(e) => setDoubtText(e.target.value)}
              placeholder="Type your doubt or question here..."
              rows={2}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/40 focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-200 resize-none text-sm leading-relaxed"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handlePostDoubt(e);
                }
              }}
            />
            <button
              type="submit"
              disabled={!doubtText.trim() || posting}
              className="self-end bg-primary hover:bg-primary-light text-white font-semibold py-3 px-5 rounded-xl transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed glow-sm hover:glow shrink-0"
            >
              {posting ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                'Post'
              )}
            </button>
          </div>
        </motion.form>

        {/* ── Filter Tabs ───────────────────────────────────────── */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { key: 'all', label: 'All', count: doubts.length },
            { key: 'pending', label: 'Pending', count: pendingCount },
            { key: 'answered', label: 'Answered', count: answeredCount },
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
              <DoubtCard key={doubt.id} doubt={doubt} isFaculty={false} />
            ))}
          </AnimatePresence>

          {filteredDoubts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-5xl mb-4">{filter === 'all' ? '🤔' : '📭'}</p>
              <p className="text-muted text-sm">
                {filter === 'all'
                  ? 'No doubts posted yet. Be the first to ask!'
                  : `No ${filter} doubts right now.`}
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
