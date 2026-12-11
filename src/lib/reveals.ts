/** Observa [data-reveal] dentro de root (inclusive os adicionados depois). Retorna stop(). */
export function watchReveals(root: ParentNode = document) {
  const all = () => root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window)) {
    all().forEach((el) => el.classList.add('is-in'));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  const watch = () => all().forEach((el) => io.observe(el));
  watch();
  const mo = new MutationObserver(watch);
  mo.observe(root === document ? document.body : (root as Node), { childList: true, subtree: true });
  // Rede de segurança: nada fica escondido se algo falhar.
  const t = window.setTimeout(() => {
    all().forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('is-in');
    });
  }, 2000);
  return () => {
    window.clearTimeout(t);
    mo.disconnect();
    io.disconnect();
  };
}

/** Ajusta uma palavra para ocupar exatamente a largura do pai. */
export function fitText(el: HTMLElement) {
  const parent = el.parentElement!;
  const PROBE = 100;
  const fit = () => {
    el.style.fontSize = `${PROBE}px`;
    const cs = getComputedStyle(parent);
    const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const natural = el.offsetWidth;
    if (natural > 0) el.style.fontSize = `${(PROBE * available) / natural}px`;
  };
  fit();
  // Refaz a medida quando a fonte da palavra terminar de carregar (as métricas mudam).
  const font = getComputedStyle(el);
  document.fonts?.load(`${font.fontWeight} 100px ${font.fontFamily}`).then(fit).catch(() => {});
  document.fonts?.ready.then(fit);
  document.fonts?.addEventListener('loadingdone', fit);
  const ro = new ResizeObserver(fit);
  ro.observe(parent);
  return () => {
    ro.disconnect();
    document.fonts?.removeEventListener('loadingdone', fit);
  };
}
