'use strict';

const menu = document.querySelector('.menu');
const menuToggle = menu.querySelector('summary');

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open && menuToggle.getClientRects().length) {
    menu.open = false;
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});

menu.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

const home = document.querySelector('.home');
if (home) setupHome(home);

function setupHome(home) {
  const header = document.querySelector('.site-header');
  const hero = home.querySelector('.hero');
  const exhibit = home.querySelector('.exhibit');
  const rail = exhibit.querySelector('.rail');
  const track = rail.querySelector('.track');
  const panels = [...track.querySelectorAll('.panel')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const wideAndTall = matchMedia('(min-width: 850px) and (min-height: 650px)');
  const clamp = (value) => Math.min(1, Math.max(0, value));
  let frame = 0;
  let stickyTop = 0;
  let travel = 0;
  let width = 0;

  function render() {
    frame = 0;
    if (motion.matches) {
      const heroProgress = clamp((stickyTop - hero.getBoundingClientRect().top) / hero.offsetHeight);
      hero.style.setProperty('--hp', heroProgress);
    }
    if (exhibit.classList.contains('horizontal')) {
      const progress = clamp((stickyTop - exhibit.getBoundingClientRect().top) / travel);
      const distance = width * (panels.length - 1);
      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
    }
  }

  function measure() {
    stickyTop = header.offsetHeight;
    const availableHeight = document.documentElement.clientHeight - stickyTop;
    const horizontal = wideAndTall.matches && motion.matches && CSS.supports('overflow', 'clip');

    // Check the actual text and link heights before fixing the exhibition height.
    const fits = horizontal && panels.every((panel) => {
      const style = getComputedStyle(panel);
      const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      const gaps = parseFloat(style.rowGap) * (panel.children.length - 2);
      const contentHeight = [...panel.children]
        .filter((element) => !element.classList.contains('panel-art'))
        .reduce((total, element) => total + element.getBoundingClientRect().height, 0);
      return contentHeight + padding + gaps <= availableHeight;
    });

    width = rail.clientWidth;
    travel = Math.round(width * 1.7);
    if (fits) {
      exhibit.style.setProperty('--sticky-top', `${stickyTop}px`);
      exhibit.style.setProperty('--h', `${availableHeight}px`);
      exhibit.style.setProperty('--travel', `${travel}px`);
    } else {
      track.style.removeProperty('transform');
    }
    exhibit.classList.toggle('horizontal', fits);
    render();
  }

  // Keep DOM tab order and scroll the focused panel into the visible part of the rail.
  function showFocusedPanel(target) {
    if (!exhibit.classList.contains('horizontal')) return;
    const index = panels.indexOf(target.closest('.panel'));
    if (index < 0) return;

    const link = target.getBoundingClientRect();
    const bounds = rail.getBoundingClientRect();
    if (link.left >= bounds.left + 6 && link.right <= bounds.right - 6 &&
        link.top >= stickyTop + 6 && link.bottom <= window.innerHeight - 6) return;

    const start = window.scrollY + exhibit.getBoundingClientRect().top - stickyTop;
    window.scrollTo({ top: start + index * travel / (panels.length - 1), behavior: 'instant' });
    render();
  }

  exhibit.addEventListener('focusin', (event) => showFocusedPanel(event.target));
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(render);
  }, { passive: true });
  window.addEventListener('resize', measure);
  motion.addEventListener('change', measure);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    exhibit.querySelectorAll('.phead, .ptext, .pfoot').forEach((element) => observer.observe(element));
  }
  measure();
}
