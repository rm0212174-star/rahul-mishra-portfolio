import { Award, CheckCircle2, Download, ExternalLink, FileText, Globe, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  FOUNDATION_PILLARS,
  PERSONAL,
} from '../data/portfolioData';

export default function FoundationAndResume() {
  return (
    <>
      {/* BUILDING MY FOUNDATION — Authentic Fresher Journey */}
      <section className="relative border-t border-white/10 bg-[#050505]/65 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
                05 // JOURNEY &amp; INITIATIVE
              </p>
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl">
                BUILDING MY
                <br />
                FOUNDATION<span className="text-[#FF4D1C]">.</span>
              </h2>
            </div>
            <p className="font-mono-tech max-w-sm text-xs leading-relaxed text-[#8E929B]">
              FRESHER PROFILE · NO PAID INDUSTRY EXPERIENCE OR INTERNSHIPS CLAIMED — DRIVEN BY
              INDEPENDENT RESEARCH &amp; BUILDING.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FOUNDATION_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="border border-white/10 bg-[#0B0B0E] p-6 transition-colors hover:border-[#FF4D1C]/60"
              >
                <span className="font-mono-tech text-xs text-[#FF4D1C]">{pillar.num}</span>
                <h3 className="font-display mt-2 text-xl font-bold uppercase text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#8E929B] sm:text-sm">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & ACHIEVEMENTS */}
      <section className="relative border-t border-white/10 bg-[#050505]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-mono-tech mb-2 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
              06 // CREDENTIALS &amp; HONORS
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Certifications */}
            <div className="space-y-4 lg:col-span-7">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="border border-white/10 bg-[#0B0B0E] p-5 transition-colors hover:border-[#FF4D1C]/50"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D1C]" />
                      <div>
                        <h3 className="text-sm font-semibold text-white sm:text-base">
                          {cert.title}
                        </h3>
                        <p className="font-mono-tech mt-0.5 text-[11px] text-[#FF4D1C]">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 border border-white/15 px-2.5 py-1 text-[10px] text-white/80 hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                      >
                        VERIFY <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-[#8E929B]">{cert.details}</p>
                  <p className="font-mono-tech mt-2 text-[10px] text-white/60">{cert.meta}</p>
                </div>
              ))}
            </div>

            {/* Achievements & Languages */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="border border-white/15 bg-[#0B0B0E] p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <Trophy className="h-4 w-4 text-[#FF4D1C]" />
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    ACHIEVEMENTS &amp; LEADERSHIP
                  </h3>
                </div>
                <ul className="space-y-3">
                  {ACHIEVEMENTS.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D1C]" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/15 bg-[#0B0B0E] p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-[#FF4D1C]" />
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    LANGUAGES
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-white/10 bg-[#050505] p-3">
                    <span className="block text-sm font-semibold text-white">English</span>
                    <span className="font-mono-tech text-[10px] text-[#FF4D1C]">FLUENT</span>
                  </div>
                  <div className="border border-white/10 bg-[#050505] p-3">
                    <span className="block text-sm font-semibold text-white">Hindi</span>
                    <span className="font-mono-tech text-[10px] text-[#FF4D1C]">NATIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED RESUME SECTION */}
      <section
        id="resume"
        className="relative border-t border-white/10 bg-[#050505]/65 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border border-white/15 bg-[#0B0B0E] p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#FF4D1C]" />
                <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FF4D1C] uppercase">
                  CURRICULUM VITAE · A4 PDF
                </span>
              </div>
              <h2 className="font-display text-4xl font-bold uppercase text-white sm:text-5xl">
                READY FOR REVIEW
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#8E929B]">
                Download my latest ATS-friendly one-page resume covering M.Sc. Biotechnology
                coursework, wet-lab skills, Gastric Cancer GSE17154 analysis, and BioBuddy.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PERSONAL.resumePath}
                download="Rahul_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2.5 bg-[#FF4D1C] px-7 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform hover:-translate-y-0.5 hover:bg-[#ff6238]"
              >
                <Download className="h-4 w-4" />
                <span>DOWNLOAD MY RESUME</span>
              </a>
              <a
                href={PERSONAL.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 px-5 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
              >
                <span>VIEW PDF</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
