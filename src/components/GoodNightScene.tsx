import { AnimatePresence, motion } from 'motion/react';
import { Heart, Moon, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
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
    return Array.from({ length: 32 }, (_, i) => ({
      id: i,
      left: ((i * 67 + 9) % 94) + 3,
      top: ((i * 43 + 5) % 84) + 4,
      size: i % 5 === 0 ? 3 : 2,
      delay: (i * 0.35) % 4,
      duration: 2.8 + (i % 4) * 0.9,
      desktopOnly: i % 2 === 1,
    }));
  }, []);

  const fairyLights = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: 6 + i * 8,
      top: 14 + Math.sin(i * 0.65) * 10 + 10,
      delay: (i * 0.3) % 2.4,
      desktopOnly: i % 2 === 1 && i > 6,
    }));
  }, []);

  const floatingHearts = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      left: 12 + i * 15,
      size: 13 + (i % 3) * 3,
      delay: -((i * 1.8) % 9),
      duration: 11 + (i % 3) * 2,
      sway: (i % 2 === 0 ? 1 : -1) * 12,
      desktopOnly: i >= 4,
    }));
  }, []);

  const subtlePetals = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => ({
      id: i,
      left: 8 + i * 13,
      delay: -((i * 1.9) % 9),
      duration: 12 + (i % 3) * 2.4,
      sway: i % 2 === 0 ? 18 : -18,
      desktopOnly: i >= 4,
    }));
  }, []);

  return (
    <section
      aria-label="Good Night Ending"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#040612] px-4 pt-20 pb-14 text-center sm:px-8"
    >
      {/* Dreamy Midnight Sky Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1B1142_0%,_#090C24_50%,_#03050F_100%)]"
      />

      {/* Twinkling Starfield (Pure CSS) */}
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
            className={`animate-star-twinkle absolute rounded-full bg-[#FAF4F8] ${
              s.desktopOnly ? 'hidden sm:block' : ''
            }`}
          />
        ))}
      </div>

      {/* Soft Fairy Lights (Pure CSS) */}
      <div aria-hidden="true" className="pointer-events-none absolute top-10 right-0 left-0 h-16 overflow-hidden">
        {fairyLights.map((b) => (
          <div
            key={`gn-bulb-${b.id}`}
            style={{
              left: `${b.left}%`,
              top: `${b.top}px`,
              animationDelay: `${b.delay}s`,
            }}
            className={`animate-fairy-twinkle absolute h-2 w-2 rounded-full bg-[#FFE7B3] ${
              b.desktopOnly ? 'hidden sm:block' : ''
            }`}
          />
        ))}
      </div>

      {/* Glowing Moon */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -14, scale: 0.92 }}
        animate={{ opacity: dimmed ? 0.65 : 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none relative z-10 mb-7 flex items-center justify-center sm:mb-8"
      >
        <div className="animate-glow-pulse absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,241,210,0.24)_0%,rgba(246,184,208,0.1)_48%,transparent_74%)] sm:h-52 sm:w-52" />
        <div className="relative h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFFDF7_0%,#F6E3C5_55%,#D6B59C_100%)] shadow-[0_0_45px_rgba(255,235,196,0.45)] sm:h-28 sm:w-28">
          <div className="absolute top-4 left-5 h-4 w-4 rounded-full bg-[#D9C0A3]/35" />
          <div className="absolute right-6 bottom-5 h-6 w-6 rounded-full bg-[#C9AC8E]/30" />
          <div className="absolute top-10 right-4 h-3 w-3 rounded-full bg-[#D9C0A3]/30" />
        </div>
      </motion.div>

      {/* Subtle Floating Hearts & Flower Petals (Pure CSS GPU) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {floatingHearts.map((h) => (
          <div
            key={`gn-heart-${h.id}`}
            style={
              {
                position: 'absolute',
                left: `${h.left}%`,
                top: 0,
                animationDuration: `${h.duration}s`,
                animationDelay: `${h.delay}s`,
                '--sway': `${h.sway}px`,
              } as CSSProperties
            }
            className={`animate-heart-rise ${h.desktopOnly ? 'hidden sm:block' : ''}`}
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#F6B8D0]/70 text-[#F6B8D0]"
            />
          </div>
        ))}

        {subtlePetals.map((p) => (
          <div
            key={`gn-petal-${p.id}`}
            style={
              {
                position: 'absolute',
                left: `${p.left}%`,
                top: 0,
                width: 11,
                height: 14,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                '--sway': `${p.sway}px`,
              } as CSSProperties
            }
            className={`animate-petal-fall ${p.desktopOnly ? 'hidden sm:block' : ''}`}
          >
            <svg viewBox="0 0 24 30" className="h-full w-full">
              <path
                d="M12 2 C19 6, 22 15, 17 24 C14 28, 8 28, 5 23 C1 16, 4 7, 12 2 Z"
                fill="#F6B8D0"
                fillOpacity="0.65"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Peaceful Good Night Message -> Soft Fade-Out at the Very End */}
      <AnimatePresence mode="wait">
        {!dimmed ? (
          <motion.div
            key="goodnight-message"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mx-auto flex max-w-2xl flex-col items-center"
          >
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="font-editorial text-rosegold-shimmer mb-5 text-4xl leading-tight font-semibold sm:mb-6 sm:text-6xl"
            >
              {BIRTHDAY_CONFIG.goodNight.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="glass-panel mb-5 rounded-2xl px-5 py-5 text-sm leading-relaxed text-[#FAF4F8]/92 sm:mb-6 sm:px-9 sm:py-7 sm:text-lg sm:leading-loose"
            >
              {BIRTHDAY_CONFIG.goodNight.body}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.6 }}
              className="font-editorial mb-8 text-2xl italic text-[#F6B8D0] sm:mb-9 sm:text-3xl"
            >
              {BIRTHDAY_CONFIG.goodNight.closing}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={() => setDimmed(true)}
                className="glass-panel inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#E8A89A]/45 px-5 py-2.5 text-xs font-medium tracking-[0.14em] whitespace-nowrap text-[#E8A89A] uppercase transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1954]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:px-6"
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fade Into Sleep</span>
              </button>

              <button
                type="button"
                onClick={onReplay}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#F6B8D0]/55 bg-gradient-to-r from-[#5E245E] to-[#8F356E] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-lg transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:px-6"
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
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="relative z-20 flex flex-col items-center"
          >
            <p className="animate-glow-pulse font-editorial mb-8 text-2xl italic text-[#F6B8D0]/90 sm:text-3xl">
              {BIRTHDAY_CONFIG.goodNight.closing}
            </p>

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
