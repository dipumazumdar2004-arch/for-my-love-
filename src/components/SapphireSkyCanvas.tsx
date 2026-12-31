import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { createFireworkBurst } from '../utils/universeLogic';

export interface SapphireSkyHandle {
  burstAt: (x: number, y: number, colorOverride?: string[], count?: number) => void;
  burstNormalized: (nx: number, ny: number, colorOverride?: string[], count?: number) => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  life: number;
  maxLife: number;
  width: number;
  headRadius: number;
  tint: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  twinkle: boolean;
}

const SKY_STAR_COLORS = ['#ffffff', '#eef3ff', '#dbe6ff', '#fff4d4', '#f8dfff'];
const FALLING_STAR_TINTS = ['255,255,255', '255,243,205', '215,232,255', '248,214,234'];
const DEFAULT_BURST_PALETTE = ['#ffffff', '#fff2be', '#f9d976', '#f7b2c9', '#d2dcff'];

export const SapphireSkyCanvas = forwardRef<SapphireSkyHandle>(function SapphireSkyCanvas(
  _props,
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnRef = useRef<
    (x: number, y: number, palette?: string[], count?: number) => void
  >(() => {});

  useImperativeHandle(ref, () => ({
    burstAt: (x, y, colorOverride, count = 56) => {
      spawnRef.current(x, y, colorOverride, count);
    },
    burstNormalized: (nx, ny, colorOverride, count = 56) => {
      spawnRef.current(window.innerWidth * nx, window.innerHeight * ny, colorOverride, count);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let sparks: Spark[] = [];
    let shootTimer = 380;
    let lastTime = performance.now();
    let rafId = 0;

    const seedStars = () => {
      const count = width < 640 ? 200 : 340;
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.12 ? 1.5 + Math.random() * 1.1 : 0.45 + Math.random() * 0.95,
        alpha: 0.25 + Math.random() * 0.72,
        twinkleSpeed: 0.8 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2,
        color: SKY_STAR_COLORS[i % SKY_STAR_COLORS.length],
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    spawnRef.current = (x, y, palette = DEFAULT_BURST_PALETTE, count = 56) => {
      const burst = createFireworkBurst(count, palette);
      for (const p of burst) {
        sparks.push({
          x,
          y,
          vx: p.vx * 1.15,
          vy: p.vy * 1.15,
          radius: p.radius * 0.95,
          color: p.color,
          alpha: 1,
          decay: p.decay * 0.9,
          twinkle: p.twinkle,
        });
      }
      if (sparks.length > 520) {
        sparks = sparks.slice(sparks.length - 520);
      }
    };

    const spawnShootingStar = (initialProgress = 0) => {
      const angle = Math.PI * (0.28 + Math.random() * 0.14); // graceful diagonal downward fall
      const isHero = Math.random() < 0.3;
      const startX = width * (-0.05 + Math.random() * 0.95);
      const startY = height * (-0.08 + Math.random() * 0.42);
      const maxLife = isHero ? 1.55 + Math.random() * 0.55 : 1.05 + Math.random() * 0.65;
      const speed = isHero ? 290 + Math.random() * 140 : 210 + Math.random() * 165;
      const advance = speed * maxLife * initialProgress;

      shootingStars.push({
        x: startX + Math.cos(angle) * advance,
        y: startY + Math.sin(angle) * advance,
        len: isHero ? 130 + Math.random() * 85 : 68 + Math.random() * 75,
        speed,
        angle,
        life: maxLife * initialProgress,
        maxLife,
        width: isHero ? 2.1 : 1.25 + Math.random() * 0.4,
        headRadius: isHero ? 2.6 : 1.6,
        tint: FALLING_STAR_TINTS[Math.floor(Math.random() * FALLING_STAR_TINTS.length)],
      });
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.alpha * 0.85;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Twinkling crisp stars
      for (const s of stars) {
        const twinkle = 0.58 + 0.42 * Math.sin((now / 1000) * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.75 && twinkle > 0.82) {
          ctx.globalAlpha = s.alpha * twinkle * 0.42;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.7, s.y);
          ctx.lineTo(s.x + s.r * 2.7, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.7);
          ctx.lineTo(s.x, s.y + s.r * 2.7);
          ctx.stroke();
        }
      }

      // Rich falling / shooting star shower
      const maxStars = width < 640 ? 6 : 9;
      shootTimer -= dt * 1000;
      if (shootTimer <= 0 && shootingStars.length < maxStars) {
        spawnShootingStar();
        // Occasionally drop a twin star for dreamy depth
        if (Math.random() < 0.35 && shootingStars.length < maxStars) {
          spawnShootingStar();
        }
        shootTimer = width < 640 ? 540 + Math.random() * 580 : 380 + Math.random() * 480;
      }

      shootingStars = shootingStars.filter((st) => {
        st.life += dt;
        const t = st.life / st.maxLife;
        if (t >= 1) return false;
        const d = st.speed * dt;
        st.x += Math.cos(st.angle) * d;
        st.y += Math.sin(st.angle) * d;
        const tx = st.x - Math.cos(st.angle) * st.len;
        const ty = st.y - Math.sin(st.angle) * st.len;
        const fade = Math.sin(t * Math.PI);
        const grad = ctx.createLinearGradient(tx, ty, st.x, st.y);
        grad.addColorStop(0, `rgba(${st.tint}, 0)`);
        grad.addColorStop(0.62, `rgba(${st.tint}, ${0.36 * fade})`);
        grad.addColorStop(1, `rgba(${st.tint}, ${0.95 * fade})`);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = st.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(st.x, st.y);
        ctx.stroke();

        // Soft glowing head on the falling star
        ctx.globalAlpha = 0.28 * fade;
        ctx.fillStyle = `rgb(${st.tint})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.headRadius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.96 * fade;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.headRadius, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      // Celebratory delicate starburst sparks
      sparks = sparks.filter((p) => {
        const px = p.x;
        const py = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.03;
        p.alpha -= p.decay;
        if (p.alpha <= 0.02) return false;

        const flicker = p.twinkle ? 0.65 + 0.35 * Math.sin(now * 0.035 + p.x) : 1;
        const a = Math.max(0, p.alpha * flicker);

        // Short delicate comet tail
        ctx.globalAlpha = a * 0.55;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.radius * 0.85;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Glow halo
        ctx.globalAlpha = a * 0.25;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (!prefersReduced) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    if (prefersReduced) {
      drawStatic();
    } else {
      spawnShootingStar(0.18);
      spawnShootingStar(0.45);
      spawnShootingStar(0.72);
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Signature dreamy royal sapphire / periwinkle sky matching the reference video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 60% at 50% 62%, rgba(124, 114, 224, 0.42) 0%, rgba(56, 84, 186, 0.22) 48%, transparent 78%), radial-gradient(ellipse 110% 80% at 50% 0%, #102057 0%, #193280 42%, #294aa6 78%, #3a56bd 100%)',
        }}
      />

      {/* Soft lower horizon glow */}
      <div
        className="absolute -bottom-24 left-1/2 h-[48vh] w-[92vw] -translate-x-1/2 rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(164, 148, 255, 0.34) 0%, rgba(92, 128, 232, 0.16) 55%, transparent 80%)',
        }}
      />

      <canvas
        ref={canvasRef}
        data-testid="sapphire-sky-canvas"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
});
