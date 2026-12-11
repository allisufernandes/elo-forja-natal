import { useEffect, useRef } from 'react';
import { FrontCard } from '../components/Blocks';
import { Arrow } from '../components/LeadForm';
import { Lines } from '../components/Reveal';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { contact, fronts, home, images } from '../content';
import { fitText } from '../lib/reveals';

export function Fronts() {
  return (
    <section className="fronts" aria-labelledby="fronts-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow eyebrow--dim" data-reveal><span className="dot" />{home.fronts.eyebrow}</p>
            <Lines id="fronts-title" lines={home.fronts.title} accentLast className="h2" />
          </div>
          <p className="lead lead--dim" data-reveal style={{ ['--i' as string]: 2 }}>{home.fronts.lead}</p>
        </div>
        <div className="fronts__grid">
          {fronts.map((f, i) => (
            <FrontCard key={f.id} f={f} i={i} />
          ))}
        </div>
        <p className="fronts__iso mono" data-reveal>
          <span className="dot" /> Mentoria para as ISOs 9001, 14001 e 45001 · não somos organismo certificador
        </p>
      </div>
    </section>
  );
}

export function Differentials() {
  const d = home.differentials;
  return (
    <section className="diff" aria-labelledby="diff-title">
      <div className="wrap diff__grid">
        <div className="diff__head">
          <p className="eyebrow" data-reveal><span className="dot" />{d.eyebrow}</p>
          <Lines id="diff-title" lines={d.title} accentLast className="h2" />
          <ImageSlot img={images.homeDiff} className="diff__photo" />
        </div>
        <ol className="diff__list">
          {d.items.map((it, i) => (
            <li key={it.k} className="diff__item" data-reveal style={{ ['--i' as string]: i % 2 }}>
              <span className="ichip diff__n"><Icon name={it.icon} /></span>
              <h4>{it.k}</h4>
              <p>{it.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function InstagramBand() {
  const wm = useRef<HTMLSpanElement>(null);
  useEffect(() => (wm.current ? fitText(wm.current) : undefined), []);
  return (
    <section className="insta" aria-labelledby="insta-title">
      <div className="wrap">
        <div className="insta__top" data-reveal>
          <p className="eyebrow"><span className="dot" />{home.instagram.eyebrow}</p>
          <p className="insta__body" id="insta-title">{home.instagram.body}</p>
          <a className="btn btn--ink" href={contact.instagram} target="_blank" rel="noopener">
            {home.instagram.action} <Arrow />
          </a>
        </div>
        <a className="insta__wm" href={contact.instagram} target="_blank" rel="noopener" aria-label={`Instagram ${contact.instagramHandle}`} data-reveal>
          <span ref={wm}>
            <em>@</em>elo.forja
          </span>
        </a>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="gallery__head">
          <div>
            <p className="eyebrow" data-reveal><span className="dot" />{home.gallery.eyebrow}</p>
            <Lines id="gallery-title" lines={home.gallery.title} accentLast className="h2" />
          </div>
          <p className="lead" data-reveal style={{ ['--i' as string]: 2 }}>{home.gallery.lead}</p>
        </div>
        <div className="gallery__grid">
          {images.homeGallery.map((img, i) => (
            <ImageSlot key={i} img={img} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
