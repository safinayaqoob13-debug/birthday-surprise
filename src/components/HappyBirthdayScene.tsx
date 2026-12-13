import { motion } from 'motion/react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface HappyBirthdaySceneProps {
  onNext: () => void;
}

export function HappyBirthdayScene({ onNext }: HappyBirthdaySceneProps) {
  const [imgError, setImgError] = useState(false);

  const subtleHearts = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i,
      left: 8 + i * 9,
      size: 12 + (i % 3) * 5,
      delay: i * 0.45,
      duration: 6 + (i % 4) * 1.4,
    }));
  }, []);

  return (
    <section
      aria-label="Happy Birthday My Love"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-16 pb-14 text-center"
    >
      {/* Romantic Couple Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070A19]">
        {!imgError ? (
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1.02, opacity: 0.68 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            src={BIRTHDAY_CONFIG.images.openingCouple}
            alt="Romantic couple standing beneath a starry night sky"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,_#2F154F_0%,_#070A19_75%)]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#070A19] via-[#130A29]/55 to-[#070A19]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(246,184,208,0.16)_0%,transparent_65%)]" />
      </div>

      {/* Subtle Floating Glowing Hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {subtleHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '105vh', opacity: 0 }}
            animate={{ y: '-12vh', opacity: [0, 0.72, 0.72, 0] }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ position: 'absolute', left: `${h.left}%` }}
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#F6B8D0]/80 text-[#F6B8D0] drop-shadow-[0_0_10px_rgba(246,184,208,0.8)]"
            />
          </motion.div>
        ))}
      </div>

      {/* Centered Greeting Reveal */}
      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 text-xs font-medium tracking-[0.28em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Today Is All About You
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial text-rosegold-shimmer mb-6 text-4xl leading-[1.08] font-semibold tracking-wide drop-shadow-[0_0_32px_rgba(246,184,208,0.4)] sm:text-6xl md:text-7xl"
        >
          Happy Birthday My Love ❤️
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#E8A89A]/80" />
          <Heart className="h-4 w-4 fill-[#F6B8D0] text-[#F6B8D0]" aria-hidden="true" />
          <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#E8A89A]/80" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55 }}
          className="glass-panel mb-10 max-w-xl rounded-2xl px-6 py-4 text-sm leading-relaxed text-[#FAF4F8]/90 sm:px-8 sm:py-5 sm:text-base"
        >
          Every moment tonight was crafted with love—open your letter to begin this journey.
        </motion.p>

        <motion.button
          type="button"
          onClick={onNext}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.65, delay: 0.72 }}
          className="group glass-panel inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#F6B8D0]/70 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-9 py-4 text-sm font-semibold tracking-[0.18em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_14px_45px_rgba(143,53,110,0.48)] transition-all hover:border-[#F6B8D0] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
        >
          <Sparkles className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
          <span>Open Your Love Letter</span>
          <ArrowRight className="h-4 w-4 text-[#E8A89A] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </motion.button>
      </div>
    </section>
  );
}
