import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';

const POSTS = [
  { id: 1, title: 'The Art of Slow Design', excerpt: 'How embracing slowness in design can create more meaningful, breathable experiences that truly connect with people.', date: '2024-11-12', read: 5, tags: ['design', 'philosophy'], emoji: '🌸' },
  { id: 2, title: 'CSS That Feels Like Poetry', excerpt: 'Exploring the expressive potential of modern CSS — from fluid typography to scroll-driven animations.', date: '2024-10-28', read: 7, tags: ['css', 'frontend'], emoji: '✨' },
  { id: 3, title: 'Building with Framer Motion', excerpt: 'A deep dive into creating cinematic page transitions and micro-interactions that delight without distracting.', date: '2024-10-05', read: 9, tags: ['animation', 'react'], emoji: '🎭' },
  { id: 4, title: 'Nature as a Design Mentor', excerpt: 'Studying how natural patterns — from fractals to growth cycles — can inspire more organic digital experiences.', date: '2024-09-17', read: 6, tags: ['design', 'nature'], emoji: '🌿' },
  { id: 5, title: 'The Quiet Power of Whitespace', excerpt: "Why negative space isn't empty at all, and how silence in design communicates what words cannot.", date: '2024-08-30', read: 4, tags: ['design', 'typography'], emoji: '🕊️' },
  { id: 6, title: 'Accessible Animations', excerpt: 'Creating motion that serves users, not just aesthetics — a guide to inclusive, respectful animation design.', date: '2024-07-22', read: 8, tags: ['a11y', 'animation'], emoji: '💫' },
];

const ALL_TAGS = ['all', 'design', 'frontend', 'css', 'animation', 'react', 'nature', 'typography', 'a11y', 'philosophy'];

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[999] h-0.5">
      <motion.div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, var(--rose), var(--lavender), var(--gold))',
        }}
        transition={{ duration: 0.05 }}
      />
    </div>
  );
}

function PostCard({ post, isNight, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      className="glass-card p-7 flex gap-5 cursor-pointer group"
    >
      <div className="text-4xl flex-shrink-0">{post.emoji}</div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
        <h3 className="font-['Playfair_Display'] text-xl font-semibold mb-2 group-hover:opacity-80 transition-opacity" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed mb-3 opacity-70 line-clamp-2" style={{ color: isNight ? '#c8bfe8' : '#5a4d65' }}>
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs opacity-50" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
          <span className="accent-text">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span>·</span>
          <span>{post.read} min read</span>
          <span className="ml-auto text-xs" style={{ color: isNight ? '#d9d3f7' : '#9b7ba8' }}>Read →</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Blog() {
  const { t } = useTranslation();
  const { isNight } = useTheme();
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('all');

  const filtered = POSTS.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === 'all' || p.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div className="relative z-10 min-h-screen px-6 pt-32 pb-20">
      <ReadingProgress />
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="accent-text text-sm tracking-widest uppercase mb-3 opacity-60" style={{ color: isNight ? '#b8afd8' : '#9b7ba8' }}>✦ Writings ✦</p>
          <h1 className="section-title mb-3" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>{t('blog.title')}</h1>
          <p className="section-subtitle" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>{t('blog.subtitle')}</p>
          <div className="w-24 h-px mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), var(--lavender), transparent)' }} />
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative mb-6"
        >
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('blog.search')}
            className="w-full px-5 py-3.5 rounded-full text-sm outline-none transition-all"
            style={{
              background: isNight ? 'rgba(42,31,61,0.6)' : 'rgba(255,246,236,0.8)',
              border: `1px solid ${isNight ? 'rgba(217,211,247,0.2)' : 'rgba(246,198,207,0.4)'}`,
              color: isNight ? '#e8dff5' : '#3a2d45',
              backdropFilter: 'blur(8px)',
            }}
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-40" style={{ color: isNight ? '#d9d3f7' : '#9b7ba8' }}>
            🔍
          </div>
        </motion.div>

        {/* Tag filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className="px-4 py-1.5 rounded-full text-xs font-['Cormorant'] font-semibold transition-all"
              style={{
                background: activeTag === tag
                  ? 'linear-gradient(135deg, var(--rose), var(--lavender))'
                  : isNight ? 'rgba(217,211,247,0.07)' : 'rgba(246,198,207,0.15)',
                color: activeTag === tag ? '#3a2d45' : isNight ? '#c8bfe8' : '#7a6585',
                border: `1px solid ${activeTag === tag ? 'transparent' : isNight ? 'rgba(217,211,247,0.15)' : 'rgba(246,198,207,0.3)'}`,
              }}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Posts */}
        <div className="space-y-5">
          {filtered.length === 0 ? (
            <div className="text-center py-20 opacity-50" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
              No posts found 🌸
            </div>
          ) : (
            filtered.map((post, i) => (
              <PostCard key={post.id} post={post} isNight={isNight} delay={i * 0.07} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
