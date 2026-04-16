import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function AvatarIllustration({ isNight }) {
  return (
    <svg viewBox="0 0 280 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Glow background */}
      <defs>
        <radialGradient id="avatarGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={isNight ? '#d9d3f7' : '#f6c6cf'} stopOpacity="0.3" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="faceGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fde8d8" />
          <stop offset="100%" stopColor="#f5c5b8" />
        </radialGradient>
        <radialGradient id="hairGrad" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor={isNight ? '#6b4f8a' : '#8b5cf6'} />
          <stop offset="100%" stopColor={isNight ? '#3d2660' : '#6d28d9'} />
        </radialGradient>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Background glow circle */}
      <ellipse cx="140" cy="170" rx="110" ry="120" fill="url(#avatarGlow)" />

      {/* Floral decorations - top */}
      {[
        { x: 60, y: 55, r: 18, petals: 6, color: '#f6c6cf' },
        { x: 220, y: 45, r: 14, petals: 5, color: '#d9d3f7' },
        { x: 40, y: 90, r: 10, petals: 5, color: '#c9dcc7' },
        { x: 245, y: 85, r: 11, petals: 6, color: '#e9d5a1' },
      ].map((f, idx) => (
        <g key={idx} filter="url(#softGlow)">
          {Array.from({ length: f.petals }, (_, i) => {
            const angle = (i * 360) / f.petals;
            const rad = (angle * Math.PI) / 180;
            return (
              <ellipse
                key={i}
                cx={f.x + Math.cos(rad) * f.r * 0.6}
                cy={f.y + Math.sin(rad) * f.r * 0.6}
                rx={f.r * 0.45}
                ry={f.r * 0.25}
                transform={`rotate(${angle} ${f.x + Math.cos(rad) * f.r * 0.6} ${f.y + Math.sin(rad) * f.r * 0.6})`}
                fill={f.color}
                opacity="0.85"
              />
            );
          })}
          <circle cx={f.x} cy={f.y} r={f.r * 0.25} fill="#e9d5a1" />
        </g>
      ))}

      {/* Body / dress */}
      <ellipse cx="140" cy="265" rx="65" ry="55" fill={isNight ? '#4a3570' : '#d9d3f7'} opacity="0.9" />
      <path
        d="M95 230 C95 230, 100 260, 85 300 L195 300 C180 260, 185 230, 185 230Z"
        fill={isNight ? '#5a4580' : '#e8e2f8'}
        opacity="0.95"
      />
      {/* Dress detail */}
      <path
        d="M120 240 Q140 250, 160 240 Q158 265, 140 270 Q122 265, 120 240Z"
        fill={isNight ? '#d9d3f7' : '#f6c6cf'}
        opacity="0.5"
      />

      {/* Neck */}
      <rect x="126" y="190" width="28" height="30" rx="8" fill="#fde8d8" />

      {/* Head */}
      <ellipse cx="140" cy="155" rx="52" ry="57" fill="url(#faceGrad)" />

      {/* Hair */}
      <path
        d="M88 145 C88 100, 105 80, 140 78 C175 78, 192 100, 192 145 C192 160, 188 170, 185 175 C178 155, 175 130, 175 120 C175 100, 162 88, 140 88 C118 88, 105 100, 105 120 C105 130, 102 155, 95 175 C92 170, 88 160, 88 145Z"
        fill="url(#hairGrad)"
      />
      {/* Hair sides flowing down */}
      <path d="M92 155 C88 170, 84 195, 88 220 C95 215, 100 200, 100 185 C100 175, 96 165, 92 155Z" fill="url(#hairGrad)" />
      <path d="M188 155 C192 170, 196 195, 192 220 C185 215, 180 200, 180 185 C180 175, 184 165, 188 155Z" fill="url(#hairGrad)" />
      {/* Hair top detail */}
      <path d="M120 84 C125 74, 140 70, 155 76" stroke={isNight ? '#8b6ab0' : '#a78bfa'} strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <ellipse cx="122" cy="152" rx="9" ry="10" fill="white" />
      <ellipse cx="158" cy="152" rx="9" ry="10" fill="white" />
      <ellipse cx="123" cy="153" rx="6" ry="7" fill={isNight ? '#4a3570' : '#5b3a8a'} />
      <ellipse cx="159" cy="153" rx="6" ry="7" fill={isNight ? '#4a3570' : '#5b3a8a'} />
      <circle cx="125" cy="151" r="2" fill="white" />
      <circle cx="161" cy="151" r="2" fill="white" />
      {/* Eyelashes */}
      <path d="M113 147 Q114 144, 116 146 Q118 143, 120 145 Q122 142, 124 144" stroke={isNight ? '#4a3570' : '#3a2d45'} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M149 147 Q150 144, 152 146 Q154 143, 156 145 Q158 142, 160 144" stroke={isNight ? '#4a3570' : '#3a2d45'} strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* Blush */}
      <ellipse cx="107" cy="165" rx="12" ry="7" fill="#f9a8b8" opacity="0.4" />
      <ellipse cx="173" cy="165" rx="12" ry="7" fill="#f9a8b8" opacity="0.4" />

      {/* Nose */}
      <path d="M137 168 Q140 172, 143 168" stroke="#e8a09a" strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* Mouth */}
      <path d="M128 178 Q135 185, 140 185 Q145 185, 152 178" stroke="#e06080" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Hair accessory - flower */}
      <g filter="url(#softGlow)">
        {Array.from({ length: 5 }, (_, i) => {
          const a = (i * 72 * Math.PI) / 180;
          return (
            <ellipse
              key={i}
              cx={165 + Math.cos(a) * 9}
              cy={100 + Math.sin(a) * 9}
              rx="8" ry="5"
              transform={`rotate(${i * 72} ${165 + Math.cos(a) * 9} ${100 + Math.sin(a) * 9})`}
              fill="#f6c6cf"
              opacity="0.9"
            />
          );
        })}
        <circle cx="165" cy="100" r="5" fill="#e9d5a1" />
      </g>

      {/* Floating sparkles */}
      {[
        { x: 55, y: 140, s: 4 }, { x: 235, y: 130, s: 3 },
        { x: 70, y: 200, s: 3 }, { x: 220, y: 195, s: 5 },
      ].map((sp, i) => (
        <g key={i} opacity="0.7">
          <line x1={sp.x - sp.s} y1={sp.y} x2={sp.x + sp.s} y2={sp.y} stroke={isNight ? '#d9d3f7' : '#e9d5a1'} strokeWidth="1.2" />
          <line x1={sp.x} y1={sp.y - sp.s} x2={sp.x} y2={sp.y + sp.s} stroke={isNight ? '#d9d3f7' : '#e9d5a1'} strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Hero() {
  const { t } = useTranslation();
  const { isNight } = useTheme();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-16"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 md:order-1"
          >
            <motion.p
              variants={itemVariants}
              className="accent-text text-lg mb-3"
              style={{ color: isNight ? '#d9d3f7' : '#9b7ba8', opacity: 0.8 }}
            >
              {t('hero.greeting')}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="section-title mb-4"
              style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
            >
              <span className="shimmer-text">{t('hero.name')}</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="accent-text text-xl mb-6 italic"
              style={{ color: isNight ? '#b8afd8' : '#7a6585' }}
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="w-16 h-px mb-6"
              style={{ background: 'linear-gradient(90deg, var(--rose), var(--lavender))' }}
            />

            <motion.p
              variants={itemVariants}
              className="text-base leading-relaxed mb-10 max-w-md"
              style={{ color: isNight ? '#c8bfe8' : '#5a4d65', opacity: 0.85 }}
            >
              {t('hero.intro')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative px-8 py-3.5 rounded-full font-medium text-sm tracking-wide overflow-hidden"
                  style={{
                    background: isNight
                      ? 'linear-gradient(135deg, #d9d3f7, #f6c6cf)'
                      : 'linear-gradient(135deg, #f6c6cf, #d9d3f7)',
                    color: '#3a2d45',
                    boxShadow: isNight
                      ? '0 8px 32px rgba(217,211,247,0.3)'
                      : '0 8px 32px rgba(246,198,207,0.4)',
                  }}
                >
                  {t('hero.cta')}
                </motion.button>
              </Link>

              <Link to="/gallery">
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 rounded-full font-medium text-sm tracking-wide border"
                  style={{
                    borderColor: isNight ? 'rgba(217,211,247,0.3)' : 'rgba(246,198,207,0.5)',
                    color: isNight ? '#d9d3f7' : '#7a5f8a',
                    background: 'transparent',
                  }}
                >
                  {t('nav.gallery')} ✦
                </motion.button>
              </Link>
            </motion.div>

            {/* Social / Stats */}
            <motion.div
              variants={itemVariants}
              className="flex gap-8 mt-12"
            >
              {[
                { num: '24+', label: 'Projects' },
                { num: '3+', label: 'Years' },
                { num: '12+', label: 'Clients' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="text-2xl font-['Playfair_Display'] font-semibold shimmer-text">{num}</p>
                  <p className="text-xs tracking-widest uppercase opacity-60 mt-0.5" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Avatar */}
          <motion.div
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-72 h-80 md:w-96 md:h-[420px]"
            >
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: isNight
                    ? 'radial-gradient(circle, rgba(217,211,247,0.15) 0%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(246,198,207,0.25) 0%, transparent 70%)',
                  animation: 'pulseGlow 3s ease-in-out infinite',
                }}
              />
              <AvatarIllustration isNight={isNight} />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <p className="accent-text text-xs tracking-widest uppercase" style={{ color: isNight ? '#a899cc' : '#9b7ba8', opacity: 0.7 }}>
            {t('hero.scrollHint')}
          </p>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
              <rect x="1" y="1" width="18" height="28" rx="9" stroke={isNight ? '#d9d3f7' : '#f6c6cf'} strokeWidth="1.5" opacity="0.5" />
              <motion.rect
                x="8.5" y="7" width="3" height="6" rx="1.5"
                fill={isNight ? '#d9d3f7' : '#f6c6cf'}
                animate={{ y: [7, 14, 7] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
