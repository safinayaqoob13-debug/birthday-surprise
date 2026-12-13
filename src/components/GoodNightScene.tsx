import { AnimatePresence, motion } from 'motion/react';
import { Heart, Moon, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface GoodNightSceneProps {
  onReplay: () => void;
}

export function GoodNightScene({ onReplay }: GoodNightSceneProps) {
  const [dimmed, setDimmed] = useState(false);

  // Soft automatic fade-out curtain after peaceful reading dwell (can also be triggered via button)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDimmed(true);
    }, 11500);
    return () => clearTimeout(timer);
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 48 }, (_, i) => ({
      id: i,
      left: ((i * 67 + 9) % 96) + 2,
      top: ((i * 43 + 5) % 86) + 3,
      size: i % 6 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
      delay: (i * 0.35) % 4,
      duration: 2.6 + (i % 4) * 0.9,
    }));
  }, []);

  const fairyLights = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 5 + i * 6.9,
      top: 14 + Math.sin(i * 0.65) * 10 + 10,
      delay: (i * 0.3) % 2.4,
    }));
  }, []);

  const floatingHearts = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: 10 + i * 11,
      size: 12 + (i % 3) * 4,
      delay: i * 0.85,
      duration: 11 + (i % 4) * 2,
    }));
  }, []);

  const subtlePetals = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i,
      left: 6 + i * 9.5,
      delay: (i * 0.9) % 7,
      duration: 12 + (i % 4) * 2.5,
      sway: i % 2 === 0 ? 20 : -20,
    }));
  }, []);

  return (
    <section
      aria-label="Good Night Ending"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#040612] px-5 pt-20 pb-16 text-center"
    >
      {/* Dreamy Midnight Sky Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1B1142_0%,_#090C24_50%,_#03050F_100%)]"
      />

      {/* Twinkling Starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s) => (
          <div
            key={`gn-star-${s.id}`}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
            className="animate-star-twinkle absolute rounded-full bg-[#FAF4F8] shadow-[0_0_8px_rgba(250,244,248,0.85)]"
          />
        ))}
      </div>

      {/* Soft Fairy Lights */}
      <div aria-hidden="true" className="pointer-events-none absolute top-10 right-0 left-0 h-16 overflow-hidden">
        {fairyLights.map((b) => (
          <motion.div
            key={`gn-bulb-${b.id}`}
            animate={{ opacity: [0.3, 0.85, 0.3], scale: [0.9, 1.12, 0.9] }}
            transition={{ duration: 3.1, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: `${b.left}%`, top: `${b.top}px` }}
            className="absolute h-2 w-2 rounded-full bg-[#FFE7B3] shadow-[0_0_14px_3px_rgba(255,227,168,0.6)]"
          />
        ))}
      </div>

      {/* Glowing Moon */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -18, scale: 0.9 }}
        animate={{ opacity: dimmed ? 0.65 : 1, y: 0, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none relative z-10 mb-8 flex items-center justify-center"
      >
        <div className="animate-glow-pulse absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,241,210,0.28)_0%,rgba(246,184,208,0.12)_50%,transparent_75%)] blur-xl sm:h-52 sm:w-52" />
        <div className="relative h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFFDF7_0%,#F6E3C5_55%,#D6B59C_100%)] shadow-[0_0_55px_rgba(255,235,196,0.55)] sm:h-28 sm:w-28">
          {/* Subtle realistic moon surface shadows */}
          <div className="absolute top-4 left-5 h-4 w-4 rounded-full bg-[#D9C0A3]/35 blur-[1px]" />
          <div className="absolute right-6 bottom-5 h-6 w-6 rounded-full bg-[#C9AC8E]/30 blur-[1.5px]" />
          <div className="absolute top-10 right-4 h-3 w-3 rounded-full bg-[#D9C0A3]/30 blur-[1px]" />
        </div>
      </motion.div>

      {/* Subtle Floating Hearts & Flower Petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {floatingHearts.map((h) => (
          <motion.div
            key={`gn-heart-${h.id}`}
            initial={{ y: '106vh', opacity: 0 }}
            animate={{ y: '-12vh', opacity: [0, 0.55, 0.55, 0] }}
            transition={{ duration: h.duration, delay: h.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', left: `${h.left}%` }}
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#F6B8D0]/70 text-[#F6B8D0] drop-shadow-[0_0_8px_rgba(246,184,208,0.75)]"
            />
          </motion.div>
        ))}

        {subtlePetals.map((p) => (
          <motion.div
            key={`gn-petal-${p.id}`}
            initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: '106vh',
              x: [0, p.sway, -p.sway * 0.5, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.65, 0.65, 0],
            }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', left: `${p.left}%`, width: 11, height: 14 }}
          >
            <svg viewBox="0 0 24 30" className="h-full w-full">
              <path
                d="M12 2 C19 6, 22 15, 17 24 C14 28, 8 28, 5 23 C1 16, 4 7, 12 2 Z"
                fill="#F6B8D0"
                fillOpacity="0.65"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Peaceful Good Night Message -> Soft Fade-Out at the Very End */}
      <AnimatePresence mode="wait">
        {!dimmed ? (
          <motion.div
            key="goodnight-message"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mx-auto flex max-w-2xl flex-col items-center"
          >
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2 }}
              className="font-editorial text-rosegold-shimmer mb-6 text-4xl leading-tight font-semibold sm:text-6xl"
            >
              {BIRTHDAY_CONFIG.goodNight.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.6 }}
              className="glass-panel mb-6 rounded-2xl px-6 py-6 text-sm leading-relaxed text-[#FAF4F8]/92 sm:px-9 sm:py-7 sm:text-lg sm:leading-loose"
            >
              {BIRTHDAY_CONFIG.goodNight.body}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, delay: 1.1 }}
              className="font-editorial mb-9 text-2xl italic text-[#F6B8D0] sm:text-3xl"
            >
              {BIRTHDAY_CONFIG.goodNight.closing}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.5 }}
              className="flex flex-wrap items-center justify-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => setDimmed(true)}
                className="glass-panel inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#E8A89A]/45 px-6 py-2.5 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-[#E8A89A] uppercase transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1954]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fade Into Sleep</span>
              </button>

              <button
                type="button"
                onClick={onReplay}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#F6B8D0]/55 bg-gradient-to-r from-[#5E245E] to-[#8F356E] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-lg transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#F6B8D0]" aria-hidden="true" />
                <span>Replay Surprise</span>
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="soft-fade-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
            className="relative z-20 flex flex-col items-center"
          >
            <motion.p
              animate={{ opacity: [0.55, 0.95, 0.55] }}
              transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
              className="font-editorial mb-8 text-2xl italic text-[#F6B8D0]/90 sm:text-3xl"
            >
              {BIRTHDAY_CONFIG.goodNight.closing}
            </motion.p>

            <button
              type="button"
              onClick={onReplay}
              className="glass-panel inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E8A89A]/35 px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#E8A89A]/85 uppercase transition-colors hover:border-[#F6B8D0] hover:text-[#FAF4F8]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Watch Again</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
