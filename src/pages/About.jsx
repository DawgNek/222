import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const VALUES = [
  { icon: '🌸', title: 'Beauty First', desc: 'I believe every interface deserves to feel considered, warm, and alive — not just functional.' },
  { icon: '🌿', title: 'Slow & Intentional', desc: 'I work with deliberate calm. The best things grow slowly, shaped by patience and care.' },
  { icon: '✨', title: 'Craft Over Shortcuts', desc: 'Pixel-perfect details, smooth animations, accessible code — no corner is too small to care about.' },
  { icon: '🌙', title: 'Story-Driven', desc: 'Every project is a narrative. I design experiences that move people, not just interfaces that work.' },
];

const CONTACTS = [
  { label: 'Email', value: 'hello@shy.dev', icon: '✉️', href: 'mailto:hello@shy.dev' },
  { label: 'GitHub', value: 'github.com/shy', icon: '⌥', href: 'https://github.com' },
  { label: 'Twitter', value: '@shy_dev', icon: '◈', href: 'https://twitter.com' },
  { label: 'Figma', value: 'figma.com/@shy', icon: '◉', href: 'https://figma.com' },
];

function FadeIn({ children, delay = 0, direction = 'up' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const initial = direction === 'up' ? { opacity: 0, y: 30 } : direction === 'left' ? { opacity: 0, x: -30 } : { opacity: 0, x: 30 };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { isNight } = useTheme();

  return (
    <div className="relative z-10 min-h-screen px-6 pt-32 pb-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="accent-text text-sm tracking-widest uppercase mb-3 opacity-60" style={{ color: isNight ? '#b8afd8' : '#9b7ba8' }}>✦ About Me ✦</p>
          <h1 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>The Person Behind the Code</h1>
          <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
        </motion.div>

        {/* Intro block */}
        <div className="grid md:grid-cols-2 gap-10 mb-20 items-center">
          <FadeIn direction="left">
            <div className="glass-card p-8">
              <p className="font-['Playfair_Display'] text-xl italic mb-4" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>
                "I make things that feel like places you want to stay in."
              </p>
              <div className="w-12 h-px mb-5" style={{ background: 'linear-gradient(90deg, var(--rose), var(--lavender))' }} />
              <p className="text-sm leading-loose opacity-75" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
                I'm a frontend developer and creative technologist based in Vietnam, with a deep love for design systems, motion craft, and everything that sits at the intersection of art and engineering.
              </p>
              <p className="text-sm leading-loose opacity-75 mt-3" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
                When I'm not building things, I'm reading Murakami, listening to Erik Satie, photographing rain-soaked streets, or sketching illustrations in my notebook.
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Based in', value: 'Việt Nam 🇻🇳' },
                { label: 'Available for', value: 'Freelance & Collab' },
                { label: 'Languages', value: 'Vietnamese, English, Japanese (beginner)' },
                { label: 'Currently into', value: 'Web animation, Generative art, Sound design' },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-3">
                  <span className="text-xs tracking-widest uppercase mt-0.5 opacity-40 flex-shrink-0 w-24" style={{ color: isNight ? '#d9d3f7' : '#9b7ba8', fontFamily: 'Cormorant, serif' }}>{label}</span>
                  <span className="text-sm" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{value}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Values */}
        <FadeIn>
          <h2 className="font-['Playfair_Display'] text-2xl mb-8 text-center" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>What I Believe In</h2>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-5 mb-20">
          {VALUES.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -5 }} className="glass-card p-6 flex gap-4">
                <span className="text-2xl flex-shrink-0">{v.icon}</span>
                <div>
                  <h3 className="font-['Playfair_Display'] font-semibold mb-1" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{v.title}</h3>
                  <p className="text-sm leading-relaxed opacity-70" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>{v.desc}</p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Contact */}
        <FadeIn>
          <h2 className="font-['Playfair_Display'] text-2xl mb-8 text-center" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>Let's Connect</h2>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {CONTACTS.map((c, i) => (
            <FadeIn key={c.label} delay={i * 0.07}>
              <motion.a
                href={c.href}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card p-5 flex items-center gap-4 no-underline"
              >
                <span className="text-xl opacity-70">{c.icon}</span>
                <div>
                  <p className="text-xs tracking-widest uppercase opacity-40 mb-0.5" style={{ color: isNight ? '#d9d3f7' : '#9b7ba8', fontFamily: 'Cormorant, serif' }}>{c.label}</p>
                  <p className="text-sm font-medium" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{c.value}</p>
                </div>
                <span className="ml-auto text-xs opacity-30" style={{ color: isNight ? '#d9d3f7' : '#9b7ba8' }}>↗</span>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {/* CTA */}
        <FadeIn delay={0.2}>
          <div className="text-center">
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-full font-medium text-sm"
                style={{
                  background: 'linear-gradient(135deg, var(--rose), var(--lavender))',
                  color: '#3a2d45',
                  boxShadow: '0 8px 32px rgba(246,198,207,0.4)',
                }}
              >
                See My Work →
              </motion.button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
