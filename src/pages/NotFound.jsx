import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function NotFound() {
  const { isNight } = useTheme();

  const petals = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    angle: i * 45,
    color: ['#f6c6cf', '#d9d3f7', '#c9dcc7', '#e9d5a1'][i % 4],
  }));

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="text-center max-w-lg">
        {/* Wilted flower illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative w-40 h-40 mx-auto mb-10"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {petals.map(p => {
              const rad = (p.angle * Math.PI) / 180;
              return (
                <motion.ellipse
                  key={p.id}
                  cx={50 + Math.cos(rad) * 28}
                  cy={50 + Math.sin(rad) * 28}
                  rx="16" ry="9"
                  fill={p.color}
                  opacity="0.6"
                  transform={`rotate(${p.angle} ${50 + Math.cos(rad) * 28} ${50 + Math.sin(rad) * 28})`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: p.id * 0.07, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  style={{ transformOrigin: `${50 + Math.cos(rad) * 28}px ${50 + Math.sin(rad) * 28}px` }}
                />
              );
            })}
            <circle cx="50" cy="50" r="12" fill="#e9d5a1" opacity="0.9" />
            <text x="50" y="55" textAnchor="middle" fontSize="10" fill="#3a2d45" fontFamily="serif">404</text>
          </svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-['Playfair_Display'] text-4xl font-semibold mb-4"
          style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
        >
          Lost in the Garden
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-['Cormorant'] text-xl italic mb-10 opacity-70"
          style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}
        >
          This path doesn't seem to exist. Perhaps the wind carried you somewhere new.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-full font-medium text-sm"
              style={{
                background: 'linear-gradient(135deg, var(--rose), var(--lavender))',
                color: '#3a2d45',
                boxShadow: '0 8px 32px rgba(246,198,207,0.4)',
              }}
            >
              Return Home 🌸
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
