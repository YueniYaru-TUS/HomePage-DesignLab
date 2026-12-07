(() => {
  const site = document.querySelector(".site");
  const header = site.querySelector(".site-header");
  const nav = header.querySelector(".site-nav");
  const button = header.querySelector(".menu-toggle");
  const mobile = matchMedia("(max-width: 700px)");

  function setMenu(open, restoreFocus = false) {
    button.setAttribute("aria-expanded", String(open));
    if (restoreFocus) button.focus();
  }

  button.hidden = false;
  site.classList.add("menu-ready");
  button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));

  header.addEventListener("keydown", event => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      event.preventDefault();
      setMenu(false, true);
    }
  });
  header.addEventListener("focusout", event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener("click", event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  mobile.addEventListener("change", () => setMenu(false));
  addEventListener("pageshow", () => setMenu(false));

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (site.dataset.page !== "home" || motion.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.replace("wait", "in");
      observer.unobserve(target);
    });
  }, { threshold: .05 });
  site.querySelectorAll(".reveal").forEach(element => {
    if (element.getBoundingClientRect().top <= innerHeight + 16) return;
    element.classList.add("wait");
    observer.observe(element);
  });
  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    observer.disconnect();
    site.querySelectorAll(".wait").forEach(element => element.classList.remove("wait"));
  });
})();

