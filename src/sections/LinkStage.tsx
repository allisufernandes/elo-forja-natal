import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { RingDefs } from '../components/Mark';
import { MARK } from '../lib/mark-geo';
import { Arrow } from '../components/LeadForm';
import { brand, cta, home, natal, SEASON } from '../content';
import { drive, prefersReduced } from '../lib/scroll-engine';
import { clamp, easeInOutCubic, easeOutCubic, lerp, range, smoothstep } from '../lib/scroll-math';

/*
 * O momento do site: rolar a página forma o elo.
 * Quatro pontos soltos (Pessoas, Processos, Tecnologia, Resultados) se aproximam, viram o símbolo
 * da ELO Forja, o losango se desenha, o fundo escurece e a frase de impacto entra.
 *
 * 0.00–0.08  pausa: vídeo do escritório ao fundo, slogan, pontos espalhados ligados por uma rede tracejada
 * 0.03–0.20  o vídeo some num fade para o branco (o papel do site), abrindo espaço para o símbolo
 * 0.06–0.42  os pontos viajam até as posições do símbolo (com atraso entre eles)
 * 0.08–0.32  o texto de abertura sobe e some
 * 0.36–0.62  o losango se desenha: metade escura, depois a vermelha
 * 0.40–0.52  a rede tracejada some
 * 0.52–0.64  o fundo vira tinta (#141414) e o "preto" do símbolo vira claro
 * 0.60–0.86  a frase de impacto entra linha a linha
 * 0.86–1.00  segura; a próxima seção já é escura, sem emenda
 */
const BEATS = {
  travel: [0.06, 0.42],
  copyOut: [0.08, 0.32],
  black: [0.36, 0.52],
  red: [0.46, 0.62],
  net: [0.4, 0.52],
  ink: [0.52, 0.64],
  impact: [0.6, 0.86],
  hint: [0, 0.05],
  video: [0.03, 0.2],
} as const;

// Vídeo de fundo: corte paisagem (desktop) e retrato (celular), em public/media/.
const VIDEO = {
  d: { src: 'media/hero-d.mp4', poster: 'media/hero-d.jpg' },
  m: { src: 'media/hero-m.mp4', poster: 'media/hero-m.jpg' },
};

// Posição inicial de cada ponto, em frações da área livre (desktop: metade direita; celular: parte de baixo).
const START_D = [
  [0.68, 0.17],
  [0.53, 0.64],
  [0.95, 0.42],
  [0.84, 0.86],
];
const START_M = [
  [0.34, 0.7],
  [0.08, 0.84],
  [0.9, 0.74],
  [0.62, 0.93],
].map(([x, y]) => [x, SEASON ? Math.min(0.95, y + 0.04) : y]); // com a faixa sazonal o texto desce um pouco

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(lerp(v, b[i], t)));
const INK = [20, 20, 20];
const PAPER = [250, 250, 250];

