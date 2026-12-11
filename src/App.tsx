import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CookieBanner, WhatsAppFab } from './components/Floating';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { Snow } from './components/Season';
import { SEASON } from './content';
import { startScroll, scrollToTop } from './lib/scroll-engine';
import Contato from './pages/Contato';
import Diagnostico from './pages/Diagnostico';
import Home from './pages/Home';
import Privacidade from './pages/Privacidade';
import Servicos from './pages/Servicos';
import Sobre from './pages/Sobre';

const TITLES: Record<string, string> = {
  '/': 'ELO Forja · Conectamos pessoas. Desenvolvemos talentos. Geramos resultados.',
  '/sobre': 'Sobre nós · ELO Forja',
  '/servicos': 'Serviços · ELO Forja',
  '/diagnostico-360': 'Diagnóstico 360° · ELO Forja',
  '/contato': 'Contato · ELO Forja',
  '/privacidade': 'Política de Privacidade · ELO Forja',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES['/'];
    if (!hash) scrollToTop(true);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useEffect(() => startScroll(), []);
  useEffect(() => {
    if (SEASON) document.documentElement.dataset.season = SEASON;
  }, []);
  return (
    // HashRouter funciona em qualquer hospedagem estática. Num servidor com fallback para index.html,
    // troque por BrowserRouter para URLs sem "#".
    <HashRouter>
      <RouteEffects />
      <a href="#conteudo" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>Pular para o conteúdo</a>
      <Nav />
      <div id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/diagnostico-360" element={<Diagnostico />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
      <Snow />
      <WhatsAppFab />
      <CookieBanner />
    </HashRouter>
  );
}
