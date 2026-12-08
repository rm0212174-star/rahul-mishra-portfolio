import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

const WAVES = ['BIOLOGY × CODE', 'GENOME LAB', 'BIOBUDDY AI'];

export default function BiotechArcadeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'playing' | 'won'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [waveIdx, setWaveIdx] = useState(0);
  const [muted, setMuted] = useState(false);

  const stateRef = useRef({
    status: 'idle' as 'idle' | 'playing' | 'won',
    score: 0,
    waveIdx: 0,
    muted: false,
    paddleX: 0.5, // normalized 0..1
    moveLeft: false,
    moveRight: false,
    ball: { x: 0, y: 0, vx: 3.4, vy: -3.8, r: 7 },
    bricks: [] as Array<{ x: number; y: number; size: number; alive: boolean; accent: boolean }>,
    sparks: [] as Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>,
  });

  useEffect(() => {
    stateRef.current.muted = muted;
  }, [muted]);

  const playTone = useCallback((freq: number, dur = 0.06, type: OscillatorType = 'triangle') => {
    if (stateRef.current.muted) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      // Ignore audio restrictions
    }
  }, []);

  const buildBricksForWave = useCallback((canvas: HTMLCanvasElement, wIdx: number) => {
    const w = canvas.width;
    const h = canvas.height;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    if (!octx) return;

    const label = WAVES[wIdx % WAVES.length];
    const fontSize = Math.min(Math.max(w * 0.11, 32), 78);
    octx.fillStyle = '#ffffff';
    octx.font = `700 ${fontSize}px Oswald, sans-serif`;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText(label, w / 2, h * 0.36);

    const img = octx.getImageData(0, 0, w, Math.floor(h * 0.65)).data;
    const step = w < 540 ? 9 : 11;
    const brickSize = w < 540 ? 6 : 7.5;
    const nextBricks: Array<{ x: number; y: number; size: number; alive: boolean; accent: boolean }> = [];

    for (let y = 16; y < Math.floor(h * 0.65); y += step) {
      for (let x = 16; x < w - 16; x += step) {
        const alpha = img[(y * w + x) * 4 + 3];
        if (alpha > 128) {
          nextBricks.push({
            x,
            y,
            size: brickSize,
            alive: true,
            accent: x > w * 0.42 && x < w * 0.58,
          });
        }
      }
    }
    stateRef.current.bricks = nextBricks;
    stateRef.current.ball = {
      x: w * 0.5,
      y: h * 0.82,
      vx: (Math.random() > 0.5 ? 1 : -1) * (w < 540 ? 2.8 : 3.6),
      vy: -(w < 540 ? 3.2 : 4.1),
      r: w < 540 ? 6 : 7,
    };
  }, []);

  const startGame = useCallback(
    (resetWave = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const nextWave = resetWave ? 0 : stateRef.current.waveIdx;
      if (resetWave) {
        stateRef.current.score = 0;
        setScore(0);
      }
      stateRef.current.waveIdx = nextWave;
      setWaveIdx(nextWave);
      buildBricksForWave(canvas, nextWave);
      stateRef.current.status = 'playing';
      setStatus('playing');
      playTone(520, 0.08);
    },
    [buildBricksForWave, playTone]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      if (stateRef.current.bricks.length === 0) {
        buildBricksForWave(canvas, stateRef.current.waveIdx);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.moveLeft = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.moveRight = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.moveLeft = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.moveRight = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let animId = 0;
    const loop = () => {
      const w = canvas.width;
      const h = canvas.height;
      const st = stateRef.current;

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, w, h);

      // Subtle 3D perspective grid floor
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      // Keyboard paddle movement
      if (st.moveLeft) st.paddleX = Math.max(0.08, st.paddleX - 0.018);
      if (st.moveRight) st.paddleX = Math.min(0.92, st.paddleX + 0.018);

      const paddleW = Math.min(120, w * 0.24);
      const paddleH = 10;
      const paddlePx = st.paddleX * w - paddleW / 2;
      const paddlePy = h - 28;

      // Update ball & collisions when playing
      if (st.status === 'playing') {
        const b = st.ball;
        b.x += b.vx;
        b.y += b.vy;

        if (b.x - b.r < 0) {
          b.x = b.r;
          b.vx = Math.abs(b.vx);
          playTone(260, 0.04);
        }
        if (b.x + b.r > w) {
          b.x = w - b.r;
          b.vx = -Math.abs(b.vx);
          playTone(260, 0.04);
        }
        if (b.y - b.r < 0) {
          b.y = b.r;
          b.vy = Math.abs(b.vy);
          playTone(300, 0.04);
        }

        // Paddle collision
        if (
          b.y + b.r >= paddlePy &&
          b.y - b.r <= paddlePy + paddleH &&
          b.x >= paddlePx - 6 &&
          b.x <= paddlePx + paddleW + 6 &&
          b.vy > 0
        ) {
          const hitOffset = (b.x - (paddlePx + paddleW / 2)) / (paddleW / 2);
          b.vx = hitOffset * 4.8;
          b.vy = -Math.abs(b.vy);
          playTone(440, 0.05);
        }

        // Bottom miss -> reset ball cleanly onto paddle (no harsh game over frustration)
        if (b.y - b.r > h + 10) {
          b.x = st.paddleX * w;
          b.y = paddlePy - 14;
          b.vy = -Math.abs(b.vy);
          playTone(180, 0.08, 'sawtooth');
        }

        // Brick collisions
        let aliveCount = 0;
        for (const br of st.bricks) {
          if (!br.alive) continue;
          aliveCount++;
          if (
            b.x + b.r > br.x - br.size / 2 &&
            b.x - b.r < br.x + br.size / 2 &&
            b.y + b.r > br.y - br.size / 2 &&
            b.y - b.r < br.y + br.size / 2
          ) {
            br.alive = false;
            b.vy = -b.vy;
            st.score += 10;
            setScore(st.score);
            setHighScore((prev) => Math.max(prev, st.score));
            playTone(br.accent ? 680 : 540, 0.05);

            for (let s = 0; s < 5; s++) {
              st.sparks.push({
                x: br.x,
                y: br.y,
                vx: (Math.random() - 0.5) * 4.5,
                vy: (Math.random() - 0.5) * 4.5,
                life: 1.0,
                color: br.accent ? '#FF4D1C' : '#F8FAFC',
              });
            }
            break;
          }
        }

        if (aliveCount === 0) {
          const nextWave = (st.waveIdx + 1) % WAVES.length;
          st.waveIdx = nextWave;
          setWaveIdx(nextWave);
          buildBricksForWave(canvas, nextWave);
          playTone(880, 0.14);
        }
      }

      // Render 3D-shaded Dot-Matrix Bricks
      for (const br of st.bricks) {
        if (!br.alive) continue;
        // 3D depth shadow offset
        ctx.fillStyle = br.accent ? 'rgba(255, 77, 28, 0.3)' : 'rgba(148, 163, 184, 0.25)';
        ctx.fillRect(br.x - br.size / 2 + 2, br.y - br.size / 2 + 2, br.size, br.size);

        ctx.fillStyle = br.accent ? '#FF4D1C' : '#F8FAFC';
        ctx.fillRect(br.x - br.size / 2, br.y - br.size / 2, br.size, br.size);
      }

      // Render Sparks
      for (let i = st.sparks.length - 1; i >= 0; i--) {
        const sp = st.sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.04;
        if (sp.life <= 0) {
          st.sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x, sp.y, 3, 3);
      }
      ctx.globalAlpha = 1;

      // Render Bio-Laser Paddle with 3D glow
      ctx.shadowColor = '#FF4D1C';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#FF4D1C';
      ctx.fillRect(paddlePx, paddlePy, paddleW, paddleH);
      ctx.shadowBlur = 0;

      // Render Energy Orb
      if (st.status === 'playing') {
        ctx.beginPath();
        ctx.arc(st.ball.x, st.ball.y, st.ball.r, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = '#FF4D1C';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(loop);
    };

    loop();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [buildBricksForWave, playTone]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const norm = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0.08), 0.92);
    stateRef.current.paddleX = norm;
  };

  return (
    <div className="mt-16 border border-white/15 bg-[#0B0B0E] p-4 sm:p-6">
      {/* Arcade Header & Scoreboard */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#FF4D1C] uppercase">
            INTERACTIVE 3D DOT-MATRIX CHALLENGE
          </span>
          <h3 className="font-display text-3xl font-bold uppercase text-white sm:text-4xl">
            BREAK IT IF YOU CAN
          </h3>
          <p className="font-mono-tech mt-1 text-[11px] text-[#8E929B]">
            Move mouse / touch or use ← → Arrow keys (or A/D) to shatter the biotech matrix.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="border border-white/15 bg-[#050505] px-3 py-1.5 text-center">
            <span className="font-mono-tech block text-[9px] text-[#8E929B]">SCORE</span>
            <span className="font-mono-tech text-sm font-bold text-[#FF4D1C]">{score}</span>
          </div>
          <div className="border border-white/15 bg-[#050505] px-3 py-1.5 text-center">
            <span className="font-mono-tech block text-[9px] text-[#8E929B]">BEST</span>
            <span className="font-mono-tech text-sm font-bold text-white">{highScore}</span>
          </div>
          <div className="border border-white/15 bg-[#050505] px-3 py-1.5 text-center">
            <span className="font-mono-tech block text-[9px] text-[#8E929B]">WAVE</span>
            <span className="font-mono-tech text-sm font-bold text-white">0{waveIdx + 1}</span>
          </div>

          <button
            type="button"
            aria-label={muted ? 'Unmute game sound' : 'Mute game sound'}
            onClick={() => setMuted((m) => !m)}
            className="border border-white/15 bg-[#050505] p-2.5 text-white/80 hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => startGame(true)}
            className="font-mono-tech inline-flex items-center gap-1.5 border border-white/20 bg-[#050505] px-3.5 py-2 text-[10px] tracking-[0.16em] text-white uppercase hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>RESTART</span>
          </button>
        </div>
      </div>

      {/* Playable Game Canvas */}
      <div className="relative overflow-hidden border border-white/10 bg-[#050505]">
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="h-[300px] w-full touch-none cursor-crosshair sm:h-[360px]"
          aria-label="Break It If You Can interactive dot-matrix game"
        />

        {status === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 backdrop-blur-[2px]">
            <button
              type="button"
              onClick={() => startGame(true)}
              className="inline-flex items-center gap-2.5 bg-[#FF4D1C] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase shadow-[0_0_25px_rgba(255,77,28,0.5)] transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>START GAME</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile Touch Controls */}
      <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
        <button
          type="button"
          onTouchStart={() => {
            stateRef.current.moveLeft = true;
          }}
          onTouchEnd={() => {
            stateRef.current.moveLeft = false;
          }}
          onMouseDown={() => {
            stateRef.current.moveLeft = true;
          }}
          onMouseUp={() => {
            stateRef.current.moveLeft = false;
          }}
          className="font-mono-tech flex flex-1 items-center justify-center gap-1 border border-white/15 bg-[#050505] py-3 text-xs text-white active:border-[#FF4D1C] active:bg-[#FF4D1C]/20"
        >
          <ChevronLeft className="h-4 w-4" /> LEFT
        </button>
        <button
          type="button"
          onTouchStart={() => {
            stateRef.current.moveRight = true;
          }}
          onTouchEnd={() => {
            stateRef.current.moveRight = false;
          }}
          onMouseDown={() => {
            stateRef.current.moveRight = true;
          }}
          onMouseUp={() => {
            stateRef.current.moveRight = false;
          }}
          className="font-mono-tech flex flex-1 items-center justify-center gap-1 border border-white/15 bg-[#050505] py-3 text-xs text-white active:border-[#FF4D1C] active:bg-[#FF4D1C]/20"
        >
          RIGHT <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
