import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageHero } from '../components/Blocks';
import { LeadForm } from '../components/LeadForm';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { Reveals } from '../components/Reveal';
import { cta, diagnostic, images } from '../content';
import { scrollToTarget } from '../lib/scroll-engine';
import { Ring360 } from '../sections/Ring360';

export default function Diagnostico() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => scrollToTarget(hash), 300);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <Reveals as="main">
      <PageHero eyebrow={diagnostic.eyebrow} title={diagnostic.title} lead={diagnostic.lead} />

      <section className="deliv">
        <div className="wrap deliv__grid">
          {diagnostic.deliverables.map((d, i) => (
            <div key={d.k} className="deliv__item" data-reveal style={{ ['--i' as string]: i }}>
              <span className="ichip"><Icon name={d.icon} /></span>
              <h3>{d.k}</h3>
              <p>{d.v}</p>
            </div>
          ))}
        </div>
        <div className="wrap deliv__photo">
          <ImageSlot img={images.diagnostic} />
        </div>
      </section>

      <Ring360 showCta={false} />

      <section id="agendar" className="book">
        <div className="wrap book__grid">
          <div className="book__copy">
            <p className="eyebrow eyebrow--dim" data-reveal><span className="dot" />Agendamento</p>
            <h2 className="h2" data-reveal>{diagnostic.formTitle}</h2>
            <p className="lead lead--dim" data-reveal>{diagnostic.formLead}</p>
            <ul className="book__facts mono" data-reveal>
              <li>Clima · RH · Processos</li>
              <li>{diagnostic.duration}</li>
              <li>Plano de ação na entrega</li>
            </ul>
          </div>
          <div className="book__form" data-reveal>
            <LeadForm subject="Agendamento — Diagnóstico 360°" submitLabel={cta.primary} />
          </div>
        </div>
      </section>
    </Reveals>
  );
}
