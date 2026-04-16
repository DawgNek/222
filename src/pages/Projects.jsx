import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';

const PROJECTS = [
  { id: 1, title: 'Bloom Garden', category: 'web', year: '2024', desc: 'An immersive botanical experience blending 3D flora and scroll-driven storytelling.', tags: ['React', 'Three.js', 'GSAP'], color: '#f6c6cf', icon: '🌸', live: '#', code: '#' },
  { id: 2, title: 'Luna Studio', category: 'design', year: '2024', desc: 'Complete brand identity for a creative studio inspired by moonlight and mystery.', tags: ['Figma', 'Illustrator', 'Branding'], color: '#d9d3f7', icon: '🌙', live: '#', code: '#' },
  { id: 3, title: 'Forest API', category: 'web', year: '2023', desc: 'Real-time nature data visualization with ambient animations and live feeds.', tags: ['Node.js', 'D3.js', 'WebSockets'], color: '#c9dcc7', icon: '🌿', live: '#', code: '#' },
  { id: 4, title: 'Petal Notes', category: 'mobile', year: '2023', desc: 'A mindfulness journaling app with beautiful hand-crafted illustrations.', tags: ['React Native', 'Expo', 'Lottie'], color: '#e9d5a1', icon: '📝', live: '#', code: '#' },
  { id: 5, title: 'Serenity UI', category: 'design', year: '2023', desc: 'A calm and elegant design system for wellness applications.', tags: ['Figma', 'Design System', 'Components'], color: '#f6c6cf', icon: '✨', live: '#', code: '#' },
  { id: 6, title: 'Dewdrop', category: 'web', year: '2022', desc: 'Weather experience with beautiful particle systems and ambient soundscapes.', tags: ['Vue.js', 'Canvas', 'Web Audio'], color: '#d9d3f7', icon: '💧', live: '#', code: '#' },
  { id: 7, title: 'Sakura Market', category: 'web', year: '2022', desc: 'E-commerce experience for a Japanese artisan goods shop.', tags: ['Next.js', 'Stripe', 'Sanity'], color: '#c9dcc7', icon: '🌺', live: '#', code: '#' },
  { id: 8, title: 'Moth & Flame', category: 'mobile', year: '2022', desc: 'A poetry app with procedurally generated ambient backgrounds.', tags: ['Flutter', 'Dart', 'Firebase'], color: '#e9d5a1', icon: '🦋', live: '#', code: '#' },
];

const FILTERS = ['all', 'web', 'design', 'mobile'];

function ProjectCard({ project, isNight, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      className="glass-card p-6 flex flex-col h-full group"
    >
      {/* Top */}
      <div className="flex items-start justify-between mb-5">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{ background: `${project.color}25`, border: `1px solid ${project.color}50` }}
        >
          {project.icon}
        </div>
        <span className="text-xs accent-text opacity-50" style={{ color: isNight ? '#c8bfe8' : '#9b7ba8' }}>
          {project.year}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="tag" style={{ background: `${project.color}20`, borderColor: `${project.color}40`, color: isNight ? project.color : undefined }}>
          {project.category}
        </span>
      </div>

      {/* Content */}
      <h3
        className="font-['Playfair_Display'] text-xl font-semibold mb-2"
        style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
      >
        {project.title}
      </h3>
      <p className="text-sm leading-relaxed mb-4 flex-1 opacity-70" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
        {project.desc}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map(tag => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-full opacity-70"
            style={{
              background: isNight ? 'rgba(217,211,247,0.08)' : 'rgba(246,198,207,0.15)',
              color: isNight ? '#b8afd8' : '#7a6585',
              border: `1px solid ${isNight ? 'rgba(217,211,247,0.1)' : 'rgba(246,198,207,0.3)'}`,
            }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-auto">
        <motion.a
          href={project.live}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1 py-2.5 rounded-full text-xs font-medium text-center"
          style={{
            background: `linear-gradient(135deg, ${project.color}, ${project.color}80)`,
            color: '#3a2d45',
          }}
        >
          Live ↗
        </motion.a>
        <motion.a
          href={project.code}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1 py-2.5 rounded-full text-xs font-medium text-center border"
          style={{
            borderColor: isNight ? 'rgba(217,211,247,0.2)' : 'rgba(246,198,207,0.4)',
            color: isNight ? '#c8bfe8' : '#7a6585',
          }}
        >
          Code ⌥
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const { isNight } = useTheme();
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <div className="relative z-10 min-h-screen px-6 pt-32 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="accent-text text-sm tracking-widest uppercase mb-3 opacity-60" style={{ color: isNight ? '#b8afd8' : '#9b7ba8' }}>✦ Portfolio ✦</p>
          <h1 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{t('projects.title')}</h1>
          <p className="section-subtitle" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{t('projects.subtitle')}</p>
          <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {FILTERS.map(f => (
            <motion.button
              key={f}
              onClick={() => setActive(f)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-full text-sm font-['Cormorant'] font-semibold transition-all duration-300"
              style={{
                background: active === f
                  ? 'linear-gradient(135deg, var(--rose), var(--lavender))'
                  : isNight ? 'rgba(217,211,247,0.07)' : 'rgba(246,198,207,0.15)',
                color: active === f ? '#3a2d45' : isNight ? '#c8bfe8' : '#7a6585',
                border: `1px solid ${active === f ? 'transparent' : isNight ? 'rgba(217,211,247,0.15)' : 'rgba(246,198,207,0.3)'}`,
              }}
            >
              {t(`projects.filter.${f}`)}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((proj, i) => (
              <ProjectCard key={proj.id} project={proj} isNight={isNight} delay={i * 0.06} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
