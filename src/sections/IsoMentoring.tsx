import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Arrow } from '../components/LeadForm';
import { Lines } from '../components/Reveal';
import { iso } from '../content';

/** Mentoria para certificação ISO: a ELO Forja prepara, o organismo certificador certifica. */
export function IsoMentoring() {
  return (
    <section className="iso" id="mentoria-iso" aria-labelledby="iso-title">
      <div className="wrap">
        <div className="iso__top">
          <div className="iso__copy">
            <p className="eyebrow" data-reveal><span className="dot" />{iso.eyebrow}</p>
            <Lines id="iso-title" lines={iso.title} accentLast className="h2" />
            <p className="lead" data-reveal style={{ ['--i' as string]: 2 }}>{iso.lead}</p>
            <Link to="/contato" className="btn btn--ink btn--lg" data-reveal style={{ ['--i' as string]: 3 }}>
              {iso.action}
              <Arrow />
            </Link>
          </div>

          <ul className="iso__norms">
            {iso.norms.map((n, i) => (
              <li key={n.code} className="norm" data-reveal style={{ ['--i' as string]: i }}>
                <span className="ichip ichip--lg"><Icon name={n.icon} size={26} /></span>
                <div>
                  <p className="norm__code">{n.code}</p>
                  <p className="norm__name">{n.name}</p>
                </div>
                <p className="norm__body">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="iso__how">
          <h3 className="h3" data-reveal>{iso.stepsTitle}</h3>
          <ol className="isoflow" data-reveal>
            {iso.steps.map((s, i) => (
              <li key={s.title} className="isoflow__step" style={{ ['--i' as string]: i }}>
                <span className="isoflow__node"><Icon name={s.icon} size={20} /></span>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
