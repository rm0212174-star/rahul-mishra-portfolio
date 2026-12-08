import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface KineticHeading3DProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  accentWord?: string;
  size?: 'xl' | 'lg' | 'md';
  tiled?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export default function KineticHeading3D({
  title,
  eyebrow,
  subtitle,
  accentWord,
  size = 'lg',
  tiled = true,
  as = 'h2',
  className = '',
}: KineticHeading3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isMobile = window.innerWidth < 768;
    const chars = el.querySelectorAll<HTMLElement>('.k3d-char');
    const subWords = el.querySelectorAll<HTMLElement>('.k3d-subword');
    const subWrap = el.querySelector<HTMLElement>('.k3d-subtitle');

    const ctx = gsap.context(() => {
      // Initial 3D scattered depth state before entering viewport
      chars.forEach((char, i) => {
        const dir = i % 4;
        const startX = isMobile ? 0 : dir === 0 ? -36 : dir === 1 ? 36 : (i % 2 === 0 ? -18 : 18);
        const startY = dir === 2 ? -42 : 42;
        const startZ = -180 - (i % 5) * 35;
        const rotX = (i % 2 === 0 ? 1 : -1) * (isMobile ? 38 : 65);
        const rotY = (i % 3 === 0 ? -1 : 1) * (isMobile ? 30 : 52);

        gsap.set(char, {
          x: startX,
          y: startY,
          z: startZ,
          rotateX: rotX,
          rotateY: rotY,
          scale: 0.78,
          opacity: 0,
        });
      });

      if (subWrap) {
        gsap.set(subWrap, { z: -140, opacity: 0, rotateX: 22 });
      }
      if (subWords.length > 0) {
        gsap.set(subWords, { y: 18, z: -80, rotateX: 35, opacity: 0 });
      }

      // Scrubbed entrance: assemble from 3D space as user scrolls in
      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 94%',
          end: 'top 42%',
          scrub: 0.65,
        },
      });

      enterTl.to(chars, {
        x: 0,
        y: 0,
        z: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        stagger: 0.025,
        ease: 'power3.out',
      });

      if (subWrap) {
        enterTl.to(
          subWrap,
          {
            z: 0,
            opacity: 1,
            rotateX: 0,
            ease: 'power2.out',
          },
          0.15
        );
      }

      if (subWords.length > 0) {
        enterTl.to(
          subWords,
          {
            y: 0,
            z: 0,
            rotateX: 0,
            opacity: 1,
            stagger: 0.03,
            ease: 'power2.out',
          },
          0.2
        );
      }

      // Scrubbed approach + exit scatter as section leaves top of viewport
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 18%',
          end: 'bottom -20%',
          scrub: 0.65,
        },
      });

      exitTl
        .to(chars, {
          z: isMobile ? 16 : 36,
          scale: 1.03,
          duration: 0.35,
          ease: 'power1.out',
        })
        .to(chars, {
          z: -160,
          y: -24,
          rotateX: -32,
          rotateY: (i) => (i % 2 === 0 ? -18 : 18),
          opacity: 0.2,
          stagger: 0.015,
          duration: 0.65,
          ease: 'power2.in',
        });
    }, el);

    return () => ctx.revert();
  }, [title, subtitle]);

  const sizeClass =
    size === 'xl'
      ? 'text-4xl sm:text-6xl lg:text-7xl'
      : size === 'lg'
        ? 'text-3xl sm:text-5xl lg:text-6xl'
        : 'text-2xl sm:text-4xl lg:text-[2.6rem]';

  const words = title.split(' ');
  const HeadingTag = as;

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      {eyebrow && (
        <p className="font-mono-tech mb-2.5 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
          {eyebrow}
        </p>
      )}

      <HeadingTag
        className={`font-display flex flex-wrap items-center gap-x-3 gap-y-2 font-bold uppercase leading-[0.95] tracking-tight text-white ${sizeClass}`}
        style={{ transformStyle: 'preserve-3d' }}
        aria-label={title}
      >
        {words.map((word, wIdx) => {
          const isAccent =
            accentWord && word.toUpperCase().includes(accentWord.toUpperCase());
          return (
            <span
              key={`${word}-${wIdx}`}
              className="inline-flex flex-wrap gap-[2px] sm:gap-[3px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {word.split('').map((ch, cIdx) => (
                <span
                  key={`${wIdx}-${cIdx}`}
                  aria-hidden="true"
                  className={`k3d-char inline-flex items-center justify-center will-change-transform ${
                    tiled
                      ? `border px-1.5 py-0.5 sm:px-2 sm:py-1 ${
                          isAccent
                            ? 'border-[#FF4D1C]/60 bg-[#FF4D1C]/15 text-[#FF4D1C] shadow-[0_6px_20px_rgba(255,77,28,0.22),2px_2px_0_rgba(255,77,28,0.4)]'
                            : 'border-white/15 bg-[#0B0B0E]/90 text-white shadow-[0_8px_22px_rgba(0,0,0,0.85),2px_2px_0_rgba(255,255,255,0.12)]'
                        }`
                      : isAccent
                        ? 'text-[#FF4D1C] [text-shadow:2px_2px_0_rgba(255,77,28,0.35),4px_4px_12px_rgba(0,0,0,0.8)]'
                        : 'text-white [text-shadow:2px_2px_0_rgba(255,255,255,0.12),4px_4px_12px_rgba(0,0,0,0.8)]'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {ch}
                </span>
              ))}
            </span>
          );
        })}
      </HeadingTag>

      {subtitle && (
        <p
          className="k3d-subtitle font-mono-tech mt-3 max-w-2xl text-xs tracking-wider text-[#8E929B] uppercase sm:text-sm"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {subtitle.split(' ').map((sw, idx) => (
            <span key={idx} className="k3d-subword mr-1.5 inline-block will-change-transform">
              {sw}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
