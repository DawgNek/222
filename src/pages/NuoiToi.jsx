import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const CHAPTERS = [
  {
    id: 1,
    number: '01',
    title: 'The Seed',
    text: 'Every garden begins with a single seed. Mine was a curiosity — an insatiable need to ask why things look the way they look, and whether they could be more beautiful.',
    emoji: '🌱',
    color: '#c9dcc7',
    direction: 'left',
  },
  {
    id: 2,
    number: '02',
    title: 'First Rain',
    text: 'The rains came in the form of late nights and blinking cursors. Code was not cold logic — it was a language for building dreams pixel by pixel.',
    emoji: '🌧️',
    color: '#d9d3f7',
    direction: 'right',
  },
  {
    id: 3,
    number: '03',
    title: 'The Bloom',
    text: 'When the first project launched, something awakened. Watching people navigate a world I had built from nothing — that feeling became my north star.',
    emoji: '🌸',
    color: '#f6c6cf',
    direction: 'left',
  },
  {
    id: 4,
    number: '04',
    title: 'Wind & Drift',
    text: 'There were seasons of doubt, of blank canvases that refused to speak. But even bare trees hold the memory of leaves. I waited. I kept making.',
    emoji: '🍂',
    color: '#e9d5a1',
    direction: 'right',
  },
  {
    id: 5,
    number: '05',
    title: 'The Garden Today',
    text: 'Now the garden is alive — projects blooming, skills deepening, collaborations forming. Every line of code is a petal in an ongoing composition.',
    emoji: '🌺',
    color: '#f6c6cf',
    direction: 'left',
  },
  {
    id: 6,
    number: '06',
    title: 'Planting Seeds',
    text: 'The most meaningful work is to plant seeds for others. To build tools, share knowledge, and tend a garden others can walk through and feel something real.',
    emoji: '🌿',
    color: '#c9dcc7',
    direction: 'right',
  },
];

function ChapterBlock({ chapter, isNight }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const fromLeft = chapter.direction === 'left';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: fromLeft ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-start gap-8 md:gap-16 ${fromLeft ? '' : 'flex-row-reverse'}`}
    >
      {/* Visual side */}
      <div className="flex-shrink-0">
        <motion.div
          whileHover={{ scale: 1.08, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="w-24 h-24 md:w-36 md:h-36 rounded-[2rem] flex items-center justify-center text-5xl md:text-6xl shadow-lg"
          style={{
            background: `${chapter.color}30`,
            border: `2px solid ${chapter.color}60`,
            boxShadow: `0 8px 40px ${chapter.color}30`,
          }}
        >
          {chapter.emoji}
        </motion.div>
      </div>

      {/* Text side */}
      <div className="flex-1 pt-2">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-xs font-mono tracking-widest opacity-40"
            style={{ color: isNight ? '#d9d3f7' : '#9b7ba8' }}
          >
            {chapter.number}
          </span>
          <div className="h-px flex-1" style={{ background: `${chapter.color}60`, maxWidth: '40px' }} />
        </div>
        <h2
          className="font-['Playfair_Display'] text-2xl md:text-3xl font-semibold mb-4"
          style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
        >
          {chapter.title}
        </h2>
        <p
          className="font-['Cormorant'] text-lg md:text-xl leading-relaxed italic"
          style={{ color: isNight ? '#c8bfe8' : '#5a4d65', opacity: 0.85 }}
        >
          {chapter.text}
        </p>
      </div>
    </motion.div>
  );
}

function ParallaxQuote({ isNight }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['20px', '-20px']);

  return (
    <motion.div ref={ref} style={{ y }} className="text-center py-20 px-6">
      <p
        className="font-['Playfair_Display'] text-3xl md:text-5xl italic leading-relaxed max-w-3xl mx-auto"
        style={{
          color: isNight ? '#e8dff5' : '#3a2d45',
          opacity: 0.15,
          letterSpacing: '-0.02em',
        }}
      >
        "In every pixel, a petal. In every project, a poem."
      </p>
    </motion.div>
  );
}

// Animated SVG vine that grows as user scrolls
function ScrollVine({ isNight }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="absolute left-1/2 -translate-x-1/2 top-0 h-full pointer-events-none" style={{ width: '2px' }}>
      <svg
        width="2" height="100%"
        viewBox="0 0 2 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <motion.line
          x1="1" y1="0" x2="1" y2="1000"
          stroke={isNight ? 'rgba(217,211,247,0.2)' : 'rgba(201,220,199,0.5)'}
          strokeWidth="2"
          strokeDasharray="6 4"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
}

export default function NuoiToi() {
  const { isNight } = useTheme();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="relative z-10 min-h-screen">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="text-center max-w-3xl">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
            className="text-7xl md:text-9xl mb-8 block"
          >
            🌸
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="accent-text text-sm tracking-widest uppercase mb-4 opacity-50"
            style={{ color: isNight ? '#d9d3f7' : '#9b7ba8' }}
          >
            ✦ A Story in Petals ✦
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="font-['Playfair_Display'] text-5xl md:text-7xl font-semibold mb-6 leading-tight"
            style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
          >
            Nuôi Tôi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-['Cormorant'] text-xl md:text-2xl italic leading-relaxed mb-10"
            style={{ color: isNight ? '#c8bfe8' : '#7a6585', opacity: 0.8 }}
          >
            The things that nourish me — the stories, the seasons, the silences that taught me how to make.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col items-center gap-2"
          >
            <p className="text-xs tracking-widest uppercase opacity-40 accent-text" style={{ color: isNight ? '#d9d3f7' : '#9b7ba8' }}>
              Scroll to read
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-xl opacity-30"
            >
              ↓
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Parallax quote */}
      <ParallaxQuote isNight={isNight} />

      {/* Story chapters */}
      <section className="relative max-w-3xl mx-auto px-6 pb-32">
        <ScrollVine isNight={isNight} />

        <div className="relative space-y-20 md:space-y-28">
          {CHAPTERS.map((chapter, i) => (
            <ChapterBlock key={chapter.id} chapter={chapter} isNight={isNight} />
          ))}
        </div>
      </section>

      {/* Closing */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1 }}
        className="text-center px-6 pb-32"
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-8">
            {['🌸', '🌿', '🌙', '✨', '🌸'].map((e, i) => (
              <motion.span
                key={i}
                className="text-2xl mx-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
              >
                {e}
              </motion.span>
            ))}
          </div>
          <h2
            className="font-['Playfair_Display'] text-3xl font-semibold mb-4"
            style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
          >
            The Garden Continues
          </h2>
          <p
            className="font-['Cormorant'] text-lg italic opacity-70 leading-relaxed"
            style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}
          >
            Every day, new seeds are planted. New blooms are tended. The garden is never finished — and that is exactly the point.
          </p>
        </div>
      </motion.section>
    </div>
  );
}
