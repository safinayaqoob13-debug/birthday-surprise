import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ChevronLeft, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { romanticMusic } from './audio/romanticMusic';
import { CakeCuttingScene } from './components/CakeCuttingScene';
import { GlitterCountdownScene } from './components/GlitterCountdownScene';
import { GoodNightScene } from './components/GoodNightScene';
import { GrandCelebrationScene } from './components/GrandCelebrationScene';
import { HappyBirthdayScene } from './components/HappyBirthdayScene';
import { MemoryGalleryScene } from './components/MemoryGalleryScene';
import { RomanticAtmosphere } from './components/RomanticAtmosphere';
import { SingleRingSurpriseScene } from './components/SingleRingSurpriseScene';
import { WishLetterScene } from './components/WishLetterScene';
import { BIRTHDAY_CONFIG } from './config/birthdayConfig';

type SceneId =
  | 'countdown'
  | 'birthday'
  | 'letter'
  | 'memories'
  | 'cake'
  | 'ring'
  | 'celebration'
  | 'goodnight';

interface SceneMeta {
  id: SceneId;
  label: string;
}

const SCENES: SceneMeta[] = [
  { id: 'countdown', label: 'Countdown' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'letter', label: 'Letter' },
  { id: 'memories', label: 'Memories' },
  { id: 'cake', label: 'Cake' },
  { id: 'ring', label: 'Surprise' },
  { id: 'celebration', label: 'Celebration' },
  { id: 'goodnight', label: 'Good Night' },
];

export default function App() {
  const [scene, setScene] = useState<SceneId>('countdown');
  const [highestUnlocked, setHighestUnlocked] = useState<number>(0);
  const [musicOn, setMusicOn] = useState<boolean>(false);

  const currentIndex = SCENES.findIndex((s) => s.id === scene);

  const goToScene = (target: SceneId) => {
    const idx = SCENES.findIndex((s) => s.id === target);
    setScene(target);
    setHighestUnlocked((prev) => Math.max(prev, idx));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLetterFromBirthday = async () => {
    if (!musicOn) {
      const started = await romanticMusic.start();
      if (started) setMusicOn(true);
    }
    goToScene('letter');
  };

  const handleToggleMusic = async () => {
    const playing = await romanticMusic.toggle();
    setMusicOn(playing);
  };

  const handleBack = () => {
    if (currentIndex > 1) {
      setScene(SCENES[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    return () => {
      romanticMusic.pause();
    };
  }, []);

  const atmosphereIntensity =
    scene === 'celebration' || scene === 'ring'
      ? 'festive'
      : scene === 'letter' || scene === 'countdown' || scene === 'goodnight'
        ? 'subtle'
        : 'romantic';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#070A19] text-[#FAF4F8]">
        {/* Persistent Romantic Animated Background */}
        {scene !== 'countdown' && scene !== 'goodnight' && (
          <RomanticAtmosphere intensity={atmosphereIntensity} />
        )}

        {/* Compact Top Bar HUD */}
        <header className="fixed top-0 right-0 left-0 z-40 flex h-14 items-center justify-between gap-4 px-4 sm:px-8">
          {currentIndex <= 1 ? (
            <div aria-hidden="true" className="w-11" />
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go to previous step"
                className="glass-panel inline-flex h-10 min-w-[44px] cursor-pointer items-center justify-center gap-1 rounded-full border border-[#E8A89A]/30 px-3 text-xs font-medium text-[#FAF4F8] transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1954]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
              >
                <ChevronLeft className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <span className="font-editorial hidden text-lg font-semibold tracking-wide text-[#F6B8D0] whitespace-nowrap md:inline">
                {BIRTHDAY_CONFIG.recipientName}
              </span>
            </div>
          )}

          {/* Clean Step Navigation on Desktop */}
          {scene !== 'countdown' && (
            <nav
              aria-label="Birthday journey steps"
              className="glass-panel hidden items-center gap-4 rounded-full border border-[#E8A89A]/25 px-5 py-1.5 lg:flex"
            >
              {SCENES.slice(1).map((item, idx) => {
                const actualIdx = idx + 1;
                const unlocked = actualIdx <= highestUnlocked;
                const active = item.id === scene;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && goToScene(item.id)}
                    className={`cursor-pointer text-xs font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors disabled:cursor-default disabled:opacity-35 ${
                      active
                        ? 'text-[#F6B8D0] underline decoration-[#E8A89A] decoration-1 underline-offset-4'
                        : 'text-[#FAF4F8]/75 hover:text-[#FAF4F8]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Compact Mobile Step Counter */}
          {scene !== 'countdown' && (
            <div className="flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-[#E8A89A] uppercase lg:hidden">
              <span className="tabular-nums">0{currentIndex + 1}</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums">0{SCENES.length}</span>
            </div>
          )}

          {/* Play / Pause Music Button */}
          {scene !== 'countdown' ? (
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={musicOn ? 'Pause music' : 'Play music'}
              aria-pressed={musicOn}
              className="glass-panel inline-flex h-10 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E8A89A]/45 px-3.5 text-xs font-medium tracking-wider whitespace-nowrap text-[#FAF4F8] transition-colors hover:border-[#F6B8D0] hover:bg-[#2F1954]/80 focus-visible:ring-2 focus-visible:ring-[#F6B8D0] focus-visible:outline-none"
            >
              {musicOn ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#F6B8D0]" aria-hidden="true" />
                  <Pause className="hidden h-3 w-3 text-[#E8A89A] sm:inline" aria-hidden="true" />
                  <span className="hidden sm:inline">Pause Music</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[#E8A89A]/85" aria-hidden="true" />
                  <Play className="hidden h-3 w-3 text-[#F6B8D0] sm:inline" aria-hidden="true" />
                  <span className="hidden sm:inline">Play Music</span>
                </>
              )}
            </button>
          ) : (
            <div aria-hidden="true" className="w-11" />
          )}
        </header>

        {/* Exact 7-Step Sequence: Countdown -> Happy Birthday -> Letter -> Memories -> Cake -> Ring -> Celebration */}
        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {scene === 'countdown' && (
              <motion.div
                key="step-countdown"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <GlitterCountdownScene onComplete={() => goToScene('birthday')} />
              </motion.div>
            )}

            {scene === 'birthday' && (
              <motion.div
                key="step-birthday"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <HappyBirthdayScene onNext={handleOpenLetterFromBirthday} />
              </motion.div>
            )}

            {scene === 'letter' && (
              <motion.div
                key="step-letter"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <WishLetterScene onNext={() => goToScene('memories')} />
              </motion.div>
            )}

            {scene === 'memories' && (
              <motion.div
                key="step-memories"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <MemoryGalleryScene onNext={() => goToScene('cake')} />
              </motion.div>
            )}

            {scene === 'cake' && (
              <motion.div
                key="step-cake"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <CakeCuttingScene onNext={() => goToScene('ring')} />
              </motion.div>
            )}

            {scene === 'ring' && (
              <motion.div
                key="step-ring"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <SingleRingSurpriseScene onNext={() => goToScene('celebration')} />
              </motion.div>
            )}

            {scene === 'celebration' && (
              <motion.div
                key="step-celebration"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                <GrandCelebrationScene onNext={() => goToScene('goodnight')} />
              </motion.div>
            )}

            {scene === 'goodnight' && (
              <motion.div
                key="step-goodnight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              >
                <GoodNightScene onReplay={() => goToScene('countdown')} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
