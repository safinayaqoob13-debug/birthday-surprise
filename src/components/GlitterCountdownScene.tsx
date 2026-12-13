import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';

interface GlitterCountdownSceneProps {
  onComplete: () => void;
}

interface GlitterSpeck {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

export function GlitterCountdownScene({ onComplete }: GlitterCountdownSceneProps) {
  const [count, setCount] = useState<3 | 2 | 1>(3);

  const glitterSpecks = useMemo<GlitterSpeck[]>(() => {
    const colors = ['#FFE7B3', '#F6B8D0', '#E8A89A', '#FAF4F8', '#FFD28A'];
    return Array.from({ length: 68 }, (_, i) => ({
      id: i,
      left: ((i * 37 + 9) % 96) + 2,
      top: ((i * 53 + 5) % 94) + 3,
      size: i % 6 === 0 ? 5 : i % 3 === 0 ? 3.5 : 2,
      delay: (i * 0.17) % 2.4,
      duration: 1.4 + (i % 5) * 0.45,
      color: colors[i % colors.length],
    }));
  }, []);

  useEffect(() => {
    if (count === 3) {
      const t = window.setTimeout(() => setCount(2), 1000);
      return () => clearTimeout(t);
    }
    if (count === 2) {
      const t = window.setTimeout(() => setCount(1), 1000);
      return () => clearTimeout(t);
    }
    if (count === 1) {
      const t = window.setTimeout(() => onComplete(), 1000);
      return () => clearTimeout(t);
    }
  }, [count, onComplete]);

  return (
    <section
      aria-label="Glitter Countdown"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#070A19] px-5 py-16 text-center"
    >
      {/* Dreamy Midnight Nebula Radial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(143,53,110,0.28)_0%,rgba(24,12,48,0.88)_45%,rgba(7,10,25,1)_85%)]"
      />

      {/* Shimmering Champagne & Rose-Gold Glitter Field */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {glitterSpecks.map((speck) => (
          <motion.div
            key={speck.id}
            animate={{
              opacity: [0.1, 1, 0.2],
              scale: [0.6, 1.35, 0.7],
              y: [0, -10, 0],
            }}
            transition={{
              duration: speck.duration,
              delay: speck.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              left: `${speck.left}%`,
              top: `${speck.top}%`,
              width: speck.size,
              height: speck.size,
              backgroundColor: speck.color,
              boxShadow: `0 0 ${speck.size * 3.2}px ${speck.color}`,
            }}
            className="rounded-full"
          />
        ))}
      </div>

      {/* Glowing Center Aura Behind Countdown Numeral */}
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,227,168,0.24)_0%,rgba(246,184,208,0.14)_45%,transparent_72%)] blur-2xl sm:h-88 sm:w-88"
      />

      {/* Sequential 3...2...1 Countdown */}
      <div className="relative z-20 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`glitter-num-${count}`}
            initial={{ opacity: 0, scale: 0.58 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.58, 1.04, 1.14, 1.32] }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            transition={{ duration: 0.9, times: [0, 0.24, 0.74, 1], ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <p className="mb-4 text-xs font-medium tracking-[0.34em] text-[#E8A89A] uppercase sm:text-sm">
              Your Surprise Begins
            </p>
            <span className="font-editorial text-rosegold-shimmer text-8xl font-bold drop-shadow-[0_0_48px_rgba(255,227,168,0.55)] sm:text-[10.5rem]">
              {count}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
