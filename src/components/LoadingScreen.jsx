import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const petalPaths = [
  "M50 50 C50 20, 70 5, 80 20 C90 35, 75 50, 50 50Z",
  "M50 50 C80 50, 95 30, 80 20 C65 10, 50 25, 50 50Z",
  "M50 50 C80 50, 95 70, 80 80 C65 90, 50 75, 50 50Z",
  "M50 50 C50 80, 70 95, 80 80 C90 65, 75 50, 50 50Z",
  "M50 50 C50 80, 30 95, 20 80 C10 65, 25 50, 50 50Z",
  "M50 50 C20 50, 5 70, 20 80 C35 90, 50 75, 50 50Z",
  "M50 50 C20 50, 5 30, 20 20 C35 10, 50 25, 50 50Z",
  "M50 50 C50 20, 30 5, 20 20 C10 35, 25 50, 50 50Z",
];

const petalColors = [
  '#f6c6cf', '#d9d3f7', '#c9dcc7', '#e9d5a1',
  '#f6c6cf', '#d9d3f7', '#c9dcc7', '#e9d5a1',
];

export default function LoadingScreen({ onFinish }) {
  const [phase, setPhase] = useState(0); // 0=closed, 1=opening, 2=done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 2400);
    const t3 = setTimeout(() => onFinish(), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #fff6ec 0%, #f6e8f0 50%, #ece8f8 100%)' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Bloom flower */}
          <div className="relative">
            <svg width="200" height="200" viewBox="0 0 100 100">
              {petalPaths.map((path, i) => (
                <motion.path
                  key={i}
                  d={path}
                  fill={petalColors[i]}
                  opacity={0.85}
                  initial={{ scale: 0, rotate: i * 45, originX: '50px', originY: '50px' }}
                  animate={phase >= 1 ? {
                    scale: 1,
                    rotate: i * 45,
                    originX: '50px',
                    originY: '50px',
                  } : {}}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.08,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  style={{ transformOrigin: '50px 50px' }}
                />
              ))}
              {/* Center */}
              <motion.circle
                cx="50" cy="50" r="8"
                fill="#e9d5a1"
                initial={{ scale: 0 }}
                animate={phase >= 1 ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              />
              <motion.circle
                cx="50" cy="50" r="4"
                fill="#f6c6cf"
                initial={{ scale: 0 }}
                animate={phase >= 1 ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
              />
            </svg>

            {/* Name below */}
            <motion.div
              className="text-center mt-4"
              initial={{ opacity: 0, y: 10 }}
              animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <p className="text-2xl font-['Playfair_Display'] text-[#3a2d45]" style={{ fontStyle: 'italic' }}>
                Shy Portfolio
              </p>
              <motion.div
                className="mx-auto mt-3 h-0.5 bg-gradient-to-r from-transparent via-[#f6c6cf] to-transparent"
                initial={{ width: 0 }}
                animate={phase >= 1 ? { width: '120px' } : {}}
                transition={{ duration: 1, delay: 1.2 }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
