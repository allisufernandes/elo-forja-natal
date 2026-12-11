import { PageHero } from '../components/Blocks';
import { Arrow, LeadForm } from '../components/LeadForm';
import { InstagramIcon, MailIcon, WhatsAppIcon } from '../components/Icon';
import { Reveals } from '../components/Reveal';
import { contact, contactPage } from '../content';

export default function Contato() {
  const channels = [
    { ico: <WhatsAppIcon className="channel__ico" />, k: 'WhatsApp', v: contact.whatsappLabel, href: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}` },
    { ico: <MailIcon className="channel__ico" />, k: 'E-mail', v: contact.email, href: `mailto:${contact.email}` },
    { ico: <InstagramIcon className="channel__ico" />, k: 'Instagram', v: contact.instagramHandle, href: contact.instagram },
  ];
  return (
    <Reveals as="main">
      <PageHero eyebrow={contactPage.eyebrow} title={contactPage.title} lead={contactPage.lead} />
      <section className="contact">
        <div className="wrap contact__grid">
          <ul className="channels">
            {channels.map((c, i) => (
              <li key={c.k} data-reveal style={{ ['--i' as string]: i }}>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="channel">
                  <span className="mono channel__k">{c.ico}{c.k}</span>
                  <span className="channel__v">{c.v}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
          <div className="contact__form" data-reveal>
            <h2 className="h3">Envie uma mensagem</h2>
            <LeadForm subject="Contato pelo site" submitLabel="Enviar mensagem" withSize={false} />
          </div>
        </div>
      </section>
    </Reveals>
  );
}
