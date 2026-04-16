import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { isNight } = useTheme();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-[900] w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
          style={{
            background: isNight ? 'rgba(42,31,61,0.85)' : 'rgba(255,246,236,0.9)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${isNight ? 'rgba(217,211,247,0.2)' : 'rgba(246,198,207,0.5)'}`,
          }}
        >
          <motion.span
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ color: isNight ? '#d9d3f7' : '#9b7ba8', fontSize: '16px', lineHeight: 1 }}
          >
            ↑
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
