import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Arrow } from '../components/LeadForm';
import { cta, diagnostic } from '../content';
import { drive } from '../lib/scroll-engine';
import { clamp, easeOutCubic, range } from '../lib/scroll-math';

/*
 * O anel do Diagnóstico 360°: rolar desenha uma volta completa, um quadrante por etapa.
 * O contador gira de 0° a 360° junto com a linha; a legenda troca quando a etapa muda.
 * 0.00–0.06  chega
 * 0.06–0.90  quatro quadrantes, cada um na sua fatia
 * 0.90–1.00  segura no plano de ação
 */
const WINDOW: [number, number] = [0.06, 0.9];
const C = 260;
const R = 196;
const TICKS = 72;

const polar = (deg: number, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};
const arc = (from: number, to: number) => {
  const [x1, y1] = polar(from);
  const [x2, y2] = polar(to);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${R} ${R} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

export function Ring360({ showCta = true, id }: { showCta?: boolean; id?: string }) {
  const stage = useRef<HTMLElement>(null);
  const steps = diagnostic.steps;

  useEffect(() => {
    const s = stage.current!;
    const legs = [...s.querySelectorAll<SVGPathElement>('.r360__leg')];
    const rider = s.querySelector<SVGGElement>('.r360__rider')!;
    const deg = s.querySelector<HTMLElement>('.r360__deg')!;
    const ticks = [...s.querySelectorAll<SVGLineElement>('.r360__tick')];
    const labels = [...s.querySelectorAll<HTMLElement>('.r360__q')];
    const bars = [...s.querySelectorAll<HTMLElement>('.r360__bar i')];
    const stepNo = s.querySelector<HTMLElement>('.r360__stepno')!;
    const stepTitle = s.querySelector<HTMLElement>('.r360__steptitle')!;
    const stepBody = s.querySelector<HTMLElement>('.r360__stepbody')!;
    const caption = s.querySelector<HTMLElement>('.r360__caption')!;
    let current = -1;
    let lit = -1;

    const stop = drive(s, (p) => {
      const u = range(p, ...WINDOW) * legs.length;
      const active = clamp(Math.floor(u), 0, legs.length - 1);
      let total = 0;
      legs.forEach((path, i) => {
        const k = easeOutCubic(clamp(u - i));
        total += k;
        path.style.strokeDashoffset = String(1 - k);
        if (i === active) {
          const [x, y] = polar(i * 90 + k * 90);
          rider.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        }
      });
      const d = Math.round(total * 90);
      deg.textContent = String(d).padStart(3, '0');
      bars.forEach((b, i) => (b.style.transform = `scaleX(${clamp(u - i)})`));

      const n = Math.floor((d / 360) * TICKS);
      if (n !== lit) {
        ticks.forEach((t, i) => t.classList.toggle('is-on', i < n));
        lit = n;
      }
      if (active !== current) {
        current = active;
        labels.forEach((l, i) => l.classList.toggle('is-active', i === active));
        stepNo.textContent = `Etapa ${active + 1} de ${steps.length}`;
        stepTitle.textContent = steps[active].title;
        stepBody.textContent = steps[active].body;
        caption.classList.remove('is-swap');
        void caption.offsetWidth;
        caption.classList.add('is-swap');
      }
    });
    return stop;
  }, [steps]);

  return (
    <section ref={stage} id={id} className="r360" aria-labelledby="r360-title">
      <div className="r360__pin">
        <div className="wrap r360__grid">
          <div className="r360__copy">
            <p className="eyebrow"><span className="dot" />{diagnostic.eyebrow}</p>
            <h2 id="r360-title" className="h2">
              {diagnostic.title[0]}<br />
              <span className="red">{diagnostic.title[1]}</span>
            </h2>
            <p className="lead r360__lead">{diagnostic.lead}</p>

            <div className="r360__caption" aria-live="polite">
              <p className="mono r360__stepno">Etapa 1 de 4</p>
              <h3 className="r360__steptitle">{steps[0].title}</h3>
              <p className="r360__stepbody">{steps[0].body}</p>
            </div>
            <div className="r360__bars" aria-hidden="true">
              {steps.map((st) => (
                <span key={st.title} className="r360__bar"><i /></span>
              ))}
            </div>
            {showCta && (
              <Link to="/diagnostico-360#agendar" className="btn btn--red btn--lg r360__cta">
                {cta.primary}
                <Arrow />
              </Link>
            )}
          </div>

          <div className="r360__dial">
            <svg viewBox="0 0 520 520" role="img" aria-label="Anel de 360 graus dividido nas quatro etapas do diagnóstico.">
              <g className="r360__ticks">
                {Array.from({ length: TICKS }, (_, i) => {
                  const [x1, y1] = polar((i * 360) / TICKS, 238);
                  const [x2, y2] = polar((i * 360) / TICKS, i % 18 === 0 ? 220 : 230);
                  return <line key={i} className="r360__tick" x1={x1} y1={y1} x2={x2} y2={y2} />;
                })}
              </g>
              <circle cx={C} cy={C} r={R} className="r360__ghost" />
              <g fill="none" strokeLinecap="round">
                {steps.map((st, i) => (
                  <path
                    key={st.title}
                    className={`r360__leg ${i === steps.length - 1 ? 'is-red' : ''}`}
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset="1"
                    d={arc(i * 90 + 1.2, i * 90 + 88.8)}
                  />
                ))}
              </g>
              <g className="r360__rider" transform={`translate(${C} ${C - R})`}>
                <circle r="16" className="r360__halo" />
                <circle r="6.5" className="r360__core" />
              </g>
            </svg>
            <div className="r360__center" aria-hidden="true">
              <span className="r360__deg">000</span>
              <span className="r360__unit">°</span>
              <span className="mono r360__dur">{diagnostic.duration}</span>
            </div>
            {steps.map((st, i) => (
              <span key={st.title} className={`r360__q r360__q--${i} mono`} aria-hidden="true">
                <Icon name={st.icon} size={14} stroke={2} /> {st.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
