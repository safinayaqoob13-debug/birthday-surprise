import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Gift, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { romanticMusic } from '../audio/romanticMusic';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface SingleRingSurpriseSceneProps {
  onNext: () => void;
}

export function SingleRingSurpriseScene({ onNext }: SingleRingSurpriseSceneProps) {
  const [revealed, setRevealed] = useState(false);
  const [boxImgError, setBoxImgError] = useState(false);
  const [ringImgError, setRingImgError] = useState(false);

  const sparkles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 104 + (i % 3) * 24;
      return {
        id: i,
        tx: Math.round(Math.cos(angle) * radius),
        ty: Math.round(Math.sin(angle) * radius),
        size: 3 + (i % 3),
        delay: (i % 4) * 0.35,
      };
    });
  }, []);

  const handleRevealRing = () => {
    if (revealed) return;
    romanticMusic.playChime('ring');
    setRevealed(true);
  };

  return (
    <section
      aria-label="Single Ring Surprise"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-14 text-center sm:px-8"
    >
      {/* Warm Romantic Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(232,168,154,0.16)_0%,rgba(74,27,78,0.28)_36%,rgba(7,10,25,0.98)_76%)]"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-2.5 text-xs font-medium tracking-[0.26em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Step 6 · One Special Surprise
        </motion.p>

        {/* Single Visual Slot: Either Closed Velvet Gift Box OR ONE Single Diamond Ring */}
        <div className="relative my-5 flex min-h-[260px] w-full max-w-[320px] items-center justify-center sm:my-6 sm:min-h-[320px]">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.button
                key="closed-gift-box"
                type="button"
                onClick={handleRevealRing}
                aria-label="Click for surprise gift"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.35 } }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel relative aspect-square w-[248px] cursor-pointer overflow-hidden rounded-2xl border border-[#E8A89A]/45 bg-[#0D0816] p-2 shadow-[0_24px_75px_rgba(0,0,0,0.72)] transition-transform duration-200 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:w-[300px]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#090610]">
                  {!boxImgError ? (
                    <img
                      src={BIRTHDAY_CONFIG.images.giftClosed}
                      alt="Closed luxury velvet gift box with champagne rose-gold satin bow"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setBoxImgError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle,#361859,#070A19)]">
                      <Gift className="h-14 w-14 text-[#E8A89A]" aria-hidden="true" />
                    </div>
                  )}
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="the-one-single-ring"
                initial={{ opacity: 0, scale: 0.78, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center"
              >
                {/* Pure CSS Golden Particles Around the Single Ring */}
                <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-10">
                  {sparkles.map((p) => (
                    <div
                      key={p.id}
                      style={
                        {
                          position: 'absolute',
                          width: p.size,
                          height: p.size,
                          animationDelay: `${p.delay}s`,
                          '--tx': `${p.tx}px`,
                          '--ty': `${p.ty}px`,
                        } as CSSProperties
                      }
                      className="animate-ring-sparkle rounded-full bg-[#FFE3A8]"
                    />
                  ))}
                </div>

                {/* Warm Radial Aura (no expensive CSS blur filter) */}
                <div
                  aria-hidden="true"
                  className="animate-glow-pulse pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,227,168,0.34)_0%,rgba(246,184,208,0.16)_48%,transparent_74%)]"
                />

                {/* ONLY ONE RING IN THE ENTIRE SECTION */}
                <div className="relative z-20 h-56 w-56 overflow-hidden rounded-full border-2 border-[#E8A89A]/80 bg-[#1B0E36] p-1.5 shadow-[0_0_65px_rgba(246,184,208,0.34)] sm:h-72 sm:w-72">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#090610]">
                    {!ringImgError ? (
                      <motion.img
                        src={BIRTHDAY_CONFIG.images.singleDiamondRing}
                        alt="Single brilliant-cut solitaire diamond ring on deep velvet"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setRingImgError(true)}
                        initial={{ scale: 1.12 }}
                        animate={{ scale: 1.02 }}
                        transition={{ duration: 2.2, ease: 'easeOut' }}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle,#361859,#070A19)]">
                        <Sparkles className="h-16 w-16 text-[#FFE3A8]" aria-hidden="true" />
                      </div>
                    )}

                    {/* Delicate Pure CSS Diamond Sparkle Glint */}
                    <div
                      aria-hidden="true"
                      className="animate-ring-glint pointer-events-none absolute top-[44%] left-[44%] h-6 w-6"
                    >
                      <svg viewBox="0 0 24 24" className="h-full w-full fill-[#FFFFFF]">
                        <path d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Copy & Button */}
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="pre-surprise-copy"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <h2 className="font-editorial mb-3 text-3xl font-semibold text-[#FAF4F8] sm:text-5xl">
                I Kept One Secret Just For You
              </h2>
              <p className="mb-7 max-w-md text-sm text-[#F6B8D0]/85 sm:mb-8 sm:text-base">
                Tap below when you are ready to see what is waiting inside.
              </p>
              <button
                type="button"
                onClick={handleRevealRing}
                className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#F6B8D0]/80 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-7 py-3.5 text-xs font-semibold tracking-[0.15em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_12px_38px_rgba(246,184,208,0.32)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:px-9 sm:text-sm sm:tracking-[0.18em]"
              >
                <span>Click for Surprise 💍</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="ring-revealed-copy"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="flex max-w-2xl flex-col items-center"
            >
              <p className="font-editorial text-rosegold-shimmer mb-7 text-2xl leading-snug font-semibold sm:mb-8 sm:text-4xl">
                {BIRTHDAY_CONFIG.ringMessage}
              </p>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#E8A89A] bg-gradient-to-r from-[#E8A89A] via-[#F6B8D0] to-[#E8A89A] px-7 py-3.5 text-xs font-semibold tracking-[0.15em] whitespace-nowrap text-[#190A2E] uppercase shadow-[0_12px_38px_rgba(246,184,208,0.4)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#FAF4F8] focus-visible:outline-none sm:px-9 sm:text-sm sm:tracking-[0.18em]"
              >
                <span>Grand Celebration</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
