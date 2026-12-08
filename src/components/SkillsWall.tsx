import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen, Cpu, Dna, FlaskConical, Microscope } from 'lucide-react';
import {
  BIOINFORMATICS_ACTIVITIES,
  CAPABILITY_INDEX,
  COMPUTATIONAL_SKILLS,
  LAB_SKILLS_GROUPED,
} from '../data/portfolioData';
import KineticHeading3D from './KineticHeading3D';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsWall() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [labTab, setLabTab] = useState<'handsOn' | 'courseworkExposure' | 'theoreticalKnowledge'>('handsOn');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-bar-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.comp-skills-grid',
          start: 'top 82%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const labTabMeta = {
    handsOn: {
      label: '1. Hands-On Lab Experience',
      subtitle: 'Practical techniques performed directly during wet-lab coursework',
      items: LAB_SKILLS_GROUPED.handsOn,
    },
    courseworkExposure: {
      label: '2. Academic Coursework Exposure',
      subtitle: 'Molecular protocols practiced under academic laboratory guidance',
      items: LAB_SKILLS_GROUPED.courseworkExposure,
    },
    theoreticalKnowledge: {
      label: '3. Theoretical Knowledge',
      subtitle: 'Conceptual frameworks studied through coursework & certifications',
      items: LAB_SKILLS_GROUPED.theoreticalKnowledge,
    },
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#050505]/65 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Reference-video numbered capability rows (00:21-00:23) */}
        <div className="mb-20">
          <p className="font-mono-tech mb-2 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
            02 // CAPABILITIES
          </p>
          <h2 className="font-display mb-10 text-5xl font-bold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl">
            WHAT I FOCUS ON
          </h2>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {CAPABILITY_INDEX.map((row) => (
              <a
                key={row.num}
                href={`#${row.target}`}
                className="group flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-3"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono-tech text-xs text-[#FF4D1C]">{row.num}</span>
                  <h3 className="font-display text-xl font-semibold tracking-wide text-white transition-transform duration-200 group-hover:translate-x-2 sm:text-2xl">
                    {row.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="max-w-md text-xs text-[#8E929B] sm:text-right">{row.summary}</p>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#8E929B] transition-all group-hover:translate-x-1 group-hover:text-[#FF4D1C]" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Computational & Programming Skills */}
        <div className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <KineticHeading3D
              eyebrow="COMPUTATIONAL & PROGRAMMING"
              title="TECHNICAL SKILLS"
              accentWord="SKILLS"
              subtitle="Honest proficiency: Beginner level across core programming and data tools."
              size="lg"
              as="h3"
              tiled
            />
            <span className="font-mono-tech inline-flex items-center gap-2 border border-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-[#8E929B] uppercase">
              <Cpu className="h-3.5 w-3.5 text-[#FF4D1C]" />
              BEGINNER LEVEL
            </span>
          </div>

          <div className="comp-skills-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPUTATIONAL_SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="group border border-white/10 bg-[#0B0B0E] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4D1C]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-white">{skill.name}</span>
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4D1C] uppercase">
                    {skill.level}
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden bg-white/10">
                  <div
                    className="skill-bar-fill h-full bg-[#FF4D1C]"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bioinformatics & Computational Biology */}
        <div className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <KineticHeading3D
              eyebrow="COMPUTATIONAL BIOLOGY"
              title="BIOINFORMATICS"
              accentWord="BIOINFORMATICS"
              subtitle="Documented transcriptomic workflows, GEO exploration, and biological interpretation."
              size="lg"
              as="h3"
              tiled
            />
            <Dna className="h-5 w-5 text-[#FF4D1C]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BIOINFORMATICS_ACTIVITIES.map((act, i) => (
              <div
                key={act.title}
                className="border border-white/10 bg-[#0B0B0E] p-5 transition-colors hover:border-[#FF4D1C]/60"
              >
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4D1C]">
                  0{i + 1}
                </span>
                <h4 className="mt-2 text-sm font-semibold text-white">{act.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#8E929B]">{act.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Laboratory & Experimental Skills — Strictly separated into 3 tiers */}
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <KineticHeading3D
              eyebrow="WET-LAB & EXPERIMENTAL"
              title="LABORATORY SKILLS"
              accentWord="LABORATORY"
              subtitle="Separated strictly into hands-on experience, coursework exposure, and theory."
              size="lg"
              as="h3"
              tiled
            />
            <div className="flex flex-wrap gap-2">
              {(['handsOn', 'courseworkExposure', 'theoreticalKnowledge'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLabTab(key)}
                  className={`font-mono-tech border px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase transition-colors ${
                    labTab === key
                      ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                      : 'border-white/15 bg-transparent text-[#8E929B] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {labTabMeta[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-white/15 bg-[#0B0B0E] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              {labTab === 'handsOn' && <FlaskConical className="h-4 w-4 text-[#FF4D1C]" />}
              {labTab === 'courseworkExposure' && <Microscope className="h-4 w-4 text-[#FF4D1C]" />}
              {labTab === 'theoreticalKnowledge' && <BookOpen className="h-4 w-4 text-[#FF4D1C]" />}
              <p className="font-mono-tech text-xs tracking-wider text-[#8E929B]">
                {labTabMeta[labTab].subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {labTabMeta[labTab].items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D1C]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
