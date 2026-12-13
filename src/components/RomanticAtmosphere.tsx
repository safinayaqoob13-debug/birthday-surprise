import { useMemo } from 'react';
import type { CSSProperties } from 'react';

interface RomanticAtmosphereProps {
  intensity?: 'subtle' | 'romantic' | 'festive';
}

interface PetalItem {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  colorFrom: string;
  colorTo: string;
  desktopOnly: boolean;
}

interface FloatingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  sway: number;
  desktopOnly: boolean;
}

interface GoldenSparkle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  desktopOnly: boolean;
}

const PETAL_GRADIENTS = [
  { from: '#C94265', to: '#8F1A3B' },
  { from: '#F6B8D0', to: '#C86D8E' },
  { from: '#E8A89A', to: '#B56368' },
  { from: '#E07094', to: '#94284E' },
];

export function RomanticAtmosphere({ intensity = 'romantic' }: RomanticAtmosphereProps) {
  const petalCount = intensity === 'subtle' ? 5 : intensity === 'romantic' ? 8 : 10;
  const heartCount = intensity === 'subtle' ? 4 : intensity === 'romantic' ? 6 : 8;
  const sparkleCount = intensity === 'subtle' ? 12 : 18;

  const sparkles = useMemo<GoldenSparkle[]>(() => {
    return Array.from({ length: sparkleCount }, (_, i) => ({
      id: i,
      left: ((i * 73 + 11) % 94) + 3,
      top: ((i * 41 + 7) % 86) + 3,
      size: i % 4 === 0 ? 3 : 2,
      delay: (i * 0.45) % 3.6,
      duration: 2.8 + (i % 3) * 0.85,
      desktopOnly: i % 2 === 1,
    }));
  }, [sparkleCount]);

  const petals = useMemo<PetalItem[]>(() => {
    return Array.from({ length: petalCount }, (_, i) => {
      const grad = PETAL_GRADIENTS[i % PETAL_GRADIENTS.length];
      return {
        id: i,
        left: 6 + (i * 88) / petalCount,
        size: 11 + (i % 3) * 3,
        duration: 12 + (i % 4) * 2.4,
        delay: -((i * 1.6) % 10),
        sway: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 8),
        colorFrom: grad.from,
        colorTo: grad.to,
        desktopOnly: i % 2 === 1,
      };
    });
  }, [petalCount]);

  const hearts = useMemo<FloatingHeart[]>(() => {
    const colors = ['#E6486E', '#F6B8D0', '#D93B62', '#F29BB5'];
    return Array.from({ length: heartCount }, (_, i) => ({
      id: i,
      left: 8 + (i * 84) / heartCount,
      size: 13 + (i % 3) * 3,
      duration: 13 + (i % 4) * 2.2,
      delay: -((i * 1.9) % 10),
      color: colors[i % colors.length],
      sway: (i % 2 === 0 ? 1 : -1) * (12 + (i % 3) * 6),
      desktopOnly: i >= 4 && i % 2 === 1,
    }));
  }, [heartCount]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Static Dreamy Romantic Bokeh Gradients (Zero repaint cost) */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-55 sm:h-96 sm:w-96"
        style={{
          background: 'radial-gradient(circle, rgba(246,184,208,0.14) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full opacity-55 sm:h-96 sm:w-96"
        style={{
          background: 'radial-gradient(circle, rgba(232,168,154,0.13) 0%, transparent 70%)',
        }}
      />

      {/* Corner Botanical Accents (Static SVG, zero runtime JS cost) */}
      <div className="pointer-events-none absolute -top-6 -left-6 opacity-22">
        <svg width="180" height="180" viewBox="0 0 210 210" fill="none">
          <defs>
            <radialGradient id="flowerGlowTL" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F6B8D0" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8F356E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="70" cy="70" r="68" fill="url(#flowerGlowTL)" />
          <path d="M42 140 C68 102, 86 72, 122 44" stroke="#E8A89A" strokeOpacity="0.45" strokeWidth="1.2" />
          <ellipse cx="86" cy="54" rx="18" ry="11" transform="rotate(-24 86 54)" fill="#F6B8D0" fillOpacity="0.32" />
          <ellipse cx="105" cy="72" rx="16" ry="10" transform="rotate(18 105 72)" fill="#E8A89A" fillOpacity="0.28" />
        </svg>
      </div>

      <div className="pointer-events-none absolute -right-8 -bottom-8 opacity-20">
        <svg width="190" height="190" viewBox="0 0 230 230" fill="none">
          <defs>
            <radialGradient id="flowerGlowBR" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8A89A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#5E245E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="74" fill="url(#flowerGlowBR)" />
          <path d="M190 90 C158 124, 136 154, 102 184" stroke="#F6B8D0" strokeOpacity="0.4" strokeWidth="1.2" />
          <ellipse cx="144" cy="146" rx="19" ry="11" transform="rotate(32 144 146)" fill="#E8A89A" fillOpacity="0.3" />
          <ellipse cx="122" cy="166" rx="16" ry="10" transform="rotate(-18 122 166)" fill="#F6B8D0" fillOpacity="0.26" />
        </svg>
      </div>

      {/* Lightweight CSS Twinkling Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={`sparkle-${sparkle.id}`}
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: `${sparkle.delay}s`,
            animationDuration: `${sparkle.duration}s`,
          }}
          className={`animate-star-twinkle absolute rounded-full ${
            sparkle.desktopOnly ? 'hidden sm:block' : ''
          } ${sparkle.id % 3 === 0 ? 'bg-[#FFE7B3]' : 'bg-[#FAF4F8]'}`}
        />
      ))}

      {/* Pure CSS GPU-Animated Rose Petals */}
      {petals.map((petal) => (
        <div
          key={`petal-${petal.id}`}
          style={
            {
              left: `${petal.left}%`,
              top: 0,
              width: petal.size,
              height: petal.size * 1.28,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
              '--sway': `${petal.sway}px`,
            } as CSSProperties
          }
          className={`animate-petal-fall absolute ${petal.desktopOnly ? 'hidden sm:block' : ''}`}
        >
          <svg viewBox="0 0 24 30" className="h-full w-full">
            <defs>
              <linearGradient id={`pgrad-${petal.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={petal.colorFrom} />
                <stop offset="100%" stopColor={petal.colorTo} />
              </linearGradient>
            </defs>
            <path
              d="M12 2 C19 6, 22 15, 17 24 C14 28, 8 28, 5 23 C1 16, 4 7, 12 2 Z"
              fill={`url(#pgrad-${petal.id})`}
              fillOpacity="0.86"
            />
          </svg>
        </div>
      ))}

      {/* Pure CSS GPU-Animated Floating Hearts (no expensive SVG drop-shadow filter) */}
      {hearts.map((heart) => (
        <div
          key={`heart-${heart.id}`}
          style={
            {
              left: `${heart.left}%`,
              top: 0,
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
              '--sway': `${heart.sway}px`,
            } as CSSProperties
          }
          className={`animate-heart-rise absolute ${heart.desktopOnly ? 'hidden sm:block' : ''}`}
        >
          <svg width={heart.size} height={heart.size} viewBox="0 0 24 24">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={heart.color}
              fillOpacity="0.72"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
