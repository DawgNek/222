import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const FEATURED_PROJECTS = [
  { id: 1, title: 'Bloom Garden', category: 'web', desc: 'An immersive botanical experience blending 3D and storytelling.', color: '#f6c6cf', icon: '🌸' },
  { id: 2, title: 'Luna Studio', category: 'design', desc: 'Brand identity for a creative studio inspired by moonlight.', color: '#d9d3f7', icon: '🌙' },
  { id: 3, title: 'Forest API', category: 'web', desc: 'Real-time nature data visualization with ambient animations.', color: '#c9dcc7', icon: '🌿' },
];

function FadeInSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ title, subtitle, isNight }) {
  return (
    <div className="text-center mb-16">
      <p className="accent-text text-sm tracking-widest uppercase mb-3" style={{ color: isNight ? '#b8afd8' : '#9b7ba8', opacity: 0.7 }}>
        ✦ ✦ ✦
      </p>
      <h2 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{title}</h2>
      <p className="section-subtitle" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{subtitle}</p>
      <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
    </div>
  );
}

// --- Featured Projects ---
export function FeaturedProjects() {
  const { t } = useTranslation();
  const { isNight } = useTheme();

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <SectionHeader
            title={t('sections.featuredProjects')}
            subtitle={t('sections.featuredProjectsSubtitle')}
            isNight={isNight}
          />
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((proj, i) => (
            <FadeInSection key={proj.id} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -8 }}
                className="glass-card p-7 h-full group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                  style={{ background: `${proj.color}30`, border: `1px solid ${proj.color}60` }}
                >
                  {proj.icon}
                </div>
                <span className="tag mb-3">{proj.category}</span>
                <h3
                  className="text-xl font-['Playfair_Display'] font-semibold mt-3 mb-2"
                  style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
                >
                  {proj.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-70" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
                  {proj.desc}
                </p>
                <div className="mt-6 flex items-center gap-1 text-xs font-medium" style={{ color: proj.color }}>
                  <span>View Project</span>
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >→</motion.span>
                </div>
              </motion.div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={0.4}>
          <div className="text-center mt-12">
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3 rounded-full text-sm font-medium border"
                style={{
                  borderColor: isNight ? 'rgba(217,211,247,0.25)' : 'rgba(246,198,207,0.5)',
                  color: isNight ? '#d9d3f7' : '#7a5f8a',
                }}
              >
                {t('nav.projects')} →
              </motion.button>
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// --- Skills Preview ---
const SKILL_ITEMS = [
  { name: 'React', level: 92, color: '#61dafb' },
  { name: 'GSAP', level: 85, color: '#88ce02' },
  { name: 'Figma', level: 88, color: '#f24e1e' },
  { name: 'Node.js', level: 78, color: '#c9dcc7' },
  { name: 'Framer Motion', level: 90, color: '#d9d3f7' },
  { name: 'TailwindCSS', level: 95, color: '#38bdf8' },
];

function SkillBar({ name, level, color, delay, isNight }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>{name}</span>
        <span className="text-xs accent-text" style={{ color: isNight ? '#a899cc' : '#9b7ba8' }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: isNight ? 'rgba(217,211,247,0.1)' : 'rgba(246,198,207,0.2)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export function SkillsPreview() {
  const { t } = useTranslation();
  const { isNight } = useTheme();

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeInSection>
          <SectionHeader
            title={t('sections.skills')}
            subtitle={t('sections.skillsSubtitle')}
            isNight={isNight}
          />
        </FadeInSection>

        <div className="glass-card p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {SKILL_ITEMS.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i * 0.1} isNight={isNight} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/skills">
              <motion.button
                whileHover={{ scale: 1.04 }}
                className="px-6 py-2.5 rounded-full text-sm border"
                style={{
                  borderColor: isNight ? 'rgba(217,211,247,0.25)' : 'rgba(246,198,207,0.5)',
                  color: isNight ? '#d9d3f7' : '#7a5f8a',
                }}
              >
                {t('nav.skills')} →
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Timeline ---
export function Timeline() {
  const { t } = useTranslation();
  const { isNight } = useTheme();
  const items = t('timeline.items', { returnObjects: true });

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <FadeInSection>
          <SectionHeader
            title={t('sections.timeline')}
            subtitle={t('sections.timelineSubtitle')}
            isNight={isNight}
          />
        </FadeInSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, var(--rose), var(--lavender), transparent)' }} />

          <div className="space-y-10">
            {items.map((item, i) => (
              <FadeInSection key={i} delay={i * 0.1}>
                <div className="flex gap-6">
                  {/* Dot */}
                  <div className="relative flex-shrink-0 w-12 h-12">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
                      className="absolute inset-0 rounded-full flex items-center justify-center text-lg"
                      style={{
                        background: isNight ? 'rgba(42,31,61,0.9)' : 'rgba(255,246,236,0.9)',
                        border: `2px solid ${i % 2 === 0 ? 'var(--rose)' : 'var(--lavender)'}`,
                        boxShadow: `0 0 16px ${i % 2 === 0 ? 'rgba(246,198,207,0.4)' : 'rgba(217,211,247,0.4)'}`,
                      }}
                    >
                      🌸
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="glass-card flex-1 p-5">
                    <span className="accent-text text-sm font-semibold" style={{ color: isNight ? '#d9d3f7' : '#e9a020' }}>
                      {item.year}
                    </span>
                    <h3 className="font-['Playfair_Display'] text-lg font-semibold mt-1 mb-2" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed opacity-70" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Gallery Preview ---
const GALLERY_ITEMS = [
  { id: 1, color: 'linear-gradient(135deg, #f6c6cf, #fde8d8)', label: 'Morning Bloom', emoji: '🌸' },
  { id: 2, color: 'linear-gradient(135deg, #d9d3f7, #c4b8f5)', label: 'Twilight Garden', emoji: '🌙' },
  { id: 3, color: 'linear-gradient(135deg, #c9dcc7, #a8d5a2)', label: 'Forest Path', emoji: '🌿' },
  { id: 4, color: 'linear-gradient(135deg, #e9d5a1, #f5e5b8)', label: 'Golden Hour', emoji: '✨' },
];

export function GalleryPreview() {
  const { t } = useTranslation();
  const { isNight } = useTheme();

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeInSection>
          <SectionHeader
            title={t('sections.gallery')}
            subtitle={t('sections.gallerySubtitle')}
            isNight={isNight}
          />
        </FadeInSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <FadeInSection key={item.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.04, y: -4 }}
                className="relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
                style={{ background: item.color }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl mb-2">{item.emoji}</span>
                  <span className="text-xs font-medium text-white/80 font-['Cormorant']">{item.label}</span>
                </div>
                <motion.div
                  className="absolute inset-0 bg-black/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </motion.div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={0.4}>
          <div className="text-center mt-10">
            <Link to="/gallery">
              <motion.button
                whileHover={{ scale: 1.04 }}
                className="px-8 py-3 rounded-full text-sm font-medium border"
                style={{
                  borderColor: isNight ? 'rgba(217,211,247,0.25)' : 'rgba(246,198,207,0.5)',
                  color: isNight ? '#d9d3f7' : '#7a5f8a',
                }}
              >
                {t('nav.gallery')} →
              </motion.button>
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
