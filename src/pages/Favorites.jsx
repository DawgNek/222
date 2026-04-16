import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';

const FAVORITES = [
  { id: 1, cat: 'music', title: 'Weightless', creator: 'Marconi Union', desc: 'The most relaxing song ever created — proven by science.', emoji: '🎵', color: '#d9d3f7' },
  { id: 2, cat: 'music', title: 'Gymnopédie No.1', creator: 'Erik Satie', desc: 'Where silence becomes a melody.', emoji: '🎹', color: '#f6c6cf' },
  { id: 3, cat: 'music', title: 'Comptine d\'un autre été', creator: 'Yann Tiersen', desc: 'The soul of Amélie in three minutes.', emoji: '🎼', color: '#c9dcc7' },
  { id: 4, cat: 'books', title: 'The Little Prince', creator: 'Antoine de Saint-Exupéry', desc: '"What is essential is invisible to the eye."', emoji: '📖', color: '#e9d5a1' },
  { id: 5, cat: 'books', title: 'Norwegian Wood', creator: 'Haruki Murakami', desc: 'A love story that tastes like autumn leaves.', emoji: '🍂', color: '#f6c6cf' },
  { id: 6, cat: 'books', title: 'The Wind-Up Bird Chronicle', creator: 'Haruki Murakami', desc: 'Reality is stranger and more beautiful than fiction.', emoji: '📚', color: '#d9d3f7' },
  { id: 7, cat: 'films', title: 'Spirited Away', creator: 'Studio Ghibli', desc: 'A portal to a world more vivid than our own.', emoji: '🌊', color: '#c9dcc7' },
  { id: 8, cat: 'films', title: 'Amélie', creator: 'Jean-Pierre Jeunet', desc: 'A love letter to curiosity and small joys.', emoji: '🎬', color: '#e9d5a1' },
  { id: 9, cat: 'films', title: 'Princess Mononoke', creator: 'Studio Ghibli', desc: 'Nature and humanity locked in eternal dialogue.', emoji: '🌿', color: '#c9dcc7' },
  { id: 10, cat: 'places', title: 'Kyoto, Japan', creator: 'Ancient Capital', desc: 'Where tradition blooms alongside modernity.', emoji: '⛩️', color: '#f6c6cf' },
  { id: 11, cat: 'places', title: 'Hallstatt, Austria', creator: 'Alpine Village', desc: 'A painting that forgot to remain still.', emoji: '🏔️', color: '#d9d3f7' },
  { id: 12, cat: 'places', title: 'Hội An, Vietnam', creator: 'Lantern City', desc: 'Where every night feels like a dream.', emoji: '🏮', color: '#e9d5a1' },
];

const CATS = ['all', 'music', 'books', 'films', 'places'];
const CAT_ICONS = { all: '✨', music: '🎵', books: '📚', films: '🎬', places: '🗺️' };

function FavCard({ item, isNight, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass-card p-6 flex flex-col gap-3"
    >
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: `${item.color}30`, border: `1px solid ${item.color}50` }}
        >
          {item.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-['Playfair_Display'] font-semibold truncate" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>
            {item.title}
          </h3>
          <p className="text-xs accent-text opacity-60 truncate" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
            {item.creator}
          </p>
        </div>
      </div>
      <p className="text-sm leading-relaxed opacity-70 italic accent-text" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
        {item.desc}
      </p>
    </motion.div>
  );
}

export default function Favorites() {
  const { t } = useTranslation();
  const { isNight } = useTheme();
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? FAVORITES : FAVORITES.filter(f => f.cat === active);

  return (
    <div className="relative z-10 min-h-screen px-6 pt-32 pb-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="accent-text text-sm tracking-widest uppercase mb-3 opacity-60" style={{ color: isNight ? '#b8afd8' : '#9b7ba8' }}>✦ Curated ✦</p>
          <h1 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{t('favorites.title')}</h1>
          <p className="section-subtitle" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{t('favorites.subtitle')}</p>
          <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATS.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-['Cormorant'] font-semibold transition-all"
              style={{
                background: active === cat
                  ? 'linear-gradient(135deg, var(--rose), var(--lavender))'
                  : isNight ? 'rgba(217,211,247,0.07)' : 'rgba(246,198,207,0.15)',
                color: active === cat ? '#3a2d45' : isNight ? '#c8bfe8' : '#7a6585',
                border: `1px solid ${active === cat ? 'transparent' : isNight ? 'rgba(217,211,247,0.15)' : 'rgba(246,198,207,0.3)'}`,
              }}
            >
              <span>{CAT_ICONS[cat]}</span>
              <span>{t(`favorites.filter.${cat}`)}</span>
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
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-5"
          >
            {filtered.map((item, i) => (
              <FavCard key={item.id} item={item} isNight={isNight} delay={i * 0.06} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