export function LinkStage() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = stage.current!;
    const pin = s.querySelector<HTMLElement>('.ls__pin')!;
    const copy = s.querySelector<HTMLElement>('.ls__copy')!;
    const impact = [...s.querySelectorAll<HTMLElement>('.ls__impact-row')];
    const markBox = s.querySelector<HTMLElement>('.ls__mark')!;
    const black = s.querySelector<SVGPathElement>('.ls__k')!;
    const red = s.querySelector<SVGPathElement>('.ls__r')!;
    const nodes = [...s.querySelectorAll<HTMLElement>('.ls__node')];
    const labels = nodes.map((n) => n.querySelector<HTMLElement>('.ls__label')!);
    const net = s.querySelector<SVGSVGElement>('.ls__net')!;
    const netPath = net.querySelector<SVGPathElement>('path')!;
    const pct = s.querySelector<HTMLElement>('.ls__pct')!;
    const links = s.querySelector<HTMLElement>('.ls__links')!;
    const hint = s.querySelector<HTMLElement>('.ls__hint')!;
    const hud = s.querySelector<HTMLElement>('.ls__hud')!;
    const videoWrap = s.querySelector<HTMLElement>('.ls__video')!;
    const video = s.querySelector<HTMLVideoElement>('video')!;
    const reduced = prefersReduced();
    let cut: 'd' | 'm' | '' = '';
    let videoOn = true;

    // Escolhe o corte pelo formato da tela e só toca quando está visível.
    const pickCut = () => {
      const next = window.innerWidth < 860 || window.innerHeight > window.innerWidth ? 'm' : 'd';
      if (next === cut) return;
      cut = next;
      video.poster = VIDEO[next].poster;
      video.src = VIDEO[next].src;
      video.load();
      if (!reduced && videoOn) video.play().catch(() => {});
    };
    const setVideo = (on: boolean) => {
      if (on === videoOn) return;
      videoOn = on;
      if (on && !reduced) video.play().catch(() => {});
      else video.pause();
    };

    let W = 0;
    let H = 0;
    let geo = { cx: 0, cy: 0, S: 0, mobile: false };
    let lastLinks = -1;

    const layout = () => {
      W = pin.clientWidth;
      H = pin.clientHeight;
      const mobile = W < 860;
      geo = mobile
        ? { cx: W / 2, cy: H * 0.77, S: Math.min(W * 0.5, H * 0.27), mobile }
        : { cx: W * 0.73, cy: H * 0.53, S: Math.min(H * 0.56, W * 0.33), mobile };
      markBox.style.width = markBox.style.height = `${geo.S}px`;
      markBox.style.transform = `translate3d(${geo.cx - geo.S / 2}px, ${geo.cy - geo.S / 2}px, 0)`;
      net.setAttribute('viewBox', `0 0 ${W} ${H}`);
      pickCut();
    };

    const render = (p: number) => {
      if (pin.clientWidth !== W || pin.clientHeight !== H) layout();
      const { cx, cy, S, mobile } = geo;
      const starts = mobile ? START_M : START_D;
      const x0 = mobile ? 0 : W * 0.5;
      const w0 = mobile ? W : W * 0.5;
      const y0 = mobile ? 0 : 0;
      const finalD = ((MARK.r * 2) / 200) * S;
      const startD = mobile ? 16 : 22;

      // Pontos: cada um viaja na sua fatia da janela, com atraso.
      const pts: [number, number][] = [];
      nodes.forEach((n, i) => {
        const [a, b] = BEATS.travel;
        const d = (b - a) * 0.12 * i;
        const t = easeInOutCubic(range(p, a + d, b - (b - a) * 0.36 + d));
        const sx = x0 + starts[i][0] * w0;
        const sy = y0 + starts[i][1] * H;
        const fx = cx + ((MARK.dots[i].x - 100) / 200) * S;
        const fy = cy + ((MARK.dots[i].y - 100) / 200) * S;
        const x = lerp(sx, fx, t);
        const y = lerp(sy, fy, t);
        const size = lerp(startD, finalD, t);
        pts.push([x, y]);
        n.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        n.style.setProperty('--d', `${size}px`);
        labels[i].style.opacity = String(1 - smoothstep(range(p, 0.1 + i * 0.03, 0.26 + i * 0.03)));
      });

      // Rede tracejada entre os pontos (Pessoas → Tecnologia → Resultados → Processos).
      const order = [0, 2, 3, 1];
      netPath.setAttribute('d', order.map((k, j) => `${j ? 'L' : 'M'}${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}`).join(' ') + ' Z');
      net.style.opacity = String(1 - range(p, ...BEATS.net));

      // Vídeo: fade para o branco.
      const v = 1 - smoothstep(range(p, ...BEATS.video));
      videoWrap.style.opacity = String(v);
      setVideo(v > 0.001);

      // Texto de abertura.
      const out = easeOutCubic(range(p, ...BEATS.copyOut));
      copy.style.opacity = String(1 - out);
      copy.style.transform = `translate3d(0, ${-out * 8}vh, 0)`;
      copy.style.visibility = out >= 1 ? 'hidden' : '';

      // Losango.
      const kb = easeOutCubic(range(p, ...BEATS.black));
      const kr = easeOutCubic(range(p, ...BEATS.red));
      black.style.strokeDashoffset = String(1 - kb);
      red.style.strokeDashoffset = String(1 - kr);

      // Fundo vira tinta.
      const ink = smoothstep(range(p, ...BEATS.ink));
      pin.style.setProperty('--ground', `rgb(${mix(PAPER, INK, ink).join(',')})`);
      pin.style.setProperty('--ink', `rgb(${mix(INK, PAPER, ink).join(',')})`);
      pin.style.setProperty('--hud', ink > 0.5 ? 'rgba(250,250,250,.6)' : 'rgba(20,20,20,.55)');

      // Símbolo desliza levemente para dar espaço à frase no celular.
      const lift = smoothstep(range(p, 0.6, 0.8));
      markBox.style.transform = `translate3d(${cx - S / 2}px, ${cy - S / 2 + (mobile ? lift * H * 0.03 : 0)}px, 0) scale(${1 - lift * (mobile ? 0.12 : 0.04)})`;
      nodes.forEach((n, i) => {
        if (lift > 0) {
          const [x, y] = pts[i];
          const sc = 1 - lift * (mobile ? 0.12 : 0.04);
          const nx = cx + (x - cx) * sc;
          const ny = cy + (mobile ? lift * H * 0.03 : 0) + (y - cy) * sc;
          n.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
          n.style.setProperty('--d', `${finalD * sc}px`);
        }
      });

      // Frase de impacto.
      const [ia, ib] = BEATS.impact;
      impact.forEach((row, i) => {
        const t = easeOutCubic(range(p, ia + i * ((ib - ia) / 5), ia + (i + 1.6) * ((ib - ia) / 5)));
        row.style.opacity = String(t);
        row.style.transform = `translate3d(0, ${(1 - t) * 40}px, 0)`;
      });

      // Leituras.
      const conn = clamp(range(p, 0.06, 0.62));
      pct.textContent = String(Math.round(conn * 100)).padStart(3, '0');
      const l = Math.min(4, Math.floor(conn * 4 + 0.0001));
      if (l !== lastLinks) {
        lastLinks = l;
        links.textContent = `${l}/4`;
      }
      hint.style.opacity = String(1 - range(p, ...BEATS.hint));
      hud.style.opacity = String(1 - range(p, 0.9, 1));
    };

    layout();
    render(0);
    const stop = drive(s, render);
    // Fora da tela (rolou para baixo do palco), pausa.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (videoOn && !reduced) video.play().catch(() => {});
    });
    io.observe(s);
    return () => {
      stop();
      io.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section ref={stage} className="ls" aria-label="ELO Forja: conectamos pessoas, desenvolvemos talentos, geramos resultados">
      <div className="ls__pin">
        <div className="ls__video" aria-hidden="true">
          <video muted playsInline loop autoPlay preload="auto" disablePictureInPicture />
          <div className="ls__veil" />
        </div>
        <svg className="ls__net" aria-hidden="true" preserveAspectRatio="none">
          <path fill="none" />
        </svg>

        <div className="ls__mark" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <RingDefs id="ls" ink="var(--ink)" />
            <g fill="none" strokeWidth={MARK.stroke} strokeLinecap="round" strokeLinejoin="round">
              <path className="ls__k" pathLength={1} strokeDasharray="1 1" strokeDashoffset="1" d={MARK.black} stroke="url(#ls-k)" />
              <path className="ls__r" pathLength={1} strokeDasharray="1 1" strokeDashoffset="1" d={MARK.red} stroke="url(#ls-r)" />
            </g>
          </svg>
        </div>

        {home.hero.nodes.map((label, i) => (
          <div key={label} className={`ls__node ls__node--${i} ${MARK.dots[i].tone === 'red' ? 'is-red' : ''}`} aria-hidden="true">
            <span className="ls__dot" />
            <span className="ls__label mono">{label}</span>
          </div>
        ))}

        <div className="wrap ls__copywrap">
          <div className="ls__copy">
            <p className="eyebrow"><span className="dot" />{SEASON === 'natal' ? <>{natal.heroEyebrow}<span className="hide-sm">{natal.heroEyebrowRest}</span></> : home.hero.eyebrow}</p>
            <h1 className="display ls__title">
              {brand.slogan.map((l, i) => (
                <span key={l} className="ls__row" style={{ ['--i' as string]: i }}>
                  <span className={i === 2 ? 'red' : undefined}>{l}</span>
                </span>
              ))}
            </h1>
            <p className="lead ls__lead">{home.hero.lead}</p>
            <div className="ls__actions">
              <Link to="/diagnostico-360#agendar" className="btn btn--red btn--lg">
                {cta.primary}
                <Arrow />
              </Link>
              <Link to="/servicos" className="btn btn--ghost btn--lg">{cta.secondary}</Link>
            </div>
          </div>

          <p className="ls__impact display" aria-label={brand.impact.join(' ')}>
            {brand.impact.map((l, i) => (
              <span key={l} className={`ls__impact-row ${i % 2 ? 'red' : ''}`} aria-hidden="true">{l}</span>
            ))}
          </p>
        </div>

        <div className="ls__hud mono" aria-hidden="true">
          <span>Conexão <b className="ls__pct">000</b>%</span>
          <span>Elos <b className="ls__links">0/4</b></span>
        </div>
        <div className="ls__hint mono" aria-hidden="true">
          <span>Role para conectar</span>
          <i />
        </div>
      </div>
    </section>
  );
}
