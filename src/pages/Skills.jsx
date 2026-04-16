import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';

const SKILL_GROUPS = {
  frontend: [
    { name: 'React / Next.js', level: 92, color: '#61dafb' },
    { name: 'TailwindCSS', level: 95, color: '#38bdf8' },
    { name: 'Framer Motion', level: 88, color: '#d9d3f7' },
    { name: 'GSAP', level: 85, color: '#88ce02' },
    { name: 'TypeScript', level: 80, color: '#3178c6' },
    { name: 'Vue.js', level: 75, color: '#42b883' },
  ],
  backend: [
    { name: 'Node.js', level: 78, color: '#c9dcc7' },
    { name: 'Express', level: 80, color: '#e9d5a1' },
    { name: 'PostgreSQL', level: 72, color: '#336791' },
    { name: 'MongoDB', level: 75, color: '#47a248' },
    { name: 'Firebase', level: 82, color: '#ffca28' },
    { name: 'REST APIs', level: 88, color: '#f6c6cf' },
  ],
  tools: [
    { name: 'Git / GitHub', level: 90, color: '#f05032' },
    { name: 'Docker', level: 65, color: '#2496ed' },
    { name: 'Vite', level: 90, color: '#646cff' },
    { name: 'Webpack', level: 72, color: '#8dd6f9' },
    { name: 'VS Code', level: 95, color: '#007acc' },
    { name: 'Linux', level: 70, color: '#e9d5a1' },
  ],
  design: [
    { name: 'Figma', level: 88, color: '#f24e1e' },
    { name: 'Adobe XD', level: 80, color: '#ff26be' },
    { name: 'Photoshop', level: 75, color: '#31a8ff' },
    { name: 'Illustrator', level: 70, color: '#ff9a00' },
    { name: 'Procreate', level: 65, color: '#c9dcc7' },
    { name: 'Blender', level: 50, color: '#e87d0d' },
  ],
};

const SIZE = 80;
const STROKE = 6;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUM = 2 * Math.PI * RADIUS;

function CircleSkill({ skill, delay, isNight }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const offset = CIRCUM - (skill.level / 100) * CIRCUM;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} fill="none">
          {/* Background ring */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
            stroke={isNight ? 'rgba(217,211,247,0.1)' : 'rgba(246,198,207,0.2)'}
            strokeWidth={STROKE}
          />
          {/* Progress ring */}
          <motion.circle
            cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
            stroke={skill.color}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUM}
            initial={{ strokeDashoffset: CIRCUM }}
            animate={isInView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.4, delay: delay + 0.2, ease: [0.16, 1, 0.3, 1] }}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
          {/* Petal decorations on the ring */}
          {[0, 90, 180, 270].map(angle => {
            const rad = (angle * Math.PI) / 180;
            const x = SIZE / 2 + (RADIUS) * Math.cos(rad);
            const y = SIZE / 2 + (RADIUS) * Math.sin(rad);
            return (
              <motion.circle
                key={angle}
                cx={x} cy={y} r="3"
                fill={skill.color}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 0.6 } : {}}
                transition={{ delay: delay + 1.2 }}
              />
            );
          })}
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold font-['Cormorant']" style={{ color: skill.color }}>
            {skill.level}%
          </span>
        </div>
      </div>
      <span className="text-xs text-center leading-tight max-w-[80px]"
        style={{ color: isNight ? '#c8bfe8' : '#5a4d65', opacity: 0.8 }}>
        {skill.name}
      </span>
    </motion.div>
  );
}

const GROUP_ICONS = { frontend: '⚡', backend: '🌿', tools: '🔧', design: '🎨' };
const GROUP_COLORS = {
  frontend: 'linear-gradient(135deg, #f6c6cf, #d9d3f7)',
  backend: 'linear-gradient(135deg, #c9dcc7, #a8d5a2)',
  tools: 'linear-gradient(135deg, #e9d5a1, #f5e5b8)',
  design: 'linear-gradient(135deg, #d9d3f7, #f6c6cf)',
};

export default function Skills() {
  const { t } = useTranslation();
  const { isNight } = useTheme();

  return (
    <div className="relative z-10 min-h-screen px-6 pt-32 pb-20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="accent-text text-sm tracking-widest uppercase mb-3 opacity-60" style={{ color: isNight ? '#b8afd8' : '#9b7ba8' }}>✦ Expertise ✦</p>
          <h1 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{t('skills.title')}</h1>
          <p className="section-subtitle" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{t('skills.subtitle')}</p>
          <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
        </motion.div>

        {/* Skill groups */}
        <div className="space-y-8">
          {Object.entries(SKILL_GROUPS).map(([group, skills], gi) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: gi * 0.1 }}
              className="glass-card p-8"
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: GROUP_COLORS[group] }}
                >
                  {GROUP_ICONS[group]}
                </div>
                <div>
                  <h2 className="font-['Playfair_Display'] text-lg font-semibold" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>
                    {t(`skills.${group}`)}
                  </h2>
                  <p className="text-xs opacity-50" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
                    {skills.length} technologies
                  </p>
                </div>
              </div>

              {/* Circles grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
                {skills.map((skill, si) => (
                  <CircleSkill
                    key={skill.name}
                    skill={skill}
                    delay={si * 0.08}
                    isNight={isNight}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
