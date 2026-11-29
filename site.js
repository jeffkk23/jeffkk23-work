// Mobile menu + keep exactly six news entries in view (same behaviour as the reference site).
(() => {
  const btn = document.querySelector('.menu-btn');
  const close = () => { document.body.classList.remove('nav-open'); btn && btn.setAttribute('aria-expanded', 'false'); };
  btn && btn.addEventListener('click', () => { document.body.classList.add('nav-open'); btn.setAttribute('aria-expanded', 'true'); });
  document.querySelectorAll('.nav-close, .nav-overlay, .site-nav a').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Language switch: jump to the mirrored page and keep the current section (#anchor).
  document.querySelectorAll('.lang-switch').forEach(a => a.addEventListener('click', e => {
    if (!location.hash) return;
    e.preventDefault();
    location.href = a.getAttribute('href') + location.hash;
  }));

  // Press entries: a link to #press-xxx opens the archive and that entry, then scrolls to it.
  const openPress = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (!el || !el.matches('details')) return;
    for (let d = el; d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  };
  openPress();
  window.addEventListener('hashchange', openPress);
  document.querySelectorAll('a[href^="#press"]').forEach(a => a.addEventListener('click', () => setTimeout(openPress, 0)));

  const win = document.querySelector('.news-window');
  const list = win && win.querySelector('.news-list');
  if (!list) return;
  const fit = () => {
    const items = list.children;
    if (!items.length) return;
    const first = items[0].getBoundingClientRect();
    const last = items[Math.min(5, items.length - 1)].getBoundingClientRect();
    win.style.maxHeight = Math.ceil(last.bottom - first.top) + 'px';
  };
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(list);
  else window.addEventListener('resize', fit, { passive: true });
  document.fonts && document.fonts.ready.then(fit);
})();
