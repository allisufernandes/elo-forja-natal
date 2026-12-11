import { Link } from 'react-router-dom';
import { cta, natal, SEASON, type Front } from '../content';
import { Ornaments } from './Season';
import { Icon } from './Icon';
import { Arrow } from './LeadForm';
import { Mark } from './Mark';
import { Lines } from './Reveal';

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string[]; lead: string }) {
  return (
    <section className="phero">
      <div className="wrap phero__grid">
        <div>
          <p className="eyebrow" data-reveal><span className="dot" />{eyebrow}</p>
          <Lines as="h1" lines={title} accentLast className="display" />
          <p className="lead" data-reveal style={{ ['--i' as string]: 2 }}>{lead}</p>
        </div>
        <div className="phero__mark" aria-hidden="true">
          <Mark draw />
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  const band = SEASON === 'natal' ? natal.band : cta.band;
  return (
    <section className="ctaband">
      <div className="wrap">
        <div className="ctaband__card" data-reveal>
          <div className="ctaband__mark" aria-hidden="true"><Mark ink="#FAFAFA" /></div>
          <Ornaments />
          <p className="eyebrow eyebrow--dim"><span className="dot" />{band.eyebrow}</p>
          <Lines lines={band.title} accentLast className="h2" />
          <p className="lead lead--dim" data-reveal style={{ ['--i' as string]: 2 }}>{band.body}</p>
          <div className="ctaband__actions" data-reveal style={{ ['--i' as string]: 3 }}>
            <Link to="/diagnostico-360#agendar" className="btn btn--red btn--lg">{cta.primary}<Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FrontCard({ f, i, dark = true, expanded = false }: { f: Front; i: number; dark?: boolean; expanded?: boolean }) {
  return (
    <article className={`fcard ${dark ? 'fcard--dark' : ''}`} data-reveal style={{ ['--i' as string]: i }}>
      <div className="fcard__top">
        <span className="ichip"><Icon name={f.icon} /></span>
        <span className="mono fcard__tag">Frente de atuação</span>
      </div>
      <h3>{f.title}</h3>
      <p className="fcard__short">{expanded ? f.summary : f.short}</p>
      <ul className="fcard__list">
        {(expanded ? f.services : f.services.slice(0, 4)).map((s) => (
          <li key={s}>{s}</li>
        ))}
        {!expanded && f.services.length > 4 && <li className="fcard__more">+ {f.services.length - 4} serviços</li>}
      </ul>
      {!expanded && (
        <Link to={`/servicos#${f.id}`} className="fcard__link">
          Ver detalhes <Arrow />
        </Link>
      )}
    </article>
  );
}
