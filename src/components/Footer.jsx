import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { t } = useTranslation();
  const { isNight } = useTheme();

  return (
    <footer className="relative z-10 py-12 px-6 border-t" style={{ borderColor: isNight ? 'rgba(217,211,247,0.1)' : 'rgba(246,198,207,0.3)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/">
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <path d="M14 2 C18 2, 26 7, 25 14 C24 21, 18 26, 14 26 C10 26, 4 21, 3 14 C2 7, 10 2, 14 2Z" fill={isNight ? '#d9d3f7' : '#f6c6cf'} opacity="0.9" />
                <line x1="14" y1="3" x2="14" y2="25" stroke={isNight ? '#b8b0f0' : '#e8a0ad'} strokeWidth="1" />
              </svg>
              <span className="font-['Playfair_Display'] text-lg" style={{ color: isNight ? '#e8dff5' : '#3a2d45' }}>Shy Portfolio</span>
            </div>
          </Link>

          {/* Tagline */}
          <p className="accent-text italic text-sm opacity-60" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
            {t('footer.tagline')}
          </p>

          {/* Links */}
          <div className="flex items-center gap-5">
            {['/', '/projects', '/gallery', '/blog'].map((path, i) => {
              const labels = ['Home', 'Projects', 'Gallery', 'Blog'];
              return (
                <Link
                  key={path}
                  to={path}
                  className="text-xs tracking-wide opacity-60 hover:opacity-100 transition-opacity"
                  style={{ color: isNight ? '#c8bfe8' : '#7a6585', fontFamily: 'Cormorant, serif' }}
                >
                  {labels[i]}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center" style={{ borderColor: isNight ? 'rgba(217,211,247,0.07)' : 'rgba(246,198,207,0.2)' }}>
          <p className="text-xs opacity-40" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
            © {new Date().getFullYear()} Shy Portfolio. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
