import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Film, Heart, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { romanticMusic } from '../audio/romanticMusic';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface CakeCuttingSceneProps {
  onNext: () => void;
}

interface BurstPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  kind: 'petal' | 'heart' | 'confetti';
}

const CANDLE_POSITIONS = [
  { left: '43.2%', top: '12.5%' },
  { left: '46.1%', top: '12.5%' },
  { left: '50.0%', top: '11.8%' },
  { left: '54.1%', top: '12.5%' },
  { left: '57.0%', top: '12.8%' },
];

export function CakeCuttingScene({ onNext }: CakeCuttingSceneProps) {
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [litCount, setLitCount] = useState(0);
  const [stage, setStage] = useState<'whole' | 'cutting' | 'sliced'>('whole');
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeVideoSrc = localVideoUrl || (BIRTHDAY_CONFIG.cakeVideoUrl?.trim() || '');
  const showRealVideo = Boolean(activeVideoSrc) && !videoError;

  useEffect(() => {
    return () => {
      if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    };
  }, [localVideoUrl]);

  // Light candles sequentially when showing the real bakery cake photography fallback
  useEffect(() => {
    if (showRealVideo || stage !== 'whole' || litCount >= CANDLE_POSITIONS.length) return;
    const timer = window.setTimeout(
      () => setLitCount((prev) => prev + 1),
      litCount === 0 ? 500 : 400
    );
    return () => clearTimeout(timer);
  }, [showRealVideo, litCount, stage]);

  const burstPieces = useMemo<BurstPiece[]>(() => {
    const colors = ['#E8A89A', '#F6B8D0', '#FFE6B3', '#D93B62', '#FAF4F8'];
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: ((i % 11) - 5) * 42 + ((i % 3) - 1) * 10,
      y: 230 + (i % 5) * 24,
      rotate: (i * 53) % 360,
      color: colors[i % colors.length],
      kind: i % 5 === 0 ? 'heart' : i % 2 === 0 ? 'petal' : 'confetti',
    }));
  }, []);

  const handleCutCake = () => {
    if (stage !== 'whole') return;
    setLitCount(CANDLE_POSITIONS.length);
    setStage('cutting');
    romanticMusic.playChime('cake');
    window.setTimeout(() => setStage('sliced'), 1000);
  };

  const handleSelectVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    setVideoError(false);
    setLocalVideoUrl(URL.createObjectURL(file));
  };

  const isSliced = stage === 'sliced';

  return (
    <section
      aria-label="Cake Cutting Moment"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-14 text-center sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,158,0.2)_0%,rgba(232,168,154,0.12)_45%,transparent_72%)] blur-2xl sm:h-[560px] sm:w-[560px]"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 text-xs font-medium tracking-[0.25em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Step 5 · The Cake Moment
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-editorial mb-3 text-3xl font-semibold text-[#FAF4F8] sm:text-5xl"
        >
          {showRealVideo
            ? 'Our Birthday Cake Cutting'
            : isSliced
              ? 'A Sweet Slice & A Lifetime of Wishes'
              : 'Make a Wish & Cut The Cake'}
        </motion.h2>

        <p className="mb-6 max-w-lg text-sm text-[#F6B8D0]/85 sm:mb-8 sm:text-base">
          {showRealVideo
            ? 'Watch the complete birthday cake moment unfold below.'
            : isSliced
              ? 'Every candle shines brighter for you tonight. May all your wishes come true.'
              : 'Cut the cake below—or load your own real cake video file to play it right here.'}
        </p>

        {/* Complete Real Cake Video OR Real Bakery Cake Photography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-7 w-full max-w-[600px]"
        >
          {/* Celebration Petals, Hearts & Confetti on Cut */}
          <AnimatePresence>
            {isSliced && !showRealVideo && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 z-30"
              >
                {burstPieces.map((piece) => (
                  <motion.div
                    key={piece.id}
                    initial={{ x: piece.x * 0.4, y: -30, scale: 0.5, opacity: 0, rotate: 0 }}
                    animate={{
                      x: piece.x,
                      y: piece.y,
                      scale: [0.6, 1.08, 0.85],
                      opacity: [0, 0.95, 0],
                      rotate: piece.rotate + 220,
                    }}
                    transition={{
                      duration: 2.4,
                      delay: (piece.id % 6) * 0.08,
                      ease: 'easeOut',
                    }}
                    style={{ position: 'absolute' }}
                  >
                    {piece.kind === 'heart' ? (
                      <Heart
                        className="h-3.5 w-3.5"
                        style={{ fill: piece.color, color: piece.color }}
                      />
                    ) : piece.kind === 'petal' ? (
                      <div
                        className="h-3.5 w-2.5 rounded-tl-full rounded-br-full"
                        style={{ backgroundColor: piece.color }}
                      />
                    ) : (
                      <div
                        className="h-2.5 w-1.5 rounded-xs"
                        style={{ backgroundColor: piece.color }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Animated Metallic Knife Sweep During Photo Cut */}
          <AnimatePresence>
            {stage === 'cutting' && !showRealVideo && (
              <motion.div
                aria-hidden="true"
                initial={{ x: 110, y: -55, rotate: -24, opacity: 0 }}
                animate={{
                  x: [110, 14, 0],
                  y: [-55, 20, 75],
                  rotate: [-24, -12, -6],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute top-1/4 left-1/2 z-30 -translate-x-1/2"
              >
                <svg width="160" height="52" viewBox="0 0 160 52" fill="none">
                  <path
                    d="M8 26 C44 18, 92 18, 112 22 L112 31 C78 32, 34 32, 8 26 Z"
                    fill="url(#cakeKnifeBlade)"
                    stroke="#FFF4DC"
                    strokeWidth="0.9"
                  />
                  <rect x="112" y="20" width="44" height="12" rx="6" fill="url(#cakeKnifeHandle)" />
                  <defs>
                    <linearGradient id="cakeKnifeBlade" x1="8" y1="20" x2="112" y2="30">
                      <stop offset="0%" stopColor="#FAF4F8" />
                      <stop offset="55%" stopColor="#E8C69A" />
                      <stop offset="100%" stopColor="#C49A64" />
                    </linearGradient>
                    <linearGradient id="cakeKnifeHandle" x1="112" y1="20" x2="156" y2="32">
                      <stop offset="0%" stopColor="#4A1A3A" />
                      <stop offset="100%" stopColor="#210B1E" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="glass-panel relative overflow-hidden rounded-2xl border border-[#E8A89A]/45 bg-[#090612] p-2 shadow-[0_28px_80px_rgba(0,0,0,0.72)] sm:p-3">
            {showRealVideo ? (
              <div className="relative flex max-h-[62dvh] w-full items-center justify-center overflow-hidden rounded-xl bg-black">
                <video
                  key={activeVideoSrc}
                  src={activeVideoSrc}
                  controls
                  autoPlay
                  playsInline
                  onError={() => setVideoError(true)}
                  className="max-h-[60dvh] w-full object-contain"
                />
              </div>
            ) : (
              <div
                onClick={handleCutCake}
                role="button"
                tabIndex={0}
                aria-label={isSliced ? 'Sliced birthday cake' : 'Cut the birthday cake'}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleCutCake();
                }}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-[#0B0613] focus-visible:outline-none"
              >
                {!imgError ? (
                  <AnimatePresence mode="wait">
                    {!isSliced ? (
                      <motion.div
                        key="whole-cake-photo"
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: stage === 'cutting' ? 1.04 : 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                        className="relative h-full w-full"
                      >
                        <img
                          src={BIRTHDAY_CONFIG.images.cakeWhole}
                          alt="Artisanal luxury two-tier buttercream birthday cake with roses and lit candles"
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="h-full w-full object-cover object-center"
                        />
                        {CANDLE_POSITIONS.map((pos, idx) => {
                          const isLit = idx < litCount;
                          return (
                            <div
                              key={pos.left}
                              aria-hidden="true"
                              style={{ left: pos.left, top: pos.top }}
                              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                            >
                              {!isLit ? (
                                <div className="h-5 w-4 rounded-full backdrop-brightness-[0.3]" />
                              ) : (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.4 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.35 }}
                                  className="animate-candle-flame h-10 w-10 rounded-full bg-[radial-gradient(circle,rgba(255,232,168,0.85)_0%,rgba(255,180,82,0.4)_45%,transparent_72%)] blur-[3px]"
                                />
                              )}
                            </div>
                          );
                        })}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="sliced-cake-photo"
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="relative h-full w-full"
                      >
                        <img
                          src={BIRTHDAY_CONFIG.images.cakeSlice}
                          alt="Freshly cut slice of luxury berry buttercream birthday cake on porcelain plate"
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="h-full w-full object-cover object-center"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle,#2F164D,#0B0818)] p-6">
                    <Heart className="mb-3 h-10 w-10 text-[#F6B8D0]" aria-hidden="true" />
                    <p className="font-editorial text-2xl text-[#FAF4F8]">Birthday Cake Moment</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Hidden local video selector so user can test/play any real cake video file */}
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleSelectVideo}
          className="sr-only"
          aria-label="Choose cake video file"
        />

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          {!showRealVideo && !isSliced && (
            <button
              type="button"
              onClick={handleCutCake}
              disabled={stage === 'cutting'}
              className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#F6B8D0]/70 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-8 py-4 text-sm font-semibold tracking-[0.18em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_14px_42px_rgba(143,53,110,0.48)] transition-all hover:border-[#F6B8D0] hover:brightness-110 active:scale-[0.98] disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
            >
              <Sparkles className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
              <span>{stage === 'cutting' ? 'Cutting With Love...' : 'CUT THE CAKE'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="glass-panel inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E8A89A]/45 px-5 py-3 text-xs font-medium tracking-[0.14em] whitespace-nowrap text-[#E8A89A] uppercase transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1954]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
          >
            <Film className="h-4 w-4" aria-hidden="true" />
            <span>{showRealVideo ? 'Change Cake Video' : 'Load Cake Video'}</span>
          </button>

          {(showRealVideo || isSliced) && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={onNext}
              className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-3 rounded-full border border-[#E8A89A] bg-gradient-to-r from-[#E8A89A] via-[#F6B8D0] to-[#E8A89A] px-8 py-4 text-sm font-semibold tracking-[0.18em] whitespace-nowrap text-[#190A2E] uppercase shadow-[0_14px_45px_rgba(246,184,208,0.42)] transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#FAF4F8] focus-visible:outline-none"
            >
              <span>Continue to Surprise</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
