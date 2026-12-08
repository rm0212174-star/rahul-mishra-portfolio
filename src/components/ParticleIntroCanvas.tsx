import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { PERSONAL } from '../data/portfolioData';

export type IntroStage = 'sphere' | 'name' | 'reconstruct' | 'hero';

interface ParticleIntroCanvasProps {
  stage: IntroStage;
  onStageChange: (next: IntroStage) => void;
  replayToken: number;
  skipRequested: boolean;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uSphereScale;
  uniform float uScatterMix;
  uniform float uPortraitMix;
  uniform float uPixelRatio;
  uniform float uPointSize;
  uniform vec2 uMouse;

  attribute vec3 aSpherePos;
  attribute vec3 aScatterPos;
  attribute vec3 aTargetPos;
  attribute vec3 aSphereColor;
  attribute vec3 aTargetColor;
  attribute float aRandom;
  attribute float aSize;

  varying vec3 vSphereColor;
  varying vec3 vTargetColor;
  varying float vAlpha;
  varying float vPortraitMix;

  void main() {
    vSphereColor = aSphereColor;
    vTargetColor = aTargetColor;
    vPortraitMix = uPortraitMix;

    // 1. Rotate sphere in 3D during Scene 1
    float angle = uTime * 0.38 * (1.0 - uPortraitMix * 0.85);
    float cs = cos(angle);
    float sn = sin(angle);
    vec3 rotSphere = vec3(
      aSpherePos.x * cs - aSpherePos.z * sn,
      aSpherePos.y,
      aSpherePos.x * sn + aSpherePos.z * cs
    );
    rotSphere *= uSphereScale;

    // 2. Organic independent motion on sphere & scatter
    float motionAmp = (1.0 - uPortraitMix * 0.94);
    vec3 organic = vec3(
      sin(uTime * 1.3 + aRandom * 18.0) * 0.08,
      cos(uTime * 1.1 + aRandom * 23.0) * 0.08,
      sin(uTime * 0.9 + aRandom * 14.0) * 0.08
    ) * motionAmp;

    // 3. Interpolate: Sphere -> Scattered 3D Space -> Reconstructed Portrait
    vec3 pos = mix(rotSphere, aScatterPos, uScatterMix);
    pos += organic;
    pos = mix(pos, aTargetPos, uPortraitMix);

    // 4. Subtle mouse interaction (3D parallax + gentle repulsion)
    vec2 mouseWorld = uMouse * vec2(3.5, 2.2);
    float dMouse = distance(pos.xy, mouseWorld);
    float repel = smoothstep(1.25, 0.0, dMouse) * (0.28 - uPortraitMix * 0.20);
    vec2 dir = normalize(pos.xy - mouseWorld + vec2(0.0001));
    pos.xy += dir * repel;
    pos.z += repel * 0.45;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Depth-of-field & reconstruction point-size transition
    float dof = mix(aSize * 1.55, aSize * 0.92, uPortraitMix);
    float distAtten = 6.2 / max(-mvPosition.z, 1.0);
    gl_PointSize = clamp(uPointSize * dof * distAtten * uPixelRatio, 1.5, 18.0);

    // Depth fade during sphere/scatter, crisp full opacity when reconstructed
    float depthFade = clamp(1.15 - (-mvPosition.z - 4.0) * 0.08, 0.45, 1.0);
    vAlpha = mix(depthFade, 1.0, uPortraitMix);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uColorMix;
  uniform float uGlobalOpacity;

  varying vec3 vSphereColor;
  varying vec3 vTargetColor;
  varying float vAlpha;
  varying float vPortraitMix;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft glow in sphere/scatter, crisp dot in reconstructed portrait
    float edge = mix(0.08, 0.28, vPortraitMix);
    float circle = smoothstep(0.5, edge, d);

    vec3 col = mix(vSphereColor, vTargetColor, uColorMix);
    gl_FragColor = vec4(col, circle * vAlpha * uGlobalOpacity);
  }
`;

export default function ParticleIntroCanvas({
  onStageChange,
  replayToken,
  skipRequested,
}: ParticleIntroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const uniformsRef = useRef<{
    uTime: { value: number };
    uSphereScale: { value: number };
    uScatterMix: { value: number };
    uPortraitMix: { value: number };
    uColorMix: { value: number };
    uPixelRatio: { value: number };
    uPointSize: { value: number };
    uMouse: { value: THREE.Vector2 };
    uGlobalOpacity: { value: number };
  } | null>(null);

  useEffect(() => {
    if (skipRequested && timelineRef.current) {
      timelineRef.current.progress(1);
      onStageChange('hero');
    }
  }, [skipRequested, onStageChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / Math.max(height, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
    camera.position.set(0, 0, 6.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x050505, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let animId = 0;
    let disposed = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = PERSONAL.portraitPath;

    const buildParticles = () => {
      if (disposed) return;

      // Adaptive particle density: sample sticker silhouette preserving exact aspect ratio
      const imgAspect = img.width / Math.max(img.height, 1);
      const sampleH = isMobile ? 120 : 185;
      const sampleW = Math.round(sampleH * imgAspect);
      const offscreen = document.createElement('canvas');
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, sampleW, sampleH);
      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const pixelData = ctx.getImageData(0, 0, sampleW, sampleH).data;

      // Collect ONLY opaque sticker silhouette pixels (alpha > 30) so particles form the die-cut silhouette
      const activePixels: Array<{ px: number; py: number; r: number; g: number; b: number; lum: number }> = [];
      for (let py = 0; py < sampleH; py++) {
        for (let px = 0; px < sampleW; px++) {
          const idx4 = (py * sampleW + px) * 4;
          const a = pixelData[idx4 + 3];
          if (a > 30) {
            const r = pixelData[idx4] / 255;
            const g = pixelData[idx4 + 1] / 255;
            const b = pixelData[idx4 + 2] / 255;
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            activePixels.push({ px, py, r, g, b, lum });
          }
        }
      }

      const count = activePixels.length;
      const spherePos = new Float32Array(count * 3);
      const scatterPos = new Float32Array(count * 3);
      const targetPos = new Float32Array(count * 3);
      const sphereColors = new Float32Array(count * 3);
      const targetColors = new Float32Array(count * 3);
      const randoms = new Float32Array(count);
      const sizes = new Float32Array(count);

      // Compute visible world dimensions at z = 0
      const vFov = (45 * Math.PI) / 180;
      const visH = 2 * Math.tan(vFov / 2) * camera.position.z;
      const visW = visH * aspect;

      const portraitH = isMobile ? visH * 0.40 : visH * 0.68;
      const portraitW = portraitH * imgAspect;
      const offsetX = isMobile ? 0 : visW * 0.22;
      const offsetY = isMobile ? visH * 0.17 : -visH * 0.02;

      const sphereRadius = isMobile ? 1.25 : 1.68;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < count; i++) {
        const { px, py, r, g, b, lum } = activePixels[i];

        targetColors[i * 3] = r;
        targetColors[i * 3 + 1] = g;
        targetColors[i * 3 + 2] = b;

        // Target coordinate in hero sticker silhouette
        const nx = px / (sampleW - 1) - 0.5;
        const ny = 0.5 - py / (sampleH - 1);
        targetPos[i * 3] = offsetX + nx * portraitW;
        targetPos[i * 3 + 1] = offsetY + ny * portraitH;
        targetPos[i * 3 + 2] = (lum - 0.5) * 0.06;

        // Scene 1: Fibonacci 3D Particle Sphere
        const ySphere = 1 - (i / (count - 1)) * 2;
        const radAtY = Math.sqrt(Math.max(0, 1 - ySphere * ySphere));
        const theta = goldenAngle * i;
        const radialJitter = 0.94 + Math.random() * 0.12;
        spherePos[i * 3] = Math.cos(theta) * radAtY * sphereRadius * radialJitter;
        spherePos[i * 3 + 1] = ySphere * sphereRadius * radialJitter;
        spherePos[i * 3 + 2] = Math.sin(theta) * radAtY * sphereRadius * radialJitter;

        // Sphere illumination: white, muted grey, and subtle warm orange (#FF4D1C)
        const paletteRoll = Math.random();
        if (paletteRoll > 0.82) {
          sphereColors[i * 3] = 1.0;
          sphereColors[i * 3 + 1] = 0.30;
          sphereColors[i * 3 + 2] = 0.11;
        } else if (paletteRoll > 0.42) {
          const v = 0.72 + Math.random() * 0.28;
          sphereColors[i * 3] = v;
          sphereColors[i * 3 + 1] = v;
          sphereColors[i * 3 + 2] = v;
        } else {
          const v = 0.32 + Math.random() * 0.25;
          sphereColors[i * 3] = v;
          sphereColors[i * 3 + 1] = v;
          sphereColors[i * 3 + 2] = v + 0.03;
        }

        // Scene 2/3: 3D Scatter cloud
        scatterPos[i * 3] = (Math.random() - 0.5) * visW * 1.4;
        scatterPos[i * 3 + 1] = (Math.random() - 0.5) * visH * 1.4;
        scatterPos[i * 3 + 2] = (Math.random() - 0.5) * 5.0;

        randoms[i] = Math.random();
        sizes[i] = 0.7 + Math.random() * 1.1;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(spherePos, 3));
      geometry.setAttribute('aSpherePos', new THREE.BufferAttribute(spherePos, 3));
      geometry.setAttribute('aScatterPos', new THREE.BufferAttribute(scatterPos, 3));
      geometry.setAttribute('aTargetPos', new THREE.BufferAttribute(targetPos, 3));
      geometry.setAttribute('aSphereColor', new THREE.BufferAttribute(sphereColors, 3));
      geometry.setAttribute('aTargetColor', new THREE.BufferAttribute(targetColors, 3));
      geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
      geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

      const uniforms = {
        uTime: { value: 0 },
        uSphereScale: { value: reduced ? 1.0 : 0.1 },
        uScatterMix: { value: reduced ? 1.0 : 0.0 },
        uPortraitMix: { value: reduced ? 1.0 : 0.0 },
        uColorMix: { value: reduced ? 1.0 : 0.0 },
        uPixelRatio: { value: dpr },
        uPointSize: { value: isMobile ? 2.6 : 2.35 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uGlobalOpacity: { value: 1.0 },
      };
      uniformsRef.current = uniforms;

      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      // GSAP Master Sequence matching Scenes 1 -> 2 -> 3 -> 4
      if (reduced) {
        onStageChange('hero');
      } else {
        if (timelineRef.current) timelineRef.current.kill();
        onStageChange('sphere');

        const tl = gsap.timeline();
        timelineRef.current = tl;

        // Scene 1: Sphere emerges from darkness (0s -> 1.6s)
        tl.to(uniforms.uSphereScale, {
          value: 1.0,
          duration: 1.5,
          ease: 'power3.out',
        });

        // Scene 2: Sphere expands & scatters + RAHUL MISHRA name reveal (1.6s -> 3.6s)
        tl.call(() => onStageChange('name'), [], 1.6);
        tl.to(
          uniforms.uScatterMix,
          {
            value: 1.0,
            duration: 1.6,
            ease: 'power2.inOut',
          },
          1.6
        );

        // Scene 3: Thousands of scattered particles reconstruct Rahul's portrait (3.4s -> 6.0s)
        tl.call(() => onStageChange('reconstruct'), [], 3.3);
        tl.to(
          uniforms.uPortraitMix,
          {
            value: 1.0,
            duration: 2.3,
            ease: 'power3.inOut',
          },
          3.4
        );
        tl.to(
          uniforms.uColorMix,
          {
            value: 1.0,
            duration: 2.0,
            ease: 'power2.inOut',
          },
          3.7
        );

        // Scene 4: Transition smoothly into Hero composition (6.1s)
        tl.call(() => onStageChange('hero'), [], 6.0);
      }

      const clock = new THREE.Clock();
      const tick = () => {
        if (disposed) return;
        uniforms.uTime.value = clock.getElapsedTime();
        renderer.render(scene, camera);
        animId = requestAnimationFrame(tick);
      };
      tick();
    };

    if (img.complete && img.naturalWidth > 0) {
      buildParticles();
    } else {
      img.onload = buildParticles;
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!uniformsRef.current) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      gsap.to(uniformsRef.current.uMouse.value, {
        x: nx,
        y: ny,
        duration: 0.45,
        ease: 'power2.out',
      });
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      if (timelineRef.current) timelineRef.current.kill();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [replayToken, onStageChange]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
