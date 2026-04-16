import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function Cursor() {
  const { isNight } = useTheme();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300 };
  const trailSpringConfig = { damping: 35, stiffness: 150 };

  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);
  const trailSpringX = useSpring(trailX, trailSpringConfig);
  const trailSpringY = useSpring(trailY, trailSpringConfig);

  const isHovering = useRef(false);
  const cursorRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
      trailX.set(e.clientX - 20);
      trailY.set(e.clientY - 20);
    };

    const handleHoverIn = () => {
      isHovering.current = true;
      cursorRef.current?.classList.add('scale-150');
    };
    const handleHoverOut = () => {
      isHovering.current = false;
      cursorRef.current?.classList.remove('scale-150');
    };

    window.addEventListener('mousemove', move);

    const interactables = document.querySelectorAll('a, button, [role="button"], .glass-card');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', handleHoverIn);
      el.addEventListener('mouseleave', handleHoverOut);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', handleHoverIn);
        el.removeEventListener('mouseleave', handleHoverOut);
      });
    };
  }, []);

  return (
    <>
      {/* Trail */}
      <motion.div
        ref={trailRef}
        style={{ x: trailSpringX, y: trailSpringY }}
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-[9999] mix-blend-difference"
      >
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse
            cx="20" cy="20"
            rx="18" ry="10"
            fill={isNight ? 'rgba(217,211,247,0.15)' : 'rgba(246,198,207,0.15)'}
            stroke={isNight ? 'rgba(217,211,247,0.4)' : 'rgba(246,198,207,0.5)'}
            strokeWidth="1"
            transform="rotate(-30 20 20)"
          />
        </svg>
      </motion.div>

      {/* Main cursor - leaf */}
      <motion.div
        ref={cursorRef}
        style={{ x: springX, y: springY }}
        className="fixed top-0 left-0 w-5 h-5 pointer-events-none z-[99999] transition-transform duration-200"
      >
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 1 C14 1, 19 5, 19 10 C19 15, 14 19, 10 19 C5 19, 1 14, 1 10 C1 5, 6 1, 10 1Z"
            fill={isNight ? '#d9d3f7' : '#f6c6cf'}
            stroke={isNight ? '#b8b0f0' : '#e8a0ad'}
            strokeWidth="0.5"
          />
          <path
            d="M10 2 Q10 10, 10 18"
            stroke={isNight ? '#b8b0f0' : '#e8a0ad'}
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          <path d="M10 6 Q14 8, 17 10" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="0.5" strokeLinecap="round" />
          <path d="M10 10 Q14 12, 16 14" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="0.5" strokeLinecap="round" />
          <path d="M10 6 Q6 8, 3 10" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="0.5" strokeLinecap="round" />
        </svg>
      </motion.div>
    </>
  );
}
