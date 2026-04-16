import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const LEAF_SWEEP = {
  initial: { clipPath: 'inset(0 100% 0 0)' },
  animate: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
  exit: { clipPath: 'inset(0 0 0 100%)', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
};

export default function PageTransition({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
