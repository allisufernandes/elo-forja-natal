import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CtaBand, FrontCard, PageHero } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { IsoMentoring } from '../sections/IsoMentoring';
import { Reveals } from '../components/Reveal';
import { fronts, images, services } from '../content';
import { scrollToTarget } from '../lib/scroll-engine';

export default function Servicos() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => scrollToTarget(hash), 250);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <Reveals as="main">
      <PageHero eyebrow={services.eyebrow} title={services.title} lead={services.lead} />
      <section className="svc">
        <div className="wrap">
          {fronts.map((f, i) => (
            <div key={f.id} id={f.id} className="svc__row">
              <div className="svc__side" data-reveal>
                <span className="svc__icon"><Icon name={f.icon} size={44} stroke={1.4} /></span>
                <p className="mono">{f.title.split(' — ')[0]}</p>
                <ImageSlot img={images.services[f.id]} className="svc__photo" />
              </div>
              <FrontCard f={f} i={0} dark={i === 1} expanded />
            </div>
          ))}
        </div>
      </section>

      <IsoMentoring />

      <section className="materials">
        <div className="wrap materials__card" data-reveal>
          <div>
            <p className="eyebrow"><span className="dot" />{services.materials.eyebrow}</p>
            <h2 className="h3">{services.materials.title}</h2>
            <p className="lead">{services.materials.body}</p>
          </div>
          <a className="btn btn--ink" href="#/contato">{services.materials.action}</a>
        </div>
      </section>
      <CtaBand />
    </Reveals>
  );
}
