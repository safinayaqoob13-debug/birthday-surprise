import { motion } from 'motion/react';
import { Heart, Moon, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { romanticMusic } from '../audio/romanticMusic';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface GrandCelebrationSceneProps {
  onNext: () => void;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface BalloonItem {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  highlight: string;
  scale: number;
  sway: number;
  desktopOnly: boolean;
}

const FIREWORK_PALETTE = ['#FFE4B5', '#F6B8D0', '#E8A89A', '#E6486E', '#C674B8', '#FAF4F8'];

export function GrandCelebrationScene({ onNext }: GrandCelebrationSceneProps) {
  const [imgError, setImgError] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnRef = useRef<((x: number, y: number) => void) | null>(null);

  const hasVideoUrl = Boolean(BIRTHDAY_CONFIG.finalCelebrationVideoUrl?.trim()) && !videoFailed;

  const balloons = useMemo<BalloonItem[]>(() => {
    const shades = [
      { color: '#B64673', highlight: '#F6B8D0' },
      { color: '#78368C', highlight: '#CFA3E0' },
      { color: '#D48A81', highlight: '#FCE2D8' },
      { color: '#4E2678', highlight: '#A882D6' },
      { color: '#E087AC', highlight: '#FFE3EE' },
    ];
    return Array.from({ length: 10 }, (_, i) => ({
      id: i,
      left: 6 + i * 9,
      delay: -((i * 1.1) % 8),
      duration: 11 + (i % 4) * 2,
      color: shades[i % shades.length].color,
      highlight: shades[i % shades.length].highlight,
      scale: 0.78 + (i % 3) * 0.14,
      sway: (i % 2 === 0 ? 1 : -1) * 14,
      desktopOnly: i % 2 === 1 && i >= 5,
    }));
  }, []);

  const fairyLights = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 4 + i * 7,
      top: 12 + Math.sin(i * 0.65) * 12 + 12,
      delay: (i * 0.3) % 2.4,
      desktopOnly: i % 2 === 1 && i > 7,
    }));
  }, []);

  const risingHearts = useMemo(() => {
    const colors = ['#E6486E', '#F6B8D0', '#D93B62', '#F29BB5'];
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: 8 + (i * 84) / 8,
      size: 13 + (i % 3) * 4,
      duration: 10 + (i % 4) * 2,
      delay: -((i * 1.3) % 8),
      color: colors[i % colors.length],
      sway: (i % 2 === 0 ? 1 : -1) * 12,
      desktopOnly: i >= 5,
    }));
  }, []);

  // Optimized Colorful Fireworks Canvas (pauses when tab is hidden)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId = 0;
    let timerId = 0;
    const particles: FireworkParticle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const createFirework = (cx: number, cy: number) => {
      if (document.visibilityState === 'hidden') return;
      const isMobile = window.innerWidth < 640;
      const count = isMobile ? 20 : 34;
      const baseColor = FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];
      for (let i = 0; i < count; i++) {
        if (particles.length >= 140) particles.shift();
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
        const speed = 1.4 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          color: i % 3 === 0 ? '#FFE7B3' : baseColor,
          size: 1.8 + Math.random() * 2,
        });
      }
    };

    spawnRef.current = createFirework;

    createFirework(window.innerWidth * 0.25, window.innerHeight * 0.26);
    createFirework(window.innerWidth * 0.75, window.innerHeight * 0.24);

    const tick = () => {
      if (document.visibilityState === 'hidden') {
        animId = 0;
        return;
      }
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.042;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(tick);
    };

    const startLoops = () => {
      if (!animId) animId = requestAnimationFrame(tick);
      if (!timerId) {
        timerId = window.setInterval(() => {
          createFirework(
            window.innerWidth * (0.16 + Math.random() * 0.68),
            window.innerHeight * (0.16 + Math.random() * 0.34)
          );
        }, 1450);
      }
    };

    const stopLoops = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
      if (timerId) {
        clearInterval(timerId);
        timerId = 0;
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        stopLoops();
      } else {
        startLoops();
      }
    };

    startLoops();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopLoops();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleSkyTap = (e: React.MouseEvent<HTMLElement>) => {
    spawnRef.current?.(e.clientX, e.clientY);
    romanticMusic.playChime('celebration');
  };

  return (
    <section
      aria-label="Grand Celebration"
      onClick={handleSkyTap}
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-14 text-center sm:px-8"
    >
      {/* Replaceable Fullscreen Video Background OR Romantic Animated Night Fallback */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070A19]">
        {hasVideoUrl ? (
          <video
            src={BIRTHDAY_CONFIG.finalCelebrationVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : !imgError ? (
          <motion.img
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.72 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            src={BIRTHDAY_CONFIG.images.endingCouple}
            alt="Embracing couple beneath a starry night sky and floating lanterns"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,_#251348_0%,_#070A19_75%)]" />
        )}

        {/* Dark & Rose-Gold Readability Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A19]/92 via-[#120A26]/55 to-[#070A19]/78" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(232,168,154,0.16)_0%,transparent_65%)]" />
      </div>

      {/* Warm Glowing Fairy Lights (Pure CSS) */}
      <div aria-hidden="true" className="pointer-events-none fixed top-8 right-0 left-0 z-10 h-20 overflow-hidden">
        {fairyLights.map((bulb) => (
          <div
            key={bulb.id}
            style={{
              left: `${bulb.left}%`,
              top: `${bulb.top}px`,
              animationDelay: `${bulb.delay}s`,
            }}
            className={`animate-fairy-twinkle absolute h-2.5 w-2.5 rounded-full bg-[#FFE7B3] ${
              bulb.desktopOnly ? 'hidden sm:block' : ''
            }`}
          />
        ))}
      </div>

      {/* Colorful Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
      />

      {/* Floating Silk Balloons (Pure CSS GPU) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {balloons.map((b) => (
          <div
            key={b.id}
            style={
              {
                position: 'absolute',
                left: `${b.left}%`,
                top: 0,
                animationDuration: `${b.duration}s`,
                animationDelay: `${b.delay}s`,
                '--bscale': b.scale,
                '--sway': `${b.sway}px`,
              } as CSSProperties
            }
            className={`animate-balloon-float ${b.desktopOnly ? 'hidden sm:block' : ''}`}
          >
            <svg width="52" height="96" viewBox="0 0 56 104" fill="none">
              <defs>
                <radialGradient id={`grandbal-${b.id}`} cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor={b.highlight} />
                  <stop offset="65%" stopColor={b.color} />
                  <stop offset="100%" stopColor="#140928" />
                </radialGradient>
              </defs>
              <path
                d="M28 4 C43 4, 52 17, 52 33 C52 48, 39 62, 28 65 C17 62, 4 48, 4 33 C4 17, 13 4, 28 4 Z"
                fill={`url(#grandbal-${b.id})`}
              />
              <polygon points="24,65 32,65 28,70" fill={b.color} />
              <path
                d="M28 70 Q24 80 30 88 T27 103"
                stroke="#E8A89A"
                strokeOpacity="0.65"
                strokeWidth="1.2"
                fill="none"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Glowing Hearts Floating Upward (Pure CSS GPU) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {risingHearts.map((h) => (
          <div
            key={`celebration-heart-${h.id}`}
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
            <svg width={h.size} height={h.size} viewBox="0 0 24 24">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={h.color}
                fillOpacity="0.82"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Final Animated Message */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3.5 text-xs font-medium tracking-[0.24em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Grand Celebration · Always &amp; Forever
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial text-rosegold-shimmer mb-5 text-4xl leading-[1.08] font-semibold sm:text-6xl md:text-7xl"
        >
          {BIRTHDAY_CONFIG.finalMessage}
        </motion.h2>

        <div className="mb-5 flex items-center gap-4 sm:mb-6">
          <span className="h-[1px] w-14 bg-[#E8A89A]/60" />
          <Heart className="h-4 w-4 fill-[#F6B8D0] text-[#F6B8D0]" aria-hidden="true" />
          <span className="h-[1px] w-14 bg-[#E8A89A]/60" />
        </div>

        <p className="glass-panel mb-8 max-w-xl rounded-2xl px-5 py-4 text-sm leading-relaxed text-[#FAF4F8]/92 sm:mb-9 sm:px-9 sm:py-6 sm:text-base sm:leading-loose">
          {BIRTHDAY_CONFIG.finalSubtitle}
        </p>

        <div className="flex w-full flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              spawnRef.current?.(
                window.innerWidth * (0.25 + Math.random() * 0.5),
                window.innerHeight * (0.18 + Math.random() * 0.32)
              );
              romanticMusic.playChime('celebration');
            }}
            className="glass-panel inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E8A89A]/50 px-6 py-3 text-xs font-medium tracking-[0.14em] whitespace-nowrap text-[#FFE7B3] uppercase transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1954]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Launch Fireworks</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#F6B8D0]/75 bg-gradient-to-r from-[#5E245E] via-[#8F356E] to-[#5E245E] px-7 py-3 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-[0_12px_36px_rgba(143,53,110,0.45)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:px-8 sm:text-sm sm:tracking-[0.16em]"
          >
            <Moon className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
            <span>Good Night Ending 🌙</span>
          </button>
        </div>
      </div>
    </section>
  );
}
