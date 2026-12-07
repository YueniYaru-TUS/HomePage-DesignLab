(() => {
  const root = document.getElementById('yy-m');
  const viewport = root.querySelector('.viewport');
  const menu = root.querySelector('.menu');
  const nav = root.querySelector('.nav');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menu.textContent = open ? 'CLOSE −' : 'MENU ＋';
  }

  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  root.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) setMenu(false);
  });
  viewport.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  matchMedia('(max-width: 400px)').addEventListener('change', () => setMenu(false));
  window.addEventListener('pageshow', () => setMenu(false));
  root.classList.add('menu-ready');

  const backTop = root.querySelector('.back-top');
  backTop.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash) history.replaceState(history.state, '', backTop.hash);
    document.getElementById(backTop.hash.slice(1)).focus({ preventScroll: true });
    viewport.scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' });
  });
})();

