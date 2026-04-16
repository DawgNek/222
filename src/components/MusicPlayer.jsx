import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const MusicContext = createContext();
export const useMusic = () => useContext(MusicContext);

// Generates a gentle procedural melody using Web Audio API
function createAmbientAudio(ctx) {
  // Master gain
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.connect(ctx.destination);

  // Reverb convolver (simple allpass-based)
  const reverb = ctx.createConvolver();
  const reverbLen = ctx.sampleRate * 3;
  const impulse = ctx.createBuffer(2, reverbLen, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < reverbLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / reverbLen, 2.5);
    }
  }
  reverb.buffer = impulse;
  reverb.connect(master);

  const dryGain = ctx.createGain();
  dryGain.gain.value = 0.5;
  dryGain.connect(master);

  const wetGain = ctx.createGain();
  wetGain.gain.value = 0.35;
  wetGain.connect(reverb);

  // Pentatonic scale (C major pentatonic)
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
  const bassNotes = [65.41, 73.42, 82.41, 98.00];

  function playNote(freq, time, duration, gainVal = 0.08, type = 'sine') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(dryGain);
    gain.connect(wetGain);
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(gainVal, time + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.start(time);
    osc.stop(time + duration + 0.1);
  }

  let t = ctx.currentTime + 0.5;
  const beat = 1.8;

  function scheduleBar() {
    // Melody
    const melody = [0, 2, 4, 2, 5, 4, 2, 0];
    melody.forEach((idx, i) => {
      if (Math.random() > 0.25) {
        const oct = Math.random() > 0.7 ? 2 : 1;
        playNote(notes[idx] * oct, t + i * beat * 0.5, beat * 0.4, 0.06 + Math.random() * 0.03);
      }
    });

    // Bass pad
    bassNotes.forEach((freq, i) => {
      if (Math.random() > 0.5) {
        playNote(freq, t + i * beat * 2, beat * 3.5, 0.04, 'triangle');
      }
    });

    t += beat * 4;
  }

  // Schedule multiple bars ahead
  const interval = setInterval(() => {
    scheduleBar();
  }, 3000);

  scheduleBar();
  scheduleBar();

  return { master, interval };
}

export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const audioCtxRef = useRef(null);
  const masterRef = useRef(null);
  const intervalRef = useRef(null);

  const toggleMusic = () => {
    if (!isPlaying) {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        const { master, interval } = createAmbientAudio(audioCtxRef.current);
        masterRef.current = master;
        intervalRef.current = interval;
      } else if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      masterRef.current?.gain.linearRampToValueAtTime(volume * 0.3, audioCtxRef.current.currentTime + 1.5);
      setIsPlaying(true);
    } else {
      masterRef.current?.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 1.5);
      setTimeout(() => audioCtxRef.current?.suspend(), 1600);
      setIsPlaying(false);
    }
  };

  const changeVolume = (v) => {
    setVolume(v);
    if (isPlaying && masterRef.current && audioCtxRef.current) {
      masterRef.current.gain.linearRampToValueAtTime(v * 0.3, audioCtxRef.current.currentTime + 0.3);
    }
  };

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
      audioCtxRef.current?.close();
    };
  }, []);

  return (
    <MusicContext.Provider value={{ isPlaying, toggleMusic, volume, changeVolume }}>
      {children}
    </MusicContext.Provider>
  );
}

export function MusicPlayer() {
  const { isPlaying, toggleMusic, volume, changeVolume } = useMusic();
  const { isNight } = useTheme();
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-[900] flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: isNight ? 'rgba(42,31,61,0.85)' : 'rgba(255,246,236,0.9)',
              backdropFilter: 'blur(16px)',
              border: `1px solid ${isNight ? 'rgba(217,211,247,0.15)' : 'rgba(246,198,207,0.4)'}`,
              boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            }}
          >
            <span className="text-xs font-['Cormorant'] opacity-60" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
              {isPlaying ? '♪ Playing...' : '♪ Paused'}
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={e => changeVolume(parseFloat(e.target.value))}
              className="w-20 h-1 accent-[#f6c6cf]"
              style={{ cursor: 'none' }}
            />
            <span className="text-xs opacity-40" style={{ color: isNight ? '#c8bfe8' : '#7a6585' }}>
              {Math.round(volume * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main toggle button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMusic}
        onContextMenu={e => { e.preventDefault(); setExpanded(p => !p); }}
        className="relative w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
        style={{
          background: isNight ? 'rgba(42,31,61,0.85)' : 'rgba(255,246,236,0.9)',
          backdropFilter: 'blur(16px)',
          border: `1px solid ${isNight ? 'rgba(217,211,247,0.2)' : 'rgba(246,198,207,0.5)'}`,
          boxShadow: isPlaying
            ? isNight ? '0 0 20px rgba(217,211,247,0.3)' : '0 0 20px rgba(246,198,207,0.5)'
            : '0 4px 16px rgba(0,0,0,0.1)',
        }}
        title="Click to toggle music · Right-click for volume"
      >
        {/* Pulse ring when playing */}
        {isPlaying && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: `1px solid ${isNight ? '#d9d3f7' : '#f6c6cf'}` }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        )}

        {/* Music bars animation */}
        <div className="flex items-end gap-0.5 h-5">
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              className="w-1 rounded-full"
              style={{ background: isNight ? '#d9d3f7' : '#f6c6cf' }}
              animate={isPlaying ? {
                height: ['4px', `${8 + i * 4}px`, '4px'],
              } : { height: '4px' }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </motion.button>
    </motion.div>
  );
}
