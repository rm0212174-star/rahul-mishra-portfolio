import { useState } from 'react';
import { RESEARCH_NODES } from '../data/portfolioData';
import BiotechArcadeGame from './BiotechArcadeGame';

export default function ResearchUniverse() {
  const [activeNodeId, setActiveNodeId] = useState<string>(RESEARCH_NODES[0].id);

  const activeNode =
    RESEARCH_NODES.find((n) => n.id === activeNodeId) || RESEARCH_NODES[0];

  return (
    <section
      id="research"
      className="relative border-t border-white/10 bg-[#050505]/80 py-20 backdrop-blur-[1px] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono-tech mb-2 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
            04 // RESEARCH UNIVERSE
          </p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl">
            QUESTIONS THAT DRIVE
            <br />
            MY CURIOSITY<span className="text-[#FF4D1C]">.</span>
          </h2>
        </div>

        {/* Interactive Node Graph + Question Display */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="relative h-[380px] overflow-hidden border border-white/15 bg-[#0B0B0E]/90 sm:h-[430px] lg:col-span-7">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {RESEARCH_NODES.map((node, i) => {
                const next = RESEARCH_NODES[(i + 1) % RESEARCH_NODES.length];
                const cross = RESEARCH_NODES[(i + 3) % RESEARCH_NODES.length];
                const isLit = node.id === activeNodeId || next.id === activeNodeId;
                return (
                  <g key={node.id}>
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={isLit ? 'rgba(255,77,28,0.55)' : 'rgba(255,255,255,0.1)'}
                      strokeWidth={isLit ? '0.45' : '0.25'}
                    />
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={cross.x}
                      y2={cross.y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="0.2"
                    />
                  </g>
                );
              })}
            </svg>

            {RESEARCH_NODES.map((node) => {
              const isSelected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`font-mono-tech absolute -translate-x-1/2 -translate-y-1/2 border px-2.5 py-1 text-[10px] tracking-wider whitespace-nowrap transition-all duration-200 sm:text-[11px] ${
                    isSelected
                      ? 'z-20 scale-105 border-[#FF4D1C] bg-[#FF4D1C] text-white shadow-[0_0_20px_rgba(255,77,28,0.45)]'
                      : 'z-10 border-white/20 bg-[#050505]/90 text-white/85 hover:border-[#FF4D1C]'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between border border-white/15 bg-[#0B0B0E]/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4D1C] uppercase">
                ACTIVE RESEARCH DOMAIN
              </span>
              <h3 className="font-display mt-2 text-3xl font-bold uppercase text-white">
                {activeNode.label}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                &ldquo;{activeNode.question}&rdquo;
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="font-mono-tech mb-3 text-[10px] tracking-[0.2em] text-[#8E929B] uppercase">
                EXPLORE ALL 10 DOMAINS
              </p>
              <div className="flex flex-wrap gap-1.5">
                {RESEARCH_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveNodeId(n.id)}
                    className={`font-mono-tech border px-2 py-1 text-[10px] transition-colors ${
                      n.id === activeNodeId
                        ? 'border-[#FF4D1C] text-[#FF4D1C]'
                        : 'border-white/10 text-[#8E929B] hover:text-white'
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Playable Reference-Inspired Dot-Matrix Game */}
        <BiotechArcadeGame />
      </div>
    </section>
  );
}
