(() => {
  const gallery = document.querySelector(".gallery");
  const visual = gallery.querySelector(".work-visual");
  const motion = matchMedia(
    "(min-width: 581px) and (min-height: 621px) and (prefers-reduced-motion: no-preference)",
  );
  let frame = 0;

  function update() {
    frame = 0;
    const height = document.documentElement.clientHeight;
    const visible = (height - gallery.getBoundingClientRect().top) / (height * 0.65);
    const progress = Math.max(0, Math.min(1, visible));
    visual.style.setProperty("--crop", `${24 * (1 - progress)}%`);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function syncPreference() {
    if (motion.matches) {
      addEventListener("scroll", schedule, { passive: true });
      addEventListener("resize", schedule);
      update();
      return;
    }

    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
    frame = 0;
    visual.style.removeProperty("--crop");
  }

  motion.addEventListener("change", syncPreference);
  syncPreference();
})();
