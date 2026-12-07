(() => {
  const dialogue = document.querySelector('[data-dialogue]');
  if (!dialogue) return;
  const scenes = {
    home: [
      {"positions":[[200,172,78],[115,362,92],[285,362,92]],"colors":["#d3bb94","#9d4b3c","#eee8d8"],"line":"#eee8d8","caption":"SHARED PERSPECTIVES"},
      {"positions":[[120,215,96],[275,215,96],[200,395,116]],"colors":["#314b50","#9d4b3c","#eee8d8"],"line":"#343b3a","caption":"LEARN / CONNECT / ACT"},
      {"positions":[[200,295,150],[150,245,47],[260,355,65]],"colors":["#d3bb94","#314b50","#eee8d8"],"line":"#eee8d8","caption":"IDEAS INTO ACTION"},
      {"positions":[[110,300,40],[200,300,40],[290,300,40]],"colors":["#314b50","#9d4b3c","#314b50"],"line":"#343b3a","caption":"WHAT COMES NEXT"}
    ],
    about: [
      {"positions":[[195,182,76],[100,358,70],[282,357,99]],"colors":["#d3bb94","#9d4b3c","#eee8d8"],"line":"#eee8d8","caption":"違う視点が交わる"},
      {"positions":[[103,313,63],[203,270,77],[302,224,72]],"colors":["#314b50","#9d4b3c","#eee8d8"],"line":"#343b3a","caption":"学び、考え、行動する場"},
      {"positions":[[121,218,64],[279,222,42],[206,377,106]],"colors":["#d3bb94","#314b50","#eee8d8"],"line":"#eee8d8","caption":"それぞれの出発点"},
      {"positions":[[170,228,66],[132,350,72],[262,350,96]],"colors":["#314b50","#9d4b3c","#d3bb94"],"line":"#343b3a","caption":"知識と経験を持ち寄る"}
    ],
    activity: [
      {"positions":[[114,332,48],[212,318,72],[288,227,92]],"colors":["#d3bb94","#9d4b3c","#eee8d8"],"line":"#eee8d8","caption":"知識を持ち寄る"},
      {"positions":[[132,275,91],[270,285,103],[203,370,59]],"colors":["#314b50","#9d4b3c","#eee8d8"],"line":"#343b3a","caption":"視点を交わす"},
      {"positions":[[107,258,64],[184,365,75],[279,237,111]],"colors":["#314b50","#d3bb94","#eee8d8"],"line":"#eee8d8","caption":"考えを形にする"}
    ]
  };
  const visual = dialogue.querySelector('[data-visual]');
  const sceneSet = scenes[dialogue.dataset.dialogue];
  const chapters = [...dialogue.querySelectorAll('[data-index]')];
  const shapes = [...visual.querySelectorAll('.shape')];
  const rings = [...visual.querySelectorAll('.ring-line')];
  const connector = visual.querySelector('.connection');
  const figure = visual.querySelector('.figure');
  const caption = visual.querySelector('.caption');
  const header = document.querySelector('.site-header');
  const lastChapter = chapters[chapters.length - 1];
  const desktopMotion = matchMedia('(min-width: 801px) and (min-height: 610px) and (prefers-reduced-motion: no-preference)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let currentScene = 0;
  let frame = 0;
  let revealObserver;

  function showScene(index) {
    if (index === currentScene) return;
    currentScene = index;
    const { positions, colors, line, caption: label } = sceneSet[index];
    const [first, second, third] = positions.map(([x, y]) => `${x} ${y}`);
    const path = `M${first}L${second}L${third}Z`;
    visual.dataset.scene = String(index + 1);
    figure.textContent = String(index + 1).padStart(2, '0');
    caption.textContent = label;
    for (const text of [figure, caption]) {
      text.getAnimations?.().forEach(animation => animation.cancel());
      text.animate?.(
        [{ opacity: .35, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }],
        { duration: 420, easing: 'ease-out' }
      );
    }
    shapes.forEach((shape, i) => {
      const [x, y, radius] = positions[i];
      shape.style.transform = `translate(${x}px, ${y}px) scale(${radius})`;
      shape.style.fill = colors[i];
    });
    connector.setAttribute('d', path);
    connector.style.setProperty('d', `path("${path}")`);
    connector.style.stroke = line;
    rings.forEach(ring => { ring.style.stroke = line; });
  }

  function updateScene() {
    frame = 0;
    if (!desktopMotion.matches) return;
    const height = document.documentElement.clientHeight;
    const headerHeight = header.offsetHeight;
    const readingLine = headerHeight + (height - headerHeight) * .37;
    let next = 0;
    for (const [index, chapter] of chapters.entries()) {
      if (chapter.getBoundingClientRect().top > readingLine) break;
      next = index;
    }
    // A tall viewport can reach the footer before the final chapter crosses the reading line.
    const remainingScroll = document.documentElement.scrollHeight - (scrollY + height);
    if (!dialogue.nextElementSibling && remainingScroll <= 56 && lastChapter.getBoundingClientRect().top < height * .72) {
      next = chapters.length - 1;
    }
    showScene(next);
  }

  function queueUpdate() {
    if (!frame && desktopMotion.matches) frame = requestAnimationFrame(updateScene);
  }

  function applyMode() {
    dialogue.classList.toggle('has-scenes', desktopMotion.matches);
    if (desktopMotion.matches) {
      dialogue.style.setProperty('--panel-top', `${header.offsetHeight}px`);
      queueUpdate();
    } else {
      visual.getAnimations?.({ subtree: true }).forEach(animation => animation.cancel());
    }
  }

  function handleRevealPreference() {
    if (revealObserver) revealObserver.disconnect();
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
    revealObserver = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('in');
        revealObserver.unobserve(target);
      }
    }, { threshold: .1 });
    document.querySelectorAll('.reveal:not(.in)').forEach(element => {
      if (element.getBoundingClientRect().top > innerHeight + 20) revealObserver.observe(element);
    });
  }

  addEventListener('scroll', queueUpdate, { passive: true });
  addEventListener('resize', applyMode);
  if ('ResizeObserver' in window) new ResizeObserver(applyMode).observe(header);
  desktopMotion.addEventListener('change', applyMode);
  reduceMotion.addEventListener('change', handleRevealPreference);
  applyMode();
  handleRevealPreference();
})();
