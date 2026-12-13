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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 pt-20 pb-16 sm:px-8"
    >
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        {/* Header + Slideshow Launch */}
        <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center text-center sm:mb-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 text-xs font-medium tracking-[0.25em] text-[#E8A89A] uppercase sm:text-sm"
          >
            Step 4 · Memories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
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
            className="glass-panel inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#E8A89A]/50 px-6 py-2.5 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-[#F6B8D0] uppercase transition-all hover:border-[#F6B8D0] hover:bg-[#311854]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Play Cinematic Slideshow</span>
          </button>
        </div>

        {/* Interactive Glass-Framed Gallery */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {memories.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => {
                setSlideshowPlaying(false);
                setSelectedIndex(idx);
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="glass-panel group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-3 text-left shadow-[0_20px_55px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#F6B8D0]/60 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:p-4"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0D081D]">
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#2B154A,#070A19)] p-6 text-center">
                    <Heart className="mb-2 h-8 w-8 text-[#F6B8D0]" aria-hidden="true" />
                    <span className="font-editorial text-xl text-[#FAF4F8]">{item.title}</span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A19]/75 via-transparent to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-40" />

                <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF4F8]/30 bg-[#0D081D]/70 text-[#FAF4F8] backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="px-1 pt-4 pb-1">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#E8A89A] uppercase">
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
            </motion.button>
          ))}
        </div>

        {/* Continue to Cake Moment */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#F6B8D0]/65 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-9 py-3.5 text-sm font-semibold tracking-[0.16em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_14px_40px_rgba(143,53,110,0.45)] transition-all duration-200 hover:border-[#F6B8D0] hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
          >
            <span>Continue to Cake Moment</span>
            <ArrowRight className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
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
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040611]/94 p-4 backdrop-blur-lg sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E8A89A]/35 bg-[#120A24]/95 shadow-2xl"
            >
              {/* Top Controls Bar */}
              <div className="absolute top-3 right-3 left-3 z-20 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSlideshowPlaying((p) => !p)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/75 px-4 text-xs font-medium tracking-wider text-[#FAF4F8] uppercase backdrop-blur-md transition-colors hover:border-[#F6B8D0]"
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
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/75 text-[#FAF4F8] backdrop-blur-md transition-colors hover:bg-[#8F356E] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Photo Stage with Ken Burns Zoom */}
              <div className="relative aspect-[4/3] max-h-[64dvh] w-full overflow-hidden bg-[#060814]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMemory.id}
                    src={activeMemory.image}
                    alt={activeMemory.alt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: slideshowPlaying ? 1.09 : 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.65 },
                      scale: { duration: 4.5, ease: 'linear' },
                    }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous memory"
                  className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/70 text-[#FAF4F8] backdrop-blur-sm transition-colors hover:bg-[#8F356E] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next memory"
                  className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF4F8]/25 bg-[#070A19]/70 text-[#FAF4F8] backdrop-blur-sm transition-colors hover:bg-[#8F356E] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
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

              <div className="px-6 py-5 sm:px-8 sm:py-6">
                <div className="mb-1 flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#E8A89A] uppercase">
                  <span>{activeMemory.chapter}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMemory.location}</span>
                </div>
                <h3 className="font-editorial mb-2 text-2xl font-semibold text-[#FAF4F8] sm:text-3xl">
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
