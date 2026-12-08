import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, RotateCcw } from 'lucide-react';
import { INTRO_SUBTITLES, PERSONAL } from '../data/portfolioData';
import ParticleIntroCanvas, { type IntroStage } from './ParticleIntroCanvas';

export default function HeroSection() {
  const [stage, setStage] = useState<IntroStage>('sphere');
  const [replayToken, setReplayToken] = useState(0);
  const [skipRequested, setSkipRequested] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle scroll-reactive 3D perspective tilt on introduction subtitles & portrait
  const textRotateX = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const textZ = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const handleStageChange = useCallback((next: IntroStage) => {
    setStage(next);
  }, []);

  const handleSkip = () => {
    setSkipRequested(true);
    setStage('hero');
  };

  const handleReplay = () => {
    setSkipRequested(false);
    setStage('sphere');
    setReplayToken((n) => n + 1);
  };

  const nameLetters1 = 'RAHUL'.split('');
  const nameLetters2 = 'MISHRA'.split('');

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] pt-20 pb-14"
      style={{ perspective: '1200px' }}
    >
      {/* Real 3D Three.js + GLSL Particle System (Sphere -> Scatter -> Die-Cut Sticker Reconstruction) */}
      <ParticleIntroCanvas
        stage={stage}
        onStageChange={handleStageChange}
        replayToken={replayToken}
        skipRequested={skipRequested}
      />

      {/* SCENE 1 & 2 OVERLAY: Sphere Label & Kinetic Name Reveal */}
      <AnimatePresence>
        {stage !== 'hero' && (
          <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 text-center">
            {stage === 'sphere' && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.8, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-mono-tech mt-64 text-[11px] tracking-[0.32em] text-[#8E929B] uppercase sm:mt-72"
              >
                RAHUL MISHRA PRESENTS
              </motion.p>
            )}

            {stage === 'name' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <span className="font-mono-tech mb-3 text-[11px] tracking-[0.32em] text-[#FF4D1C] uppercase">
                  BIOTECHNOLOGY × COMPUTATIONAL SCIENCE
                </span>
                <h2 className="font-display glitch-active flex flex-col items-center text-6xl font-bold uppercase leading-[0.88] tracking-tight text-white drop-shadow-[0_0_30px_rgba(0,0,0,0.9)] sm:text-8xl md:text-9xl">
                  <span className="flex overflow-hidden">
                    {nameLetters1.map((ch, i) => (
                      <motion.span
                        key={`r-${i}`}
                        initial={{ y: 75, opacity: 0, rotateX: -75 }}
                        animate={{ y: 0, opacity: 1, rotateX: 0 }}
                        transition={{ delay: i * 0.045, duration: 0.4, ease: 'easeOut' }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                  <span className="flex overflow-hidden">
                    {nameLetters2.map((ch, i) => (
                      <motion.span
                        key={`m-${i}`}
                        initial={{ y: 75, opacity: 0, rotateX: 75 }}
                        animate={{ y: 0, opacity: 1, rotateX: 0 }}
                        transition={{ delay: 0.18 + i * 0.045, duration: 0.4, ease: 'easeOut' }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                </h2>
              </motion.div>
            )}

            {stage === 'reconstruct' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                exit={{ opacity: 0 }}
                className="font-mono-tech fixed bottom-10 left-6 text-[10px] tracking-[0.25em] text-[#FF4D1C] uppercase sm:left-10"
              >
                RECONSTRUCTING PORTRAIT FROM PIXEL PARTICLES...
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* Skip Intro Button during Scenes 1-3 */}
      {stage !== 'hero' && (
        <button
          type="button"
          onClick={handleSkip}
          className="font-mono-tech fixed right-6 bottom-6 z-30 border border-white/20 bg-[#050505]/80 px-3.5 py-1.5 text-[10px] tracking-[0.2em] text-[#8E929B] backdrop-blur-sm transition-colors hover:border-[#FF4D1C] hover:text-white"
        >
          SKIP INTRO →
        </button>
      )}

      {/* SCENE 4 & 5: HERO COMPOSITION WITH 3D ANIMATED INTRODUCTION SUBTITLES */}
      <AnimatePresence>
        {stage === 'hero' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8"
          >
            {/* Left Column: Enormous Name + 6-Line 3D Animated Introduction Subtitles */}
            <motion.div
              style={{
                rotateX: textRotateX,
                z: textZ,
                transformStyle: 'preserve-3d',
              }}
              className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
            >
              <div className="mb-3 inline-flex items-center gap-2 border border-white/15 bg-[#050505]/80 px-3 py-1 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF4D1C]" />
                <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E929B] uppercase">
                  BIOTECHNOLOGY × COMPUTATIONAL SCIENCE
                </span>
              </div>

              {/* 6-Line 3D Staggered Perspective Subtitles */}
              <div className="w-full space-y-2" style={{ perspective: '1000px' }}>
                {INTRO_SUBTITLES.map((line, lineIdx) => {
                  const words = line.text.split(' ');
                  const isMainName = line.text === 'RAHUL MISHRA';

                  if (isMainName) {
                    return (
                      <motion.h1
                        key={line.text}
                        initial={{ opacity: 0, z: -140, rotateX: -38, y: 24 }}
                        animate={{ opacity: 1, z: 0, rotateX: 0, y: 0 }}
                        transition={{
                          delay: 0.16,
                          duration: 0.75,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-white drop-shadow-[0_0_24px_rgba(255,77,28,0.22)] sm:text-7xl lg:text-[5.2rem]"
                      >
                        {words.map((w, wi) => (
                          <motion.span
                            key={wi}
                            initial={{ opacity: 0, rotateY: -35, z: -80 }}
                            animate={{ opacity: 1, rotateY: 0, z: 0 }}
                            transition={{ delay: 0.18 + wi * 0.1, duration: 0.6 }}
                            className="mr-3 inline-block"
                          >
                            {w}
                          </motion.span>
                        ))}
                      </motion.h1>
                    );
                  }

                  return (
                    <motion.p
                      key={line.text}
                      initial={{
                        opacity: 0,
                        z: lineIdx % 2 === 0 ? -120 : -90,
                        rotateX: lineIdx % 2 === 0 ? 32 : -28,
                        rotateY: lineIdx % 2 === 0 ? -8 : 8,
                        y: 18,
                      }}
                      animate={{
                        opacity: 1,
                        z: 0,
                        rotateX: 0,
                        rotateY: 0,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.08 + lineIdx * 0.22,
                        duration: 0.65,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`${
                        line.size === 'md'
                          ? 'font-display text-xl font-semibold tracking-wide sm:text-3xl'
                          : 'font-mono-tech text-xs tracking-[0.16em] sm:text-sm'
                      } ${
                        line.accent
                          ? 'text-[#FF4D1C] drop-shadow-[0_0_16px_rgba(255,77,28,0.35)]'
                          : 'text-[#CBD5E1]'
                      } uppercase`}
                    >
                      {words.map((word, wi) => (
                        <motion.span
                          key={`${lineIdx}-${wi}`}
                          initial={{ opacity: 0, y: 12, rotateX: 40 }}
                          animate={{ opacity: 1, y: 0, rotateX: 0 }}
                          transition={{
                            delay: 0.1 + lineIdx * 0.22 + wi * 0.035,
                            duration: 0.45,
                          }}
                          className="mr-1.5 inline-block"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.p>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20, z: -60 }}
                animate={{ opacity: 1, y: 0, z: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 bg-[#FF4D1C] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff6238]"
                >
                  <span>EXPLORE MY WORK</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PERSONAL.resumePath}
                  download="Rahul_Mishra_Resume.pdf"
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#050505]/70 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                >
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD RESUME</span>
                </a>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="font-mono-tech inline-flex items-center gap-1.5 border border-white/15 bg-[#050505]/70 px-4 py-3.5 text-[10px] tracking-[0.18em] text-[#8E929B] uppercase transition-colors hover:border-[#FF4D1C] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>REPLAY 3D INTRO</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Right Portrait Column — Floating Transparent Die-Cut Sticker */}
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2 }}
              className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[270px] sm:max-w-[340px] lg:max-w-[430px]"
              >
                <img
                  src={PERSONAL.portraitPath}
                  alt="Rahul Mishra — M.Sc. Biotechnology & Computational Biology"
                  className="h-auto w-full select-none object-contain drop-shadow-[0_22px_42px_rgba(0,0,0,0.92)] drop-shadow-[0_0_26px_rgba(255,77,28,0.16)]"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll indicator */}
      {stage === 'hero' && (
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="font-mono-tech absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] tracking-[0.25em] text-[#8E929B] transition-colors hover:text-[#FF4D1C]"
        >
          <span>SCROLL</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#FF4D1C]" />
        </a>
      )}
    </section>
  );
}
