import { motion } from 'motion/react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface HappyBirthdaySceneProps {
  onNext: () => void;
}

export function HappyBirthdayScene({ onNext }: HappyBirthdaySceneProps) {
  const [imgError, setImgError] = useState(false);
  const [clicked, setClicked] = useState(false);

  const subtleHearts = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      left: 10 + i * 16,
      size: 13 + (i % 3) * 3,
      delay: -(i * 1.4),
      duration: 9 + (i % 3) * 1.8,
      sway: i % 2 === 0 ? 12 : -12,
      desktopOnly: i >= 4,
    }));
  }, []);

  const handleAction = () => {
    if (clicked) return;
    setClicked(true);
    onNext();
  };

  return (
    <section
      aria-label="Happy Birthday My Love"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-10 text-center sm:px-8"
    >
      {/* Romantic Couple Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070A19]">
        {!imgError ? (
          <motion.img
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.68, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            src={BIRTHDAY_CONFIG.images.openingCouple}
            alt="Romantic couple standing beneath a starry night sky"
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,_#2F154F_0%,_#070A19_75%)]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#070A19] via-[#130A29]/55 to-[#070A19]/78" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(246,184,208,0.16)_0%,transparent_65%)]" />
      </div>

      {/* Lightweight CSS Floating Hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {subtleHearts.map((h) => (
          <div
            key={h.id}
            style={
              {
                left: `${h.left}%`,
                top: 0,
                animationDuration: `${h.duration}s`,
                animationDelay: `${h.delay}s`,
                '--sway': `${h.sway}px`,
              } as CSSProperties
            }
            className={`animate-heart-rise absolute ${h.desktopOnly ? 'hidden sm:block' : ''}`}
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#F6B8D0]/80 text-[#F6B8D0]"
            />
          </div>
        ))}
      </div>

      {/* Perfectly Centered Responsive Greeting Container */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-4 sm:gap-5">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-xs font-medium tracking-[0.26em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Today Is All About You
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial text-rosegold-shimmer w-full px-1 text-[2.2rem] leading-[1.1] font-semibold tracking-wide sm:text-6xl md:text-7xl"
        >
          Happy Birthday My Love ❤️
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="flex items-center justify-center gap-4"
        >
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#E8A89A]/80 sm:w-16" />
          <Heart className="h-4 w-4 fill-[#F6B8D0] text-[#F6B8D0]" aria-hidden="true" />
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#E8A89A]/80 sm:w-16" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="glass-panel w-full max-w-lg rounded-2xl px-5 py-4 text-sm leading-relaxed text-[#FAF4F8]/92 sm:px-8 sm:py-5 sm:text-base"
        >
          Every moment tonight was crafted with love—open your letter to begin this journey.
        </motion.p>

        <motion.button
          type="button"
          onClick={handleAction}
          disabled={clicked}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45 }}
          className="group mt-2 inline-flex min-h-[50px] w-full max-w-[304px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#F6B8D0]/70 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-6 py-3.5 text-xs font-semibold tracking-[0.13em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_12px_36px_rgba(143,53,110,0.45)] transition-transform duration-200 hover:scale-[1.02] hover:border-[#F6B8D0] active:scale-[0.98] disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:w-auto sm:max-w-none sm:px-9 sm:text-sm sm:tracking-[0.18em]"
        >
          <Sparkles className="h-4 w-4 shrink-0 text-[#F6B8D0]" aria-hidden="true" />
          <span>Open Your Love Letter</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#E8A89A] transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.button>
      </div>
    </section>
  );
}
