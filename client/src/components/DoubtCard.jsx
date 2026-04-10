import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function DoubtCard({
  doubt,
  isFaculty,
  onMarkAnswered,
  onMarkImportant,
  onDelete,
  onRespond,
}) {
  const [showRespond, setShowRespond] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [timeDisplay, setTimeDisplay] = useState('');

  // Live time-ago updates
  useEffect(() => {
    const update = () => {
      const seconds = Math.floor((Date.now() - new Date(doubt.timestamp).getTime()) / 1000);
      if (seconds < 10) setTimeDisplay('just now');
      else if (seconds < 60) setTimeDisplay(`${seconds}s ago`);
      else if (seconds < 3600) setTimeDisplay(`${Math.floor(seconds / 60)}m ago`);
      else setTimeDisplay(`${Math.floor(seconds / 3600)}h ago`);
    };
    update();
    const interval = setInterval(update, 15000);
    return () => clearInterval(interval);
  }, [doubt.timestamp]);

  const handleRespond = () => {
    if (responseText.trim()) {
      onRespond(doubt.id, responseText.trim());
      setShowRespond(false);
      setResponseText('');
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className={`glass rounded-xl p-5 transition-all duration-300 ${
        doubt.important ? 'border-warning/30 bg-warning/5' : ''
      } ${doubt.status === 'answered' ? 'opacity-70' : ''}`}
    >
      {/* ── Header Row ──────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary-light shrink-0">
            {doubt.studentName.charAt(0).toUpperCase()}
          </div>
          <div>
            <span className="text-white font-medium text-sm">{doubt.studentName}</span>
            <span className="text-muted/50 text-xs ml-2">{timeDisplay}</span>
          </div>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 shrink-0">
          {doubt.important && (
            <span className="bg-warning/15 text-warning text-xs font-medium px-2 py-0.5 rounded-full">
              ⭐ Important
            </span>
          )}
          <span
            className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
              doubt.status === 'answered'
                ? 'bg-success/15 text-success'
                : 'bg-warning/15 text-warning'
            }`}
          >
            {doubt.status === 'answered' ? '✓ Answered' : '⏳ Pending'}
          </span>
        </div>
      </div>

      {/* ── Doubt Text ──────────────────────────────────────────── */}
      <p className="text-white/90 text-sm leading-relaxed mb-3 pl-11">{doubt.text}</p>

      {/* ── Faculty Response ────────────────────────────────────── */}
      {doubt.response && (
        <div className="ml-11 bg-primary/10 border border-primary/20 rounded-lg p-3 mb-3">
          <p className="text-xs text-primary-light font-medium mb-1">💬 Faculty Response</p>
          <p className="text-white/80 text-sm leading-relaxed">{doubt.response}</p>
        </div>
      )}

      {/* ── Faculty Actions ─────────────────────────────────────── */}
      {isFaculty && (
        <div className="flex flex-wrap items-center gap-2 ml-11 mt-2">
          <button
            onClick={() => onMarkAnswered(doubt.id)}
            className={`text-xs px-3 py-1.5 rounded-lg transition-all duration-200 ${
              doubt.status === 'answered'
                ? 'bg-success/15 text-success hover:bg-success/25'
                : 'bg-white/5 text-muted hover:text-success hover:bg-success/10'
            }`}
          >
            {doubt.status === 'answered' ? '↩ Reopen' : '✓ Answered'}
          </button>

          <button
            onClick={() => onMarkImportant(doubt.id)}
            className={`text-xs px-3 py-1.5 rounded-lg transition-all duration-200 ${
              doubt.important
                ? 'bg-warning/15 text-warning hover:bg-warning/25'
                : 'bg-white/5 text-muted hover:text-warning hover:bg-warning/10'
            }`}
          >
            ⭐ {doubt.important ? 'Unmark' : 'Important'}
          </button>

          <button
            onClick={() => {
              setShowRespond(!showRespond);
              if (!showRespond) setResponseText(doubt.response || '');
            }}
            className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-muted hover:text-primary-light hover:bg-primary/10 transition-all duration-200"
          >
            💬 Respond
          </button>

          <button
            onClick={() => onDelete(doubt.id)}
            className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-muted hover:text-danger hover:bg-danger/10 transition-all duration-200 ml-auto"
          >
            ✕ Delete
          </button>
        </div>
      )}

      {/* ── Respond Input ───────────────────────────────────────── */}
      {showRespond && isFaculty && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="ml-11 mt-3 flex gap-2"
        >
          <input
            type="text"
            value={responseText}
            onChange={(e) => setResponseText(e.target.value)}
            placeholder="Type your response..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleRespond()}
            autoFocus
          />
          <button
            onClick={handleRespond}
            disabled={!responseText.trim()}
            className="bg-primary hover:bg-primary-light disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg transition-all duration-200"
          >
            Send
          </button>
          <button
            onClick={() => setShowRespond(false)}
            className="text-muted hover:text-white text-sm px-2 py-2 rounded-lg transition-all"
          >
            ✕
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
