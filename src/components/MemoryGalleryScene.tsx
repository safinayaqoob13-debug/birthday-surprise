import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface MemoryGallerySceneProps {
  onNext: () => void;
}

export function MemoryGalleryScene({ onNext }: MemoryGallerySceneProps) {
  const memories = BIRTHDAY_CONFIG.memories;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [slideshowPlaying, setSlideshowPlaying] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + memories.length) % memories.length
    );
  }, [memories.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % memories.length));
  }, [memories.length]);

  const startSlideshow = () => {
    setSelectedIndex(0);
    setSlideshowPlaying(true);
  };

  useEffect(() => {
    if (!slideshowPlaying || selectedIndex === null) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % memories.length));
    }, 4500);
    return () => clearInterval(timer);
  }, [slideshowPlaying, selectedIndex, memories.length]);

  useEffect(() => {
    if (selectedIndex === null) {
      setSlideshowPlaying(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  const activeMemory = selectedIndex !== null ? memories[selectedIndex] : null;

  return (
    <section
      aria-label="Memory Gallery"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 pt-20 pb-14 sm:px-8"
    >
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        {/* Header + Slideshow Launch */}
        <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center text-center sm:mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2.5 text-xs font-medium tracking-[0.25em] text-[#E8A89A] uppercase sm:text-sm"
          >
            Step 4 · Memories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-editorial mb-3 text-3xl font-semibold text-[#FAF4F8] sm:text-5xl"
          >
            Memories That Glow in Starlight
          </motion.h2>
          <p className="mb-6 text-sm text-[#F6B8D0]/85 sm:text-base">
            Tap any frame to view up close, or watch our memories in a cinematic slideshow.
          </p>

          <button
            type="button"
            onClick={startSlideshow}
            className="glass-panel inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#E8A89A]/50 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#F6B8D0] uppercase transition-colors hover:border-[#F6B8D0] hover:bg-[#311854]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:px-6 sm:tracking-[0.16em]"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Play Cinematic Slideshow</span>
          </button>
        </div>

        {/* Interactive Glass-Framed Gallery */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {memories.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSlideshowPlaying(false);
                setSelectedIndex(idx);
              }}
              className="glass-panel group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-3 text-left shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:border-[#F6B8D0]/60 md:hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:p-4"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0D081D]">
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-500 md:group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#2B154A,#070A19)] p-6 text-center">
                    <Heart className="mb-2 h-8 w-8 text-[#F6B8D0]" aria-hidden="true" />
                    <span className="font-editorial text-xl text-[#FAF4F8]">{item.title}</span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A19]/75 via-transparent to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-40" />

                <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF4F8]/30 bg-[#0D081D]/80 text-[#FAF4F8] transition-transform duration-200 md:group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="px-1 pt-4 pb-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#E8A89A] uppercase">
                  <span>{item.chapter}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="font-editorial mb-1.5 text-xl font-semibold text-[#FAF4F8] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-[#FAF4F8]/75">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Continue to Cake Moment */}
        <div className="mt-9 flex justify-center sm:mt-12">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[50px] w-full max-w-[310px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#F6B8D0]/65 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_12px_36px_rgba(143,53,110,0.42)] transition-transform duration-200 hover:border-[#F6B8D0] hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:w-auto sm:max-w-none sm:px-9 sm:text-sm sm:tracking-[0.16em]"
          >
            <span>Continue to Cake Moment</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#F6B8D0]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox + Cinematic Slideshow Mode */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeMemory.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040611]/95 p-3 sm:p-8 md:backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E8A89A]/35 bg-[#120A24]/96 shadow-2xl"
            >
              {/* Top Controls Bar */}
              <div className="absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSlideshowPlaying((p) => !p)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/85 px-4 text-xs font-medium tracking-wider text-[#FAF4F8] uppercase transition-colors hover:border-[#F6B8D0]"
                >
                  {slideshowPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#F6B8D0]" aria-hidden="true" />
                      <span>Pause Slideshow</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#F6B8D0]" aria-hidden="true" />
                      <span>Slideshow</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo viewer"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/85 text-[#FAF4F8] transition-colors hover:bg-[#8F356E] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Photo Stage */}
              <div className="relative aspect-[4/3] max-h-[60dvh] w-full overflow-hidden bg-[#060814]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMemory.id}
                    src={activeMemory.image}
                    alt={activeMemory.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: slideshowPlaying ? 1.07 : 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.45 },
                      scale: { duration: 4.5, ease: 'linear' },
                    }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous memory"
                  className="absolute top-1/2 left-2.5 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/80 text-[#FAF4F8] transition-colors hover:bg-[#8F356E] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:left-3"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next memory"
                  className="absolute top-1/2 right-2.5 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/80 text-[#FAF4F8] transition-colors hover:bg-[#8F356E] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:right-3"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Slideshow Progress Strip */}
              {slideshowPlaying && (
                <div className="h-1 w-full bg-[#241345]">
                  <motion.div
                    key={activeMemory.id}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.5, ease: 'linear' }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#E8A89A] to-[#F6B8D0]"
                  />
                </div>
              )}

              <div className="px-5 py-4 sm:px-8 sm:py-6">
                <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#E8A89A] uppercase">
                  <span>{activeMemory.chapter}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMemory.location}</span>
                </div>
                <h3 className="font-editorial mb-1.5 text-xl font-semibold text-[#FAF4F8] sm:text-3xl">
                  {activeMemory.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#FAF4F8]/85 sm:text-base">
                  {activeMemory.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
