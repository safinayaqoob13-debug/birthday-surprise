import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Gift, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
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
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2;
      const radius = 108 + (i % 4) * 28;
      return {
        id: i,
        tx: Math.cos(angle) * radius,
        ty: Math.sin(angle) * radius,
        size: 2.5 + (i % 4) * 1.4,
        delay: (i % 6) * 0.14,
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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-16 text-center sm:px-8"
    >
      {/* Warm Romantic Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(232,168,154,0.16)_0%,rgba(74,27,78,0.28)_36%,rgba(7,10,25,0.98)_76%)]"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 text-xs font-medium tracking-[0.26em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Step 6 · One Special Surprise
        </motion.p>

        {/* Single Visual Slot: Either Closed Velvet Gift Box OR ONE Single Diamond Ring */}
        <div className="relative my-6 flex min-h-[290px] w-full max-w-[340px] items-center justify-center sm:min-h-[340px]">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.button
                key="closed-gift-box"
                type="button"
                onClick={handleRevealRing}
                aria-label="Click for surprise gift"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.45 } }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel relative aspect-square w-[265px] cursor-pointer overflow-hidden rounded-2xl border border-[#E8A89A]/45 bg-[#0D0816] p-2 shadow-[0_28px_85px_rgba(0,0,0,0.75)] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:w-[310px]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#090610]">
                  {!boxImgError ? (
                    <img
                      src={BIRTHDAY_CONFIG.images.giftClosed}
                      alt="Closed luxury velvet gift box with champagne rose-gold satin bow"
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
                initial={{ opacity: 0, scale: 0.72, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center"
              >
                {/* Golden Particles Around the Single Ring */}
                <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-10">
                  {sparkles.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                      animate={{
                        x: p.tx,
                        y: p.ty,
                        scale: [0, 1.2, 0.4],
                        opacity: [0, 0.9, 0],
                      }}
                      transition={{
                        duration: 2.8,
                        delay: p.delay,
                        repeat: Infinity,
                        repeatDelay: 0.5,
                        ease: 'easeOut',
                      }}
                      style={{ position: 'absolute', width: p.size, height: p.size }}
                      className="rounded-full bg-[#FFE3A8] shadow-[0_0_12px_rgba(255,227,168,0.95)]"
                    />
                  ))}
                </div>

                {/* Warm Aura */}
                <div
                  aria-hidden="true"
                  className="animate-glow-pulse pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,227,168,0.36)_0%,rgba(246,184,208,0.18)_50%,transparent_75%)] blur-xl"
                />

                {/* ONLY ONE RING IN THE ENTIRE SECTION */}
                <div className="relative z-20 h-60 w-60 overflow-hidden rounded-full border-2 border-[#E8A89A]/80 bg-[#1B0E36] p-1.5 shadow-[0_0_85px_rgba(246,184,208,0.36)] sm:h-72 sm:w-72">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#090610]">
                    {!ringImgError ? (
                      <motion.img
                        src={BIRTHDAY_CONFIG.images.singleDiamondRing}
                        alt="Single brilliant-cut solitaire diamond ring on deep velvet"
                        referrerPolicy="no-referrer"
                        onError={() => setRingImgError(true)}
                        initial={{ scale: 1.15 }}
                        animate={{ scale: 1.02 }}
                        transition={{ duration: 3.0, ease: 'easeOut' }}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle,#361859,#070A19)]">
                        <Sparkles className="h-16 w-16 text-[#FFE3A8]" aria-hidden="true" />
                      </div>
                    )}

                    {/* Delicate Diamond Sparkle Glint */}
                    <motion.div
                      aria-hidden="true"
                      animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.75, 1.3, 0.75],
                        rotate: [0, 25, 0],
                      }}
                      transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute top-[44%] left-[44%] h-6 w-6"
                    >
                      <svg viewBox="0 0 24 24" className="h-full w-full fill-[#FFFFFF] drop-shadow-[0_0_8px_#FFE7B3]">
                        <path d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z" />
                      </svg>
                    </motion.div>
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <h2 className="font-editorial mb-3 text-3xl font-semibold text-[#FAF4F8] sm:text-5xl">
                I Kept One Secret Just For You
              </h2>
              <p className="mb-8 max-w-md text-sm text-[#F6B8D0]/85 sm:text-base">
                Tap below when you are ready to see what is waiting inside.
              </p>
              <button
                type="button"
                onClick={handleRevealRing}
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#F6B8D0]/80 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-9 py-4 text-sm font-semibold tracking-[0.18em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_14px_45px_rgba(246,184,208,0.34)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
              >
                <span>Click for Surprise 💍</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="ring-revealed-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="flex max-w-2xl flex-col items-center"
            >
              <p className="font-editorial text-rosegold-shimmer mb-8 text-2xl leading-snug font-semibold sm:text-4xl">
                {BIRTHDAY_CONFIG.ringMessage}
              </p>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#E8A89A] bg-gradient-to-r from-[#E8A89A] via-[#F6B8D0] to-[#E8A89A] px-9 py-4 text-sm font-semibold tracking-[0.18em] whitespace-nowrap text-[#190A2E] uppercase shadow-[0_14px_45px_rgba(246,184,208,0.42)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#FAF4F8] focus-visible:outline-none"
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
