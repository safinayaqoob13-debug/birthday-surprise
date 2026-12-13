import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Edit3, Heart, MailOpen, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { romanticMusic } from '../audio/romanticMusic';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface WishLetterSceneProps {
  onNext: () => void;
}

interface LetterData {
  greeting: string;
  body: string;
  signature: string;
}

const STORAGE_KEY = 'romantic_birthday_custom_letter_v1';

export function WishLetterScene({ onNext }: WishLetterSceneProps) {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [letter, setLetter] = useState<LetterData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as LetterData;
        if (parsed.greeting && parsed.body && parsed.signature) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return BIRTHDAY_CONFIG.letter;
  });

  // Typewriter reveal progress
  const [typedCount, setTypedCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    if (!envelopeOpened || isEditing || typingDone) return;
    if (typedCount >= letter.body.length) {
      setTypingDone(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 3, letter.body.length));
    }, 24);
    return () => clearTimeout(timer);
  }, [envelopeOpened, isEditing, typingDone, typedCount, letter.body.length]);

  const handleOpenEnvelope = () => {
    if (envelopeOpened) return;
    setEnvelopeOpened(true);
    setTypedCount(0);
    setTypingDone(false);
    romanticMusic.playChime('envelope');
  };

  const handleSaveEdit = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(letter));
    } catch {
      // Ignore storage errors
    }
    setIsEditing(false);
    setTypedCount(letter.body.length);
    setTypingDone(true);
  };

  const handleResetDefault = () => {
    setLetter(BIRTHDAY_CONFIG.letter);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setTypedCount(BIRTHDAY_CONFIG.letter.body.length);
    setTypingDone(true);
    setIsEditing(false);
  };

  const displayedBody = typingDone ? letter.body : letter.body.slice(0, typedCount);

  return (
    <section
      aria-label="Heartfelt Birthday Letter"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-12 sm:px-8"
    >
      {/* Dreamy Twilight Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(143,53,110,0.28)_0%,rgba(7,10,25,0.96)_72%)]"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-2.5 text-xs font-medium tracking-[0.25em] text-[#E8A89A] uppercase sm:text-sm"
        >
          Step 3 · Love Letter
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-editorial mb-3 px-2 text-3xl font-semibold text-[#FAF4F8] sm:text-5xl"
        >
          A Birthday Letter Written For You
        </motion.h2>

        <p className="mb-7 max-w-lg px-2 text-sm text-[#F6B8D0]/85 sm:mb-9 sm:text-base">
          {envelopeOpened
            ? 'Every line carries a wish for your happiness. You can also customize this letter anytime.'
            : 'Tap the glowing rose-gold seal to break it open and read what my heart wrote.'}
        </p>

        <AnimatePresence mode="wait">
          {!envelopeOpened ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                aria-label="Open birthday envelope"
                className="glass-panel group relative flex h-[205px] w-full max-w-[304px] cursor-pointer items-center justify-center rounded-2xl border border-[#E8A89A]/45 bg-gradient-to-b from-[#2B154A]/90 to-[#160B2E]/95 shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:h-[260px] sm:max-w-[395px]"
              >
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#E8A89A]/20" />

                {/* Top Envelope Flap */}
                <svg
                  viewBox="0 0 395 155"
                  className="pointer-events-none absolute top-0 left-0 w-full origin-top transition-transform duration-500 group-hover:scale-y-95"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0 L197.5 142 L395 0 Z"
                    fill="#381A5C"
                    fillOpacity="0.92"
                    stroke="#E8A89A"
                    strokeOpacity="0.48"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Bottom Fold Lines */}
                <svg
                  viewBox="0 0 395 260"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 260 L152 135 M395 260 L243 135"
                    stroke="#E8A89A"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                  />
                </svg>

                {/* Glowing Wax Heart Seal (Pure CSS pulse) */}
                <div className="animate-seal-pulse relative z-10 mt-5 flex h-15 w-15 items-center justify-center rounded-full border border-[#F6B8D0]/70 bg-gradient-to-br from-[#B64673] to-[#6B1D47] shadow-[0_0_24px_rgba(246,184,208,0.58)] sm:mt-6 sm:h-16 sm:w-16">
                  <Heart className="h-7 w-7 fill-[#FAF4F8] text-[#FAF4F8]" aria-hidden="true" />
                </div>

                <span className="absolute bottom-4 text-[11px] font-medium tracking-[0.2em] text-[#E8A89A] uppercase sm:bottom-5 sm:text-xs">
                  Tap Seal to Open
                </span>
              </button>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#E8A89A]/50 bg-[#1B0F33] px-7 py-3 text-xs font-medium tracking-[0.14em] whitespace-nowrap text-[#FAF4F8] uppercase transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1A54] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:mt-8 sm:text-sm"
              >
                <MailOpen className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
                <span>Open Letter</span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel relative w-full max-w-2xl rounded-2xl border border-[#E8A89A]/40 bg-gradient-to-b from-[#1F123A]/92 to-[#130A26]/96 px-5 py-6 text-left text-[#FAF4F8] shadow-[0_28px_80px_rgba(0,0,0,0.68)] sm:px-10 sm:py-9"
            >
              <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#F6B8D0]/12" />

              {/* Letter Top Header + Edit Trigger */}
              <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8A89A]/20 pb-4">
                {isEditing ? (
                  <input
                    type="text"
                    value={letter.greeting}
                    onChange={(e) => setLetter((p) => ({ ...p, greeting: e.target.value }))}
                    aria-label="Edit letter greeting"
                    className="font-editorial w-full max-w-xs rounded-lg border border-[#E8A89A]/40 bg-[#0B0819]/75 px-3 py-1.5 text-xl font-semibold italic text-[#F6B8D0] focus:border-[#F6B8D0] focus:outline-none"
                  />
                ) : (
                  <span className="font-editorial text-xl font-semibold italic text-[#F6B8D0] sm:text-2xl">
                    {letter.greeting}
                  </span>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  {!isEditing && !typingDone && (
                    <button
                      type="button"
                      onClick={() => {
                        setTypedCount(letter.body.length);
                        setTypingDone(true);
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[#E8A89A]/35 px-3.5 py-2 text-xs font-medium text-[#E8A89A] transition-colors hover:border-[#F6B8D0] hover:text-[#FAF4F8]"
                    >
                      Show All
                    </button>
                  )}

                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E8A89A]/35 bg-[#2A164B]/70 px-4 py-2 text-xs font-medium text-[#FAF4F8]/90 transition-colors hover:border-[#F6B8D0]"
                    >
                      <Edit3 className="h-3.5 w-3.5 text-[#F6B8D0]" aria-hidden="true" />
                      <span>Edit Letter</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleResetDefault}
                        title="Reset to default message"
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-[#E8A89A]/30 px-3.5 py-2 text-xs text-[#E8A89A] hover:text-[#FAF4F8]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#B64673] px-4 py-2 text-xs font-semibold text-[#FAF4F8] hover:bg-[#9D3861]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Letter Body (Typewriter or Editable Textarea) */}
              <div className="relative z-10 min-h-[180px]">
                {isEditing ? (
                  <textarea
                    rows={7}
                    value={letter.body}
                    onChange={(e) => setLetter((p) => ({ ...p, body: e.target.value }))}
                    aria-label="Edit birthday letter message"
                    className="w-full rounded-xl border border-[#E8A89A]/35 bg-[#0B0819]/75 p-4 text-sm leading-relaxed text-[#FAF4F8] focus:border-[#F6B8D0] focus:outline-none sm:text-base"
                  />
                ) : (
                  <p className="whitespace-pre-line text-sm leading-relaxed text-[#FAF4F8]/90 sm:text-base sm:leading-[1.85]">
                    {displayedBody}
                    {!typingDone && (
                      <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#F6B8D0] align-middle" />
                    )}
                  </p>
                )}
              </div>

              {/* Signature & Continue Button */}
              <div className="relative z-10 mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#E8A89A]/20 pt-5 text-center sm:mt-7 sm:flex-row sm:items-center sm:text-left">
                {isEditing ? (
                  <input
                    type="text"
                    value={letter.signature}
                    onChange={(e) => setLetter((p) => ({ ...p, signature: e.target.value }))}
                    aria-label="Edit letter signature"
                    className="font-editorial w-full max-w-xs rounded-lg border border-[#E8A89A]/40 bg-[#0B0819]/75 px-3 py-1.5 text-xl font-semibold italic text-[#E8A89A] focus:border-[#F6B8D0] focus:outline-none"
                  />
                ) : (
                  <p className="font-editorial text-2xl font-semibold italic text-[#E8A89A]">
                    {letter.signature}
                  </p>
                )}

                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#F6B8D0]/60 bg-gradient-to-r from-[#6A2B67] to-[#9E3970] px-6 py-3 text-xs font-semibold tracking-[0.15em] whitespace-nowrap text-[#FAF4F8] uppercase shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none sm:w-auto sm:px-7 sm:text-sm"
                >
                  <span>View Our Memories</span>
                  <ArrowRight className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
