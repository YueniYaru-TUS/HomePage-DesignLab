(() => {
  const root = document.getElementById('yueni-o');
  const view = root.querySelector('.view');
  const main = root.querySelector('main');
  const svg = root.querySelector('.route');
  const trace = svg.querySelector('.trace');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const activePoints = [2, 4, 5, 6, 9];
  const svgNS = 'http://www.w3.org/2000/svg';
  let length = 0;
  let pending = false;

  function update() {
    pending = false;
    const y = view.getBoundingClientRect().top + view.clientHeight * .66 - main.getBoundingClientRect().top;
    let low = 0;
    let high = length;
    for (let i = 0; i < 12; i++) {
      const mid = (low + high) / 2;
      if (trace.getPointAtLength(mid).y < y) low = mid;
      else high = mid;
    }
    const progress = reduce.matches ? 100 : 100 * (low + high) / (2 * Math.max(1, length));
    trace.setAttribute('stroke-dasharray', progress + ' 100');
  }

  function draw() {
    const width = main.clientWidth;
    const height = main.scrollHeight;
    const mobile = width < 580;
    const y = (selector, fraction) => {
      const element = root.querySelector(selector);
      const box = element.getBoundingClientRect();
      return box.top - main.getBoundingClientRect().top + box.height * fraction;
    };
    const points = [
      [.86, -20], [.82, y('.hero', .64)], [.14, y('.about', .42)], [.18, y('.activity', .15)],
      [.82, y('.act:nth-of-type(1)', .65)], [.18, y('.act:nth-of-type(2)', .68)],
      [.82, y('.act:nth-of-type(3)', .68)], [.91, y('.works', .42)], [.80, y('.news', .55)],
      [.88, y('.contact', .45)], [.96, height + 10]
    ].map(([x, yy]) => [width * (mobile ? .83 + (x - .5) * .25 : x), yy]);

    let path = 'M' + points[0].join(' ');
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1];
      const [x2, y2] = points[i];
      const mid = (y1 + y2) / 2;
      path += ' C' + [x1, mid, x2, mid, x2, y2].join(' ');
    }
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.querySelectorAll('.band,.base,.trace').forEach((element) => element.setAttribute('d', path));
    length = trace.getTotalLength();

    const branches = [];
    const circles = [];
    for (const index of activePoints) {
      const [x, yy] = points[index];
      const edge = x > width / 2 ? width + 25 : -25;
      branches.push('M' + x + ' ' + yy + ' Q' + [x, yy + 40, edge, yy + 75].join(' '));
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', x);
      circle.setAttribute('cy', yy);
      circle.setAttribute('r', '5');
      circles.push(circle);
    }
    svg.querySelector('.branches').setAttribute('d', branches.join(' '));
    svg.querySelector('.nodes').replaceChildren(...circles);
    main.style.setProperty('--dark-start', root.querySelector('.contact').offsetTop + 'px');
    update();
  }

  view.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }, { passive: true });
  reduce.addEventListener('change', update);
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(main);
  else window.addEventListener('resize', draw);
  draw();

  if (!('IntersectionObserver' in window) || reduce.matches) return;
  const reveals = root.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('wait');
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { root: view, threshold: .05 });

  for (const element of reveals) {
    if (element.getBoundingClientRect().top <= view.getBoundingClientRect().bottom + 20) continue;
    element.classList.add('wait');
    observer.observe(element);
  }
  root.addEventListener('focusin', (event) => {
    const element = event.target.closest('.reveal.wait');
    if (!element) return;
    observer.unobserve(element);
    element.classList.remove('wait');
  });
})();

