"use strict";

const menu = document.querySelector(".mobile-menu");
const menuSummary = menu.querySelector("summary");
const mobile = matchMedia("(max-width: 46rem)");

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menuSummary.focus();
  }
});

for (const type of ["pointerdown", "focusin"]) {
  document.addEventListener(type, event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}

mobile.addEventListener("change", event => {
  if (!event.matches) menu.open = false;
});

window.addEventListener("pageshow", () => {
  menu.open = false;
});

const hero = document.querySelector(".hero");

if (hero) {
  const mask = hero.querySelector(".hero-mask");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function updateShift() {
    frame = 0;
    const shift = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
    hero.style.setProperty("--shift", shift);
  }

  function queueShift() {
    if (!motion.matches && !frame) frame = requestAnimationFrame(updateShift);
  }

  function endIntro() {
    mask.classList.remove("intro");
  }

  mask.addEventListener("animationend", endIntro, { once: true });
  motion.addEventListener("change", () => {
    endIntro();
    if (motion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      hero.style.removeProperty("--shift");
    } else {
      queueShift();
    }
  });

  if (motion.matches) endIntro();
  window.addEventListener("scroll", queueShift, { passive: true });
  window.addEventListener("resize", queueShift, { passive: true });
  window.addEventListener("pageshow", queueShift);
  queueShift();
}
