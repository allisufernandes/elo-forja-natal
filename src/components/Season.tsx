import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { natal, SEASON } from '../content';
import { prefersReduced } from '../lib/scroll-engine';

/** Faixa de anúncio no topo (só com tema sazonal ativo). */
export function SeasonBar() {
  if (SEASON !== 'natal') return null;
  return (
    <div className="sbar" role="region" aria-label="Aviso de fim de ano">
      <span className="sbar__txt">{natal.bar}</span>
      <Link to="/diagnostico-360#agendar" className="sbar__link">{natal.barAction} →</Link>
    </div>
  );
}

/** Cordão de luzes sob a navbar. */
export function Lights() {
  if (SEASON !== 'natal') return null;
  const n = 26;
  return (
    <svg className="lights" viewBox={`0 0 ${n * 40} 30`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 6 ${Array.from({ length: n }, (_, i) => `Q${i * 40 + 20} 22 ${(i + 1) * 40} 6`).join(' ')}`} fill="none" stroke="rgba(20,20,20,.35)" strokeWidth="1.2" />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * 40 + 20} 15)`}>
          <rect x="-2" y="-2" width="4" height="4" rx="1" fill="#3a3a3a" />
          <ellipse className={`bulb bulb--${i % 3}`} style={{ ['--i' as string]: i % 7 }} cx="0" cy="7" rx="3.6" ry="5.4" />
        </g>
      ))}
    </svg>
  );
}

/** Neve leve em canvas, por cima da página. Para com movimento reduzido e com a aba oculta. */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (SEASON !== 'natal' || prefersReduced()) return;
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    let W = 0, H = 0, raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = Math.round(Math.min(90, W / 16));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4,
      s: 0.35 + Math.random() * 0.9, d: Math.random() * Math.PI * 2,
    }));
    const tick = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.s;
        f.x += Math.sin(t / 1600 + f.d) * 0.35;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,.95)';
        ctx.shadowColor = 'rgba(20,20,20,.28)';
        ctx.shadowBlur = 3;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(tick); };
    document.addEventListener('visibilitychange', vis);
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', resize); };
  }, []);
  if (SEASON !== 'natal') return null;
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}

/** Gorro de Papai Noel sobre a pessoa de cima do símbolo (coordenadas do viewBox 200×200). */
export function SantaHat() {
  if (SEASON !== 'natal') return null;
  return (
    <g className="hat" aria-hidden="true" transform="translate(0 6)">
      <path d="M84 6 C 86 -14, 104 -26, 128 -24 C 120 -18, 116 -8, 117 6 Z" fill="#D10000" />
      <path d="M100 -20 C 110 -26, 120 -26, 128 -24 C 122 -20, 118 -14, 117 -6 Z" fill="#9E0000" opacity=".5" />
      <rect x="80" y="2" width="41" height="10" rx="5" fill="#FAFAFA" stroke="#D9D9D9" strokeWidth="1" />
      <circle cx="129" cy="-24" r="6" fill="#FAFAFA" stroke="#D9D9D9" strokeWidth="1" />
    </g>
  );
}

/** Bolas de Natal penduradas (para o card de CTA). */
export function Ornaments() {
  if (SEASON !== 'natal') return null;
  const balls = [
    { x: 62, len: 70, r: 18, c: '#C90001' },
    { x: 74, len: 120, r: 24, c: '#D4A845' },
    { x: 86, len: 52, r: 15, c: '#0F6B3E' },
    { x: 94, len: 96, r: 20, c: '#C90001' },
  ];
  return (
    <div className="orn" aria-hidden="true">
      {balls.map((b, i) => (
        <span key={i} className="orn__b" style={{ left: `${b.x}%`, ['--len' as string]: `${b.len}px`, ['--r' as string]: `${b.r}px`, ['--c' as string]: b.c, ['--i' as string]: i }}>
          <i />
        </span>
      ))}
    </div>
  );
}
