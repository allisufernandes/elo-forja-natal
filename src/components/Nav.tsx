import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cta, nav } from '../content';
import { onFrame } from '../lib/scroll-engine';
import { Arrow } from './LeadForm';
import { Logo } from './Mark';
import { Lights, SeasonBar } from './Season';

export function Nav() {
  const loc = useLocation();
  // O menu fica aberto só na rota em que foi aberto: trocar de página fecha sozinho.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === loc.pathname;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let cur = false;
    return onFrame(() => {
      const s = window.scrollY > 24;
      if (s !== cur) {
        cur = s;
        setScrolled(s);
      }
    });
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <SeasonBar />
      <div className="nav__bar">
        <Lights />
        <Link to="/" className="nav__brand" aria-label="ELO Forja — início">
          <Logo />
        </Link>
        <nav className="nav__links" aria-label="Principal">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav__link">
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/diagnostico-360#agendar" className="btn btn--red btn--sm nav__cta">
          {cta.primary}
        </Link>
        <button
          className="nav__burger"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpenAt(open ? null : loc.pathname)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="menu" className="nav__sheet" hidden={!open}>
        <ul>
          {nav.map((n, i) => (
            <li key={n.to} style={{ ['--i' as string]: i }}>
              <NavLink to={n.to} end={n.to === '/'}>
                {n.label}
                <Arrow />
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/diagnostico-360#agendar" className="btn btn--red">
          {cta.primary}
        </Link>
      </div>
    </header>
  );
}
