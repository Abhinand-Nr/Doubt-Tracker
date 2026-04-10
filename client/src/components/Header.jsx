import { useState } from 'react';

export default function Header({ roomId, userName, role, studentCount, connected }) {
  const [copied, setCopied] = useState(false);

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for non-HTTPS
      const input = document.createElement('input');
      input.value = roomId;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="glass border-b border-white/5 px-4 sm:px-6 py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Left: Logo + Room ID */}
        <div className="flex items-center gap-3 sm:gap-4">
          <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
            💬 Doubt <span className="gradient-text">Tracker</span>
          </h1>

          <div className="flex items-center gap-2 bg-white/5 rounded-lg px-2.5 py-1.5">
            <span className="text-muted text-xs hidden sm:inline">Room</span>
            <span className="text-white font-mono font-bold text-sm tracking-wider">
              {roomId}
            </span>
            <button
              onClick={copyRoomId}
              className="text-muted hover:text-primary-light transition-colors ml-0.5"
              title="Copy Room ID"
            >
              {copied ? (
                <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Right: Student Count + Status */}
        <div className="flex items-center gap-3 sm:gap-4">
          {role === 'faculty' && studentCount !== undefined && (
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-muted">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
              <span>
                {studentCount} student{studentCount !== 1 ? 's' : ''}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                connected ? 'bg-success pulse-glow' : 'bg-danger'
              }`}
            />
            <span className="text-sm text-muted truncate max-w-[100px]">{userName}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
