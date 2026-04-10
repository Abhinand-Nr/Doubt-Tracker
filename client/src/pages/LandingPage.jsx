import { motion } from 'framer-motion';

const roles = [
  {
    id: 'student',
    emoji: '🎓',
    title: 'Join as Student',
    description: 'Post your doubts during class and get real-time answers from your faculty.',
  },
  {
    id: 'faculty',
    emoji: '👨‍🏫',
    title: 'Join as Faculty',
    description: 'Create a live room, view student doubts in real-time, and respond instantly.',
  },
];

export default function LandingPage({ onSelectRole }) {
  return (
    <div className="min-h-screen bg-base flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* ── Background Decoration ──────────────────────────────── */}
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] bg-primary-dark/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-[200px] h-[200px] bg-accent/8 rounded-full blur-[80px] pointer-events-none" />

      {/* ── Header Badge ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center mb-16"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
        >
          <div className="w-2 h-2 rounded-full bg-success pulse-glow" />
          <span className="text-muted text-sm font-medium">Real-time powered by Socket.io</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-5xl sm:text-7xl font-extrabold text-white mb-4 tracking-tight"
        >
          Doubt <span className="gradient-text">Tracker</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-muted text-lg sm:text-xl max-w-lg mx-auto leading-relaxed"
        >
          Seamless real-time classroom doubt management.
          <br />
          <span className="text-muted/60">Post, track, and resolve — all live.</span>
        </motion.p>
      </motion.div>

      {/* ── Role Selection Cards ───────────────────────────────── */}
      <div className="flex gap-5 sm:gap-6 flex-wrap justify-center relative z-10">
        {roles.map((role, index) => (
          <motion.button
            key={role.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.04, y: -6 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectRole(role.id)}
            className="group glass glass-hover rounded-2xl p-7 sm:p-8 w-72 text-left cursor-pointer transition-all duration-300 hover:glow-sm"
          >
            <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300">
              {role.emoji}
            </div>
            <h2 className="text-xl font-bold text-white mb-2 group-hover:text-primary-light transition-colors duration-300">
              {role.title}
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-6">{role.description}</p>
            <div className="flex items-center gap-2 text-primary-light text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>Get started</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.button>
        ))}
      </div>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-muted/40 text-xs mt-20 relative z-10"
      >
        Built with React · Socket.io · Tailwind CSS
      </motion.p>
    </div>
  );
}
