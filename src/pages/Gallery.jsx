import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';

const GALLERY = [
  { id: 1, label: 'Morning Bloom', caption: 'First light through cherry blossoms', color: 'linear-gradient(135deg, #f6c6cf 0%, #fde8d8 100%)', emoji: '🌸', tall: true },
  { id: 2, label: 'Moonlit Garden', caption: 'A garden under silver moonlight', color: 'linear-gradient(135deg, #d9d3f7 0%, #c4b8f5 100%)', emoji: '🌙', tall: false },
  { id: 3, label: 'Forest Path', caption: 'Where ancient trees whisper stories', color: 'linear-gradient(135deg, #c9dcc7 0%, #a8d5a2 100%)', emoji: '🌿', tall: false },
  { id: 4, label: 'Golden Hour', caption: 'The magic moment before dusk', color: 'linear-gradient(135deg, #e9d5a1 0%, #f5e5b8 100%)', emoji: '✨', tall: true },
  { id: 5, label: 'Rain Drops', caption: 'Poetry written in droplets', color: 'linear-gradient(135deg, #b8d4f0 0%, #d9d3f7 100%)', emoji: '💧', tall: false },
  { id: 6, label: 'Sakura Dreams', caption: 'Petals dancing in spring wind', color: 'linear-gradient(135deg, #f6c6cf 0%, #d9d3f7 100%)', emoji: '🌺', tall: false },
  { id: 7, label: 'Night Fireflies', caption: 'Stars that decided to live among us', color: 'linear-gradient(135deg, #2a1f3d 0%, #4a3570 100%)', emoji: '🌟', tall: true },
  { id: 8, label: 'Lavender Field', caption: 'Purple waves at sunset', color: 'linear-gradient(135deg, #d9d3f7 0%, #a89de8 100%)', emoji: '💜', tall: false },
  { id: 9, label: 'Tea Ceremony', caption: 'Stillness in every sip', color: 'linear-gradient(135deg, #c9dcc7 0%, #e9d5a1 100%)', emoji: '🍵', tall: false },
];

function GalleryItem({ item, isNight, onClick, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02, y: -4 }}
      onClick={() => onClick(item)}
      className={`relative overflow-hidden rounded-2xl cursor-pointer group ${item.tall ? 'row-span-2' : 'row-span-1'}`}
      style={{ minHeight: item.tall ? '280px' : '160px', background: item.color }}
    >
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <span className="text-5xl mb-3">{item.emoji}</span>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col items-end justify-end p-4"
        initial={{ opacity: 0, y: 8 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }}
      >
        <p className="text-white font-['Playfair_Display'] text-sm font-semibold text-right">{item.label}</p>
        <p className="text-white/70 text-xs italic font-['Cormorant'] text-right mt-0.5">{item.caption}</p>
      </motion.div>

      {/* Zoom icon */}
      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <svg width="12" height="12" fill="white" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </div>
    </motion.div>
  );
}

function Lightbox({ item, onClose, isNight }) {
  if (!item) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[5000] flex items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        onClick={e => e.stopPropagation()}
        className="relative max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl"
        style={{ background: item.color }}
      >
        <div className="aspect-[4/3] flex items-center justify-center">
          <span className="text-8xl">{item.emoji}</span>
        </div>
        <div className="p-6" style={{ background: isNight ? 'rgba(27,19,37,0.9)' : 'rgba(255,246,236,0.9)' }}>
          <h3 className="font-['Playfair_Display'] text-xl mb-1" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{item.label}</h3>
          <p className="accent-text italic opacity-70 text-sm" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{item.caption}</p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center text-white/80 hover:bg-black/50 transition-colors"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const { t } = useTranslation();
  const { isNight } = useTheme();
  const [selected, setSelected] = useState(null);

  return (
    <div className="relative z-10 min-h-screen px-6 pt-32 pb-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="accent-text text-sm tracking-widest uppercase mb-3 opacity-60" style={{ color: isNight ? '#b8afd8' : '#9b7ba8' }}>✦ Visual Stories ✦</p>
          <h1 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{t('gallery.title')}</h1>
          <p className="section-subtitle" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{t('gallery.subtitle')}</p>
          <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ gridAutoRows: '160px' }}>
          {GALLERY.map((item, i) => (
            <GalleryItem
              key={item.id}
              item={item}
              isNight={isNight}
              onClick={setSelected}
              delay={i * 0.06}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && <Lightbox item={selected} onClose={() => setSelected(null)} isNight={isNight} />}
      </AnimatePresence>
    </div>
  );
}
