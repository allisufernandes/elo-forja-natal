import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contact, cookies } from '../content';
import { WhatsAppIcon } from './Icon';

export function WhatsAppFab() {
  const href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;
  return (
    <a className="wa-fab" href={href} target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
      <WhatsAppIcon />
      <span className="wa-fab__label">Fale no WhatsApp</span>
    </a>
  );
}

const KEY = 'eloforja-cookies';
export function CookieBanner() {
  const [show, setShow] = useState(() => {
    try {
      return !localStorage.getItem(KEY);
    } catch {
      return true;
    }
  });
  if (!show) return null;
  const ok = () => {
    try {
      localStorage.setItem(KEY, new Date().toISOString());
    } catch {
      /* armazenamento indisponível: só fecha */
    }
    setShow(false);
  };
  return (
    <div className="cookie" role="region" aria-label="Aviso de cookies">
      <p>
        {cookies.text} <Link to="/privacidade">{cookies.link}</Link>.
      </p>
      <button className="btn btn--ink btn--sm" onClick={ok}>{cookies.accept}</button>
    </div>
  );
}
