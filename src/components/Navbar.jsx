import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';

const LANGUAGES = [
  { code: 'vi', flag: '🇻🇳', label: 'Tiếng Việt' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'zh', flag: '🇨🇳', label: '中文' },
  { code: 'ru', flag: '🇷🇺', label: 'Русский' },
  { code: 'ja', flag: '🇯🇵', label: '日本語' },
];

const NAV_LINKS = [
  { key: 'home', path: '/' },
  { key: 'projects', path: '/projects' },
  { key: 'skills', path: '/skills' },
  { key: 'gallery', path: '/gallery' },
  { key: 'blog', path: '/blog' },
  { key: 'favorites', path: '/favorites' },
  { key: 'nuoitoi', path: '/nuoitoi' },
  { key: 'about', path: '/about' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { isNight, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(i18n.language);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('shy-lang', code);
    setCurrentLang(code);
    setLangOpen(false);
  };

  const activeLang = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled
          ? isNight
            ? 'bg-[rgba(27,19,37,0.85)] backdrop-blur-xl border-b border-[rgba(217,211,247,0.1)]'
            : 'bg-[rgba(255,246,236,0.85)] backdrop-blur-xl border-b border-[rgba(246,198,207,0.3)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M14 2 C18 2, 26 7, 25 14 C24 21, 18 26, 14 26 C10 26, 4 21, 3 14 C2 7, 10 2, 14 2Z"
                fill={isNight ? '#d9d3f7' : '#f6c6cf'}
                opacity="0.9"
              />
              <line x1="14" y1="3" x2="14" y2="25" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="1" />
              <line x1="14" y1="9" x2="22" y2="13" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="0.8" />
              <line x1="14" y1="15" x2="22" y2="18" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="0.8" />
            </svg>
            <span
              className="font-['Playfair_Display'] text-xl font-semibold tracking-wide"
              style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
            >
              Shy
            </span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ key, path }) => (
            <Link
              key={key}
              to={path}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
              style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
            >
              {t(`nav.${key}`)}
            </Link>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLangOpen(p => !p)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-['Cormorant'] border transition-all ${
                isNight
                  ? 'border-[rgba(217,211,247,0.2)] bg-[rgba(217,211,247,0.07)] text-[#e8dff5]'
                  : 'border-[rgba(246,198,207,0.4)] bg-[rgba(246,198,207,0.2)] text-[#3a2d45]'
              }`}
            >
              <span className="text-base">{activeLang.flag}</span>
              <span>{activeLang.code.toUpperCase()}</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor" className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </motion.button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute right-0 mt-2 w-44 rounded-2xl overflow-hidden shadow-2xl border ${
                    isNight
                      ? 'bg-[#2a1f3d] border-[rgba(217,211,247,0.15)]'
                      : 'bg-white/90 backdrop-blur-xl border-[rgba(246,198,207,0.3)]'
                  }`}
                >
                  {LANGUAGES.map(lang => (
                    <motion.button
                      key={lang.code}
                      whileHover={{ x: 4 }}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-['Cormorant'] transition-colors ${
                        lang.code === currentLang
                          ? isNight ? 'bg-[rgba(217,211,247,0.15)] text-[#d9d3f7]' : 'bg-[rgba(246,198,207,0.3)] text-[#3a2d45]'
                          : isNight ? 'text-[#c8bfe8] hover:bg-[rgba(217,211,247,0.08)]' : 'text-[#5a4d65] hover:bg-[rgba(246,198,207,0.15)]'
                      }`}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.label}</span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
              isNight
                ? 'border-[rgba(217,211,247,0.2)] bg-[rgba(217,211,247,0.08)] text-[#e9d5a1]'
                : 'border-[rgba(246,198,207,0.4)] bg-[rgba(246,198,207,0.2)] text-[#e9a020]'
            }`}
            title={isNight ? t('theme.day') : t('theme.night')}
          >
            {isNight ? (
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>
              </svg>
            ) : (
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0zM7.05 18.36l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z"/>
              </svg>
            )}
          </motion.button>

          {/* Mobile menu */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileOpen(p => !p)}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                className="block h-0.5 rounded-full"
                style={{
                  width: i === 1 ? '16px' : '20px',
                  background: isNight ? '#d9d3f7' : '#3a2d45',
                }}
                animate={mobileOpen ? {
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y: i === 0 ? 6 : i === 2 ? -6 : 0,
                  opacity: i === 1 ? 0 : 1,
                } : {}}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden overflow-hidden border-t ${
              isNight ? 'bg-[#1b1325] border-[rgba(217,211,247,0.1)]' : 'bg-[rgba(255,246,236,0.95)] border-[rgba(246,198,207,0.3)]'
            }`}
          >
            <div className="px-6 py-4 space-y-3">
              {NAV_LINKS.map(({ key, path }) => (
                <Link
                  key={key}
                  to={path}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 nav-link text-lg ${location.pathname === path ? 'active' : ''}`}
                  style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}
                >
                  {t(`nav.${key}`)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
