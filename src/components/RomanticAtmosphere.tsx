import { motion } from 'motion/react';
import { useMemo } from 'react';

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
  rotateStart: number;
}

interface BokehLight {
  id: number;
  left: number;
  top: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

interface FloatingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  sway: number;
}

interface GoldenSparkle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
}

const PETAL_GRADIENTS = [
  { from: '#C94265', to: '#8F1A3B' },
  { from: '#F6B8D0', to: '#C86D8E' },
  { from: '#E8A89A', to: '#B56368' },
  { from: '#E07094', to: '#94284E' },
];

export function RomanticAtmosphere({ intensity = 'romantic' }: RomanticAtmosphereProps) {
  const petalCount = intensity === 'subtle' ? 8 : intensity === 'romantic' ? 14 : 20;
  const heartCount = intensity === 'subtle' ? 5 : intensity === 'romantic' ? 9 : 14;
  const sparkleCount = intensity === 'subtle' ? 22 : 34;
  const bokehCount = intensity === 'subtle' ? 5 : 8;

  const bokehLights = useMemo<BokehLight[]>(() => {
    const colors = [
      'rgba(246, 184, 208, 0.14)',
      'rgba(232, 168, 154, 0.14)',
      'rgba(255, 222, 168, 0.11)',
      'rgba(182, 70, 115, 0.16)',
    ];
    return Array.from({ length: bokehCount }, (_, i) => ({
      id: i,
      left: (i * 17 + 8) % 90,
      top: (i * 23 + 10) % 80,
      size: 90 + (i % 4) * 55,
      color: colors[i % colors.length],
      duration: 9 + (i % 4) * 3,
      delay: i * 0.7,
    }));
  }, [bokehCount]);

  const sparkles = useMemo<GoldenSparkle[]>(() => {
    return Array.from({ length: sparkleCount }, (_, i) => ({
      id: i,
      left: ((i * 73 + 11) % 96) + 2,
      top: ((i * 41 + 7) % 86) + 2,
      size: i % 5 === 0 ? 3.5 : i % 2 === 0 ? 2.5 : 1.5,
      delay: (i * 0.45) % 4,
      duration: 2.6 + (i % 4) * 0.85,
    }));
  }, [sparkleCount]);

  const petals = useMemo<PetalItem[]>(() => {
    return Array.from({ length: petalCount }, (_, i) => {
      const grad = PETAL_GRADIENTS[i % PETAL_GRADIENTS.length];
      return {
        id: i,
        left: (i * 100) / petalCount + ((i % 3) - 1) * 2.5,
        size: 11 + (i % 4) * 3,
        duration: 11 + (i % 5) * 2.3,
        delay: (i * 0.85) % 9,
        sway: (i % 2 === 0 ? 1 : -1) * (22 + (i % 4) * 12),
        colorFrom: grad.from,
        colorTo: grad.to,
        rotateStart: (i * 47) % 360,
      };
    });
  }, [petalCount]);

  const hearts = useMemo<FloatingHeart[]>(() => {
    const colors = ['#E6486E', '#F6B8D0', '#D93B62', '#F29BB5'];
    return Array.from({ length: heartCount }, (_, i) => ({
      id: i,
      left: 6 + ((i * 93) / heartCount),
      size: 12 + (i % 4) * 4,
      duration: 12 + (i % 5) * 2.2,
      delay: (i * 1.15) % 9,
      color: colors[i % colors.length],
      sway: (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 8),
    }));
  }, [heartCount]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Dreamy Soft Romantic Bokeh Lights */}
      {bokehLights.map((b) => (
        <motion.div
          key={`bokeh-${b.id}`}
          animate={{
            y: [0, -18, 8, 0],
            x: [0, 12, -10, 0],
            opacity: [0.45, 0.85, 0.45],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 72%)`,
          }}
          className="rounded-full blur-xl"
        />
      ))}

      {/* Soft Glowing Botanical Flowers With Subtle Movement */}
      <motion.div
        animate={{ rotate: [-2.5, 2.5, -2.5], scale: [1, 1.04, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-6 -left-6 origin-top-left opacity-26"
      >
        <svg width="210" height="210" viewBox="0 0 210 210" fill="none">
          <defs>
            <radialGradient id="flowerGlowTL" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F6B8D0" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#8F356E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="70" cy="70" r="68" fill="url(#flowerGlowTL)" />
          <path
            d="M42 140 C68 102, 86 72, 122 44"
            stroke="#E8A89A"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          <ellipse cx="86" cy="54" rx="18" ry="11" transform="rotate(-24 86 54)" fill="#F6B8D0" fillOpacity="0.34" />
          <ellipse cx="105" cy="72" rx="16" ry="10" transform="rotate(18 105 72)" fill="#E8A89A" fillOpacity="0.3" />
          <ellipse cx="64" cy="76" rx="15" ry="9" transform="rotate(-52 64 76)" fill="#F6B8D0" fillOpacity="0.26" />
        </svg>
      </motion.div>

      <motion.div
        animate={{ rotate: [2.5, -2.5, 2.5], scale: [1, 1.04, 1] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-8 -bottom-8 origin-bottom-right opacity-24"
      >
        <svg width="230" height="230" viewBox="0 0 230 230" fill="none">
          <defs>
            <radialGradient id="flowerGlowBR" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8A89A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#5E245E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="74" fill="url(#flowerGlowBR)" />
          <path
            d="M190 90 C158 124, 136 154, 102 184"
            stroke="#F6B8D0"
            strokeOpacity="0.42"
            strokeWidth="1.2"
          />
          <ellipse cx="144" cy="146" rx="19" ry="11" transform="rotate(32 144 146)" fill="#E8A89A" fillOpacity="0.32" />
          <ellipse cx="122" cy="166" rx="16" ry="10" transform="rotate(-18 122 166)" fill="#F6B8D0" fillOpacity="0.28" />
        </svg>
      </motion.div>

      {/* Tiny Golden Sparkles & Twinkling Stars */}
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
            sparkle.id % 3 === 0
              ? 'bg-[#FFE7B3] shadow-[0_0_9px_rgba(255,231,179,0.9)]'
              : 'bg-[#FAF4F8] shadow-[0_0_8px_rgba(250,244,248,0.8)]'
          }`}
        />
      ))}

      {/* Realistic Shaded Floating Rose Petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          initial={{ y: '-8vh', x: 0, rotate: petal.rotateStart, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, petal.sway, -petal.sway * 0.55, petal.sway * 0.35, 0],
            rotate: [petal.rotateStart, petal.rotateStart + 180, petal.rotateStart + 360],
            opacity: [0, 0.85, 0.85, 0.45, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size * 1.28,
          }}
        >
          <svg viewBox="0 0 24 30" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
            <defs>
              <linearGradient id={`pgrad-${petal.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={petal.colorFrom} />
                <stop offset="100%" stopColor={petal.colorTo} />
              </linearGradient>
            </defs>
            <path
              d="M12 2 C19 6, 22 15, 17 24 C14 28, 8 28, 5 23 C1 16, 4 7, 12 2 Z"
              fill={`url(#pgrad-${petal.id})`}
              fillOpacity="0.88"
            />
            <path
              d="M12 4 C14.5 9.5, 14.5 16.5, 11 23"
              stroke="#FAF4F8"
              strokeOpacity="0.18"
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}

      {/* Soft Luminous Red & Pink Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          initial={{ y: '108vh', x: 0, scale: 0.75, opacity: 0 }}
          animate={{
            y: '-12vh',
            x: [0, heart.sway, -heart.sway * 0.5, 0],
            scale: [0.75, 1.05, 0.88],
            opacity: [0, 0.55, 0.55, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            style={{ filter: `drop-shadow(0 0 8px ${heart.color})` }}
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={heart.color}
              fillOpacity="0.72"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
