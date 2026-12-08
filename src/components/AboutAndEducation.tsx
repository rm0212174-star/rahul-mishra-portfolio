import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, EDUCATION, MARQUEE_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutAndEducation() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });

      gsap.from('.edu-line', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.edu-timeline',
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#050505]/65 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro Split (matching reference video 00:17-00:19) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="about-reveal lg:col-span-5">
            <p className="font-mono-tech mb-3 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
              01 // ABOUT ME
            </p>
            <h2 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl">
              BEYOND
              <br />
              THE LAB<span className="text-[#FF4D1C]">.</span>
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="font-mono-tech inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[11px] tracking-wider text-white/90 transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                >
                  <Sparkles className="h-3 w-3 text-[#FF4D1C]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="about-reveal lg:col-span-7">
            <div className="border border-white/15 bg-[#0B0B0E] p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                <p>
                  I am <strong className="text-white">Rahul Mishra</strong>, an MSc Biotechnology student at{' '}
                  <span className="text-white">Dayananda Sagar University, Bengaluru</span>, with a strong
                  interest in combining biological sciences with computational technologies.
                </p>
                <p>
                  My interests span molecular biology, bioinformatics, genomics, data analysis and
                  artificial intelligence. I enjoy understanding complex biological problems and exploring
                  how computational approaches can help interpret biological data.
                </p>
                <p>
                  I have independently worked on a bioinformatics research project and developed{' '}
                  <span className="text-[#FF4D1C]">BioBuddy</span>, an AI-powered learning platform for
                  biotechnology students. I am continuously developing my technical, analytical and research
                  skills to prepare for opportunities in the biotechnology and computational biology
                  industries.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Stack Marquee (matching 00:20 in reference video) */}
        <div className="mt-14 overflow-hidden border-y border-white/10 py-4">
          <div className="animate-marquee gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8">
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[#8E929B] uppercase">
                  {item}
                </span>
                <span className="text-[#FF4D1C]">◆</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Education Timeline */}
        <div className="edu-timeline mt-20">
          <div className="about-reveal mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
                ACADEMIC TIMELINE
              </p>
              <h3 className="font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                EDUCATION
              </h3>
            </div>
            <p className="font-mono-tech text-xs tracking-wider text-[#8E929B]">
              LIFE SCIENCES → BIOTECHNOLOGY &amp; COMPUTATION
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10">
            {/* Vertical glowing timeline bar */}
            <div className="edu-line absolute top-2 bottom-2 left-1.5 w-[2px] bg-gradient-to-b from-[#FF4D1C] via-white/30 to-transparent sm:left-3" />

            <div className="space-y-8">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.degree}
                  className="about-reveal group relative border border-white/10 bg-[#0B0B0E] p-6 transition-colors hover:border-[#FF4D1C]/60"
                >
                  {/* Timeline glowing marker */}
                  <span
                    className={`absolute top-7 -left-[25px] h-3.5 w-3.5 rounded-full border-2 border-[#050505] sm:-left-[35px] ${
                      index === 0
                        ? 'bg-[#FF4D1C] shadow-[0_0_15px_#FF4D1C]'
                        : 'bg-white/70'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-[#FF4D1C]" />
                        <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#FF4D1C] uppercase">
                          {edu.status}
                        </span>
                      </div>
                      <h4 className="font-display mt-1 text-2xl font-bold uppercase text-white sm:text-3xl">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-white/90">
                        {edu.institution} <span className="text-[#8E929B]">· {edu.location}</span>
                      </p>
                    </div>

                    <span className="font-mono-tech border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-white/80">
                      {edu.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#8E929B]">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
