import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, ExternalLink, Layers, Sparkles, X } from 'lucide-react';
import { BIOBUDDY_FEATURES, GASTRIC_WORKFLOW, PERSONAL } from '../data/portfolioData';
import KineticHeading3D from './KineticHeading3D';

const HEATMAP_CELLS = [
  0.85, 0.22, 0.74, 0.15, 0.91, 0.34, 0.65, 0.18,
  0.25, 0.88, 0.19, 0.79, 0.28, 0.93, 0.21, 0.72,
  0.76, 0.31, 0.84, 0.42, 0.19, 0.67, 0.89, 0.27,
  0.14, 0.72, 0.35, 0.86, 0.48, 0.17, 0.78, 0.92,
  0.68, 0.19, 0.91, 0.29, 0.77, 0.41, 0.16, 0.83,
];

export default function ProjectsShowcase() {
  const [selectedBioBuddyIdx, setSelectedBioBuddyIdx] = useState(0);
  const [gastricModalOpen, setGastricModalOpen] = useState(false);

  const activeFeature = BIOBUDDY_FEATURES[selectedBioBuddyIdx];

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#050505]/65 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <KineticHeading3D
            eyebrow="03 // FEATURED WORK"
            title="FEATURED PROJECTS"
            accentWord="PROJECTS"
            subtitle="Independent computational biology research and full-stack AI platforms."
            size="xl"
            tiled
          />
        </div>

        <div className="space-y-16">
          {/* PROJECT 01: GASTRIC CANCER BIOINFORMATICS */}
          <article className="border border-white/15 bg-[#0B0B0E] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Narrative */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-tech bg-[#FF4D1C] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-white">
                      PROJECT 01
                    </span>
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8E929B]">
                      NCBI GEO: GSE17154 · PLATFORM: GPL6699
                    </span>
                  </div>

                  <KineticHeading3D
                    title="GASTRIC CANCER ANALYSIS"
                    accentWord="CANCER"
                    subtitle="Using NCBI GEO GSE17154 Dataset · Platform GPL6699"
                    size="md"
                    as="h3"
                    tiled={false}
                    className="mt-4"
                  />

                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    An independent bioinformatics project focused on exploring gene expression data
                    associated with gastric cancer using the public NCBI GEO GSE17154 dataset.
                  </p>

                  <div className="mt-6">
                    <p className="font-mono-tech mb-3 text-[10px] tracking-[0.2em] text-[#8E929B] uppercase">
                      DOCUMENTED PROJECT ACTIVITIES
                    </p>
                    <ul className="grid grid-cols-1 gap-2 text-xs text-white/90 sm:grid-cols-2">
                      {[
                        'Dataset selection & GEO download',
                        'Python / R-based analysis',
                        'Data cleaning & preprocessing',
                        'Statistical analysis',
                        'Differential gene expression analysis',
                        'Identification of relevant genes',
                        'Data visualization',
                        'Biological interpretation & GitHub docs',
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-[#FF4D1C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={PERSONAL.gastricRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF4D1C] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-transform hover:-translate-y-0.5"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>VIEW GASTRIC CANCER PROJECT</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setGastricModalOpen(true)}
                    className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    <Layers className="h-4 w-4" />
                    <span>EXPLORE PROJECT</span>
                  </button>
                </div>
              </div>

              {/* Right Visual Workflow + Illustrative Heatmap */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                {/* Illustrative Expression Heatmap Strip */}
                <div className="border border-white/10 bg-[#050505] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E929B]">
                      ILLUSTRATIVE EXPRESSION MATRIX
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#FF4D1C]">
                      LOW ── HIGH
                    </span>
                  </div>
                  <div className="grid grid-cols-8 gap-1.5">
                    {HEATMAP_CELLS.map((val, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0.35 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: (idx % 8) * 0.04, duration: 0.4 }}
                        className="h-5 rounded-[1px] transition-transform hover:scale-110"
                        style={{
                          backgroundColor:
                            val > 0.6
                              ? `rgba(255, 77, 28, ${0.35 + val * 0.6})`
                              : `rgba(248, 250, 252, ${0.06 + val * 0.28})`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* 8-Step Pipeline Flow */}
                <div className="border border-white/10 bg-[#050505] p-5">
                  <p className="font-mono-tech mb-4 text-[10px] tracking-[0.2em] text-[#FF4D1C] uppercase">
                    ANALYSIS WORKFLOW PIPELINE
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {GASTRIC_WORKFLOW.map((step, i) => (
                      <div
                        key={step}
                        className="flex items-center justify-between border border-white/10 bg-[#0B0B0E] px-3 py-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-tech text-[10px] text-[#FF4D1C]">
                            0{i + 1}
                          </span>
                          <span className="font-mono-tech text-[11px] tracking-wider text-white">
                            {step}
                          </span>
                        </div>
                        {i < GASTRIC_WORKFLOW.length - 1 && (
                          <ArrowDown className="h-3 w-3 text-[#8E929B] sm:hidden" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PROJECT 02: BIOBUDDY */}
          <article className="border border-white/15 bg-[#0B0B0E] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Interactive Floating UI Showcase */}
              <div className="order-2 flex flex-col justify-between gap-4 lg:order-1 lg:col-span-6">
                <div className="border border-white/15 bg-[#050505] p-5">
                  <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D1C]" />
                      <span className="font-mono-tech text-xs tracking-wider text-white">
                        BIOBUDDY // MODULE EXPLORER
                      </span>
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#8E929B]">
                      10 INTERACTIVE TOOLS
                    </span>
                  </div>

                  {/* Interactive 10-feature selector */}
                  <div className="grid grid-cols-2 gap-2">
                    {BIOBUDDY_FEATURES.map((feat, idx) => {
                      const isSelected = idx === selectedBioBuddyIdx;
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => setSelectedBioBuddyIdx(idx)}
                          className={`flex items-center gap-2 border px-3 py-2 text-left transition-all ${
                            isSelected
                              ? 'border-[#FF4D1C] bg-[#FF4D1C]/15 text-white'
                              : 'border-white/10 bg-[#0B0B0E] text-[#8E929B] hover:border-white/30 hover:text-white'
                          }`}
                        >
                          <span className="font-mono-tech text-[10px] text-[#FF4D1C]">
                            {feat.id}
                          </span>
                          <span className="truncate text-xs font-medium">{feat.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Feature Preview Card */}
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-4 border border-[#FF4D1C]/40 bg-[#0B0B0E] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#FF4D1C]" />
                      <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-white uppercase">
                        {activeFeature.id} · {activeFeature.name}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {activeFeature.desc}
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Right Narrative */}
              <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-tech bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-[#050505]">
                      PROJECT 02
                    </span>
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#FF4D1C]">
                      INDEPENDENT FULL-STACK PLATFORM
                    </span>
                  </div>

                  <KineticHeading3D
                    title="BIOBUDDY"
                    accentWord="BIOBUDDY"
                    subtitle="AI Study and Laboratory Assistant for Biotechnology Students"
                    size="md"
                    as="h3"
                    tiled={false}
                    className="mt-4"
                  />

                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    BioBuddy is an AI-powered learning platform designed to support biotechnology
                    students through interactive educational tools, laboratory equipment guidance,
                    and AI-assisted learning.
                  </p>

                  <div className="mt-6">
                    <p className="font-mono-tech mb-2.5 text-[10px] tracking-[0.2em] text-[#8E929B] uppercase">
                      TECHNOLOGY STACK
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['JavaScript', 'Node.js', 'Supabase', 'Gemini API', 'Render Deployment'].map(
                        (tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech border border-white/15 bg-[#050505] px-3 py-1 text-[11px] text-white/90"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={PERSONAL.biobuddyLive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF4D1C] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>VISIT LIVE PROJECT</span>
                  </a>

                  <a
                    href={PERSONAL.biobuddyRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>VIEW BIOBUDDY SOURCE</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Dedicated Portfolio Source Strip (distinct from BioBuddy & Gastric Cancer) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-white/15 bg-[#0B0B0E] p-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4D1C] uppercase">
              PORTFOLIO ARCHITECTURE · REACT + THREE.JS + R3F + GSAP
            </span>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Interactive 3D biotechnology &amp; computational biology portfolio source repository.
            </p>
          </div>
          <a
            href={PERSONAL.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 border border-white/25 px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
          >
            <Code2 className="h-4 w-4" />
            <span>VIEW PORTFOLIO SOURCE</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Gastric Cancer Project Modal */}
      <AnimatePresence>
        {gastricModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setGastricModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-white/20 bg-[#0B0B0E] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4D1C]">
                    NCBI GEO GSE17154 · GPL6699
                  </span>
                  <h4 className="font-display mt-1 text-2xl font-bold uppercase text-white sm:text-3xl">
                    Gastric Cancer Transcriptomic Analysis
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setGastricModalOpen(false)}
                  className="border border-white/15 p-2 text-[#8E929B] hover:border-[#FF4D1C] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#CBD5E1]">
                <p>
                  This independent computational biology project analyzes publicly available gastric
                  cancer gene-expression microarray data from NCBI GEO (<strong className="text-white">GSE17154</strong>,
                  platform <strong className="text-white">GPL6699</strong>).
                </p>
                <p>
                  The workflow uses Python, R, Bioconductor, <code className="text-[#FF4D1C]">limma</code>,
                  and STRING for quality control, probe-level annotation, differential expression
                  contrasts, Gene Ontology / pathway enrichment, and protein–protein interaction
                  network exploration—with full reproducibility scripts documented on GitHub.
                </p>
                <p className="font-mono-tech border border-white/10 bg-[#050505] p-3 text-xs text-[#8E929B]">
                  Note: Exploratory computational analysis on public dataset GSE17154; no clinical
                  or experimental biomarker validation is claimed.
                </p>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <a
                  href="https://github.com/rm0212174-star/Gastric-Cancer-GSE17154"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FF4D1C] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-white uppercase"
                >
                  <span>OPEN ON GITHUB</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
