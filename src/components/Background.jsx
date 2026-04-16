import { useEffect, useRef, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

// --- Floating leaves (day) ---
function FloatingLeaves() {
  const leaves = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    duration: 8 + Math.random() * 10,
    delay: Math.random() * 8,
    drift: (Math.random() - 0.5) * 120,
    size: 10 + Math.random() * 14,
    rotate: Math.random() * 360,
  })), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {leaves.map(l => (
        <div
          key={l.id}
          style={{
            position: 'absolute',
            left: `${l.left}%`,
            top: '-30px',
            '--drift': `${l.drift}px`,
            animation: `leafFloat ${l.duration}s ease-in-out ${l.delay}s infinite`,
            opacity: 0.6,
          }}
        >
          <svg width={l.size} height={l.size * 1.4} viewBox="0 0 14 20" fill="none">
            <path
              d="M7 1 C11 1, 14 5, 13 10 C12 15, 8 19, 7 19 C6 19, 2 15, 1 10 C0 5, 3 1, 7 1Z"
              fill={`hsl(${120 + Math.random() * 60},40%,70%)`}
              opacity="0.7"
            />
            <line x1="7" y1="2" x2="7" y2="18" stroke="rgba(100,140,100,0.5)" strokeWidth="0.7" />
          </svg>
        </div>
      ))}
    </div>
  );
}

// --- Rain (night) ---
function Rain() {
  const drops = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    height: 15 + Math.random() * 25,
    speed: 1.2 + Math.random() * 1.5,
    delay: Math.random() * 2,
    opacity: 0.2 + Math.random() * 0.35,
  })), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {drops.map(d => (
        <div
          key={d.id}
          style={{
            position: 'absolute',
            left: `${d.left}%`,
            top: 0,
            width: '1px',
            height: `${d.height}px`,
            background: `linear-gradient(to bottom, transparent, rgba(173,216,230,${d.opacity}))`,
            '--speed': `${d.speed}s`,
            '--delay': `${d.delay}s`,
            animation: `rainDrop ${d.speed}s linear ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// --- Fireflies (night) ---
function Fireflies() {
  const flies = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 90 + 5,
    top: Math.random() * 80 + 5,
    duration: 5 + Math.random() * 5,
    delay: Math.random() * 4,
    size: 4 + Math.random() * 4,
  })), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {flies.map(f => (
        <div
          key={f.id}
          style={{
            position: 'absolute',
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            borderRadius: '50%',
            background: '#ffe66d',
            boxShadow: `0 0 ${f.size * 2}px ${f.size}px rgba(255,230,109,0.6)`,
            '--duration': `${f.duration}s`,
            '--delay': `${f.delay}s`,
            animation: `fireflyFloat ${f.duration}s ease-in-out ${f.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// --- Light bloom particles ---
function BloomParticles({ isNight }) {
  const particles = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 150 + Math.random() * 250,
    color: isNight
      ? ['rgba(27,19,37,0)', 'rgba(42,31,61,0)', 'rgba(217,211,247,0.04)', 'rgba(246,198,207,0.03)'][i % 4]
      : ['rgba(246,198,207,0.12)', 'rgba(217,211,247,0.1)', 'rgba(201,220,199,0.1)', 'rgba(233,213,161,0.08)'][i % 4],
    duration: 8 + Math.random() * 6,
    delay: Math.random() * 4,
  })), [isNight]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${p.color} 0%, transparent 70%)`,
            transform: 'translate(-50%, -50%)',
            animation: `floatY ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function Background() {
  const { isNight } = useTheme();

  const dayGradient = 'radial-gradient(ellipse at 20% 20%, rgba(246,198,207,0.3) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(217,211,247,0.25) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(201,220,199,0.2) 0%, transparent 60%), linear-gradient(135deg, #fff6ec 0%, #fce8f0 40%, #ede8f8 70%, #eef4ee 100%)';
  const nightGradient = 'radial-gradient(ellipse at 20% 20%, rgba(42,31,61,0.8) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(27,19,37,0.9) 0%, transparent 50%), linear-gradient(135deg, #1b1325 0%, #2a1f3d 50%, #1b1325 100%)';

  return (
    <div
      className="fixed inset-0 z-0 transition-all duration-[1200ms]"
      style={{ background: isNight ? nightGradient : dayGradient }}
    >
      {/* Layer 2: Floating elements */}
      {isNight ? <Rain /> : <FloatingLeaves />}

      {/* Layer 3: Bloom particles */}
      <BloomParticles isNight={isNight} />

      {/* Night fireflies */}
      {isNight && <Fireflies />}
    </div>
  );
}
