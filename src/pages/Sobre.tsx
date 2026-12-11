import { CtaBand, PageHero } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { Lines, Reveals } from '../components/Reveal';
import { about, images } from '../content';

export default function Sobre() {
  return (
    <Reveals as="main">
      <PageHero eyebrow={about.eyebrow} title={about.title} lead={about.lead} />

      <section className="story">
        <div className="wrap story__grid">
          <p className="eyebrow" data-reveal><span className="dot" />Nossa história</p>
          <div className="story__text">
            {about.story.map((p, i) => (
              <p key={i} data-reveal style={{ ['--i' as string]: i }} className={i === 0 ? 'story__big' : 'lead'}>{p}</p>
            ))}
          </div>
        </div>
        <div className="wrap">
          <ImageSlot img={images.aboutTeam} className="story__photo" />
        </div>
      </section>

      <section className="founders" aria-labelledby="founders-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow" data-reveal><span className="dot" />Fundadores</p>
            <h2 id="founders-title" className="h2" data-reveal>Dois sócios, <span className="red">um mesmo elo.</span></h2>
          </div>
          <div className="founders__grid">
            {about.founders.map((f, i) => (
              <article key={i} className="founder" data-reveal style={{ ['--i' as string]: i }}>
                <ImageSlot img={images.founders[i]} />
                <div>
                  <h3>{f.name}</h3>
                  <p className="mono">{f.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="purpose">
        <div className="wrap">
          <p className="eyebrow eyebrow--dim" data-reveal><span className="dot" />{about.purpose.eyebrow}</p>
          <Lines lines={about.purpose.lines} accentLast className="display purpose__lines" />
          <div className="values">
            {about.values.map((v, i) => (
              <div key={v.k} className="value" data-reveal style={{ ['--i' as string]: i }}>
                <span className="ichip ichip--dark"><Icon name={v.icon} /></span>
                <h3>{v.k}</h3>
                <p>{v.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Reveals>
  );
}
