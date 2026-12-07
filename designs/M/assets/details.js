(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const viewport = document.querySelector('.viewport');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, { root: viewport, threshold: .1 });

  document.querySelectorAll('.motion-figure').forEach(figure => observer.observe(figure));
  motion.addEventListener('change', () => {
    if (motion.matches) observer.disconnect();
  });
})();

