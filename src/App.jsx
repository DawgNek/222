import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './i18n';

import { ThemeProvider } from './context/ThemeContext';
import { MusicProvider, MusicPlayer } from './components/MusicPlayer';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Favorites from './pages/Favorites';
import NuoiToi from './pages/NuoiToi';
import About from './pages/About';
import NotFound from './pages/NotFound';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/nuoitoi" element={<NuoiToi />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppInner() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      {!loading && (
        <>
          <Cursor />
          <Background />
          <div className="relative z-10">
            <Navbar />
            <main><AnimatedRoutes /></main>
            <Footer />
          </div>
          <MusicPlayer />
          <ScrollToTop />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MusicProvider>
          <AppInner />
        </MusicProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
