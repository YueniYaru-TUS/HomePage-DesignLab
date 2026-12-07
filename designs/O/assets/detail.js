(() => {
  const main = document.querySelector('[data-detail]');
  const svg = main.querySelector('.detail-route');
  const trace = svg.querySelector('.route-trace');
  const points = [...main.querySelectorAll('[data-track], [data-guide]')];
  const branches = [...main.querySelectorAll('[data-branch]')];
  const darkSection = main.querySelector('.' + (main.dataset.darkSection || 'site-footer'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrowLayout = matchMedia('(max-width: 760px)');
  const svgNS = 'http://www.w3.org/2000/svg';
  const lineColor = 'url(#detail-route-color)';
  let pending = false;
  let draws = [];
  let height = 0;

  function svgElement(tag, attributes) {
    const element = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    return element;
  }

  const defs = svgElement('defs', {});
  const gradient = svgElement('linearGradient', {
    id: 'detail-route-color', gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: 0
  });
  const stops = ['#52765c', '#52765c', '#c7d7ac', '#c7d7ac'].map((color, index) =>
    svgElement('stop', { 'stop-color': color, offset: index < 2 ? 0 : 1 })
  );
  gradient.append(...stops);
  defs.append(gradient);
  svg.prepend(defs);

  function curve(from, to) {
    const height = to.y - from.y;
    return ' C' + [from.x, from.y + height * .51, to.x, to.y - height * .51, to.x, to.y].join(' ');
  }

  function moveTo({ x, y }) {
    return 'M' + x + ' ' + y;
  }

  function draw() {
    const rect = main.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const width = rect.width;
    height = rect.height;
    const dark = darkSection.getBoundingClientRect().top - rect.top;
    const offset = dark / height;
    const coordinate = (element) => {
      const box = element.getBoundingClientRect();
      return { x: box.left - rect.left, y: box.top - rect.top };
    };
    const narrow = narrowLayout.matches;
    const activePoints = points.filter((element) => narrow ? !element.classList.contains('guide-desktop') : !element.classList.contains('guide-mobile'));
    const track = activePoints.map(coordinate);
    const works = main.closest('.works-page, .project-page');
    const start = { x: width * (works ? .96 : narrow ? .87 : .82), y: -16 };
    const end = { x: width * (track.at(-1).x < width / 2 ? .035 : .97), y: height + 12 };
    const route = [start, ...track, end];

    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    main.style.setProperty('--dark-start', dark + 'px');
    main.classList.add('route-ready');
    gradient.setAttribute('y2', height);
    stops[1].setAttribute('offset', offset);
    stops[2].setAttribute('offset', offset);

    let path = moveTo(start);
    for (let i = 1; i < route.length; i++) path += curve(route[i - 1], route[i]);
    for (const layer of svg.querySelectorAll('.route-band, .route-base, .route-trace')) layer.setAttribute('d', path);
    trace.setAttribute('stroke', lineColor);
    svg.querySelector('.route-base').style.stroke = lineColor;
    draws = [{ path: trace, length: trace.getTotalLength() }];

    const nodes = activePoints.filter((element) => element.hasAttribute('data-track')).map((element) => {
      const point = coordinate(element);
      const meeting = element.classList.contains('meeting-point');
      return svgElement('circle', {
        cx: point.x, cy: point.y, r: meeting ? 8 : 4.5,
        class: 'route-node' + (point.y >= dark ? ' route-node-dark' : '') + (meeting ? ' route-node-accent' : '')
      });
    });
    svg.querySelector('.route-nodes').replaceChildren(...nodes);

    const group = svg.querySelector('.route-branches');
    group.replaceChildren();
    for (const element of branches) {
      const localTrack = element.parentElement.querySelector(':scope > [data-track]');
      const junction = localTrack || main.querySelector('.meeting-point');
      const point = coordinate(element);
      const join = coordinate(junction);
      const [from, to] = point.y < join.y ? [point, join] : [join, point];
      let branchPath = moveTo(from);
      if (narrow && element.classList.contains('contact-branch')) {
        const edge = { x: from.x, y: dark + (to.y - dark) * .72 };
        branchPath += curve(from, edge) + curve(edge, to);
      } else {
        branchPath += curve(from, to);
      }
      const base = svgElement('path', { class: 'route-branch', d: branchPath });
      const ink = svgElement('path', { class: 'route-branch-trace', d: branchPath, pathLength: 100, stroke: lineColor });
      const node = svgElement('circle', { class: 'route-node', cx: point.x, cy: point.y, r: 3 });
      group.append(base, ink, node);
      draws.push({ path: ink, length: ink.getTotalLength() });
    }
    paint();
  }

  function paint() {
    pending = false;
    const viewport = window.innerHeight;
    const top = main.getBoundingClientRect().top;
    const range = Math.max(0, document.documentElement.scrollHeight - viewport);
    const remaining = Math.max(0, range - window.scrollY);
    const tailWindow = Math.max(1, Math.min(viewport * .55, range * .65));
    const tail = Math.max(0, 1 - remaining / tailWindow);
    const readingLine = viewport * .66 - top;
    const y = readingLine + Math.max(0, height + 12 - readingLine) * tail;
    for (const { path, length } of draws) {
      let low = 0;
      let high = length;
      for (let i = 0; i < 14; i++) {
        const mid = (low + high) / 2;
        if (path.getPointAtLength(mid).y < y) low = mid;
        else high = mid;
      }
      const progress = reduce.matches || remaining < 1 ? 100 : 100 * (low + high) / (2 * length);
      path.setAttribute('stroke-dasharray', progress + ' 100');
    }
  }

  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }, { passive: true });
  window.addEventListener('resize', draw);
  reduce.addEventListener('change', paint);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(draw);
    observer.observe(main);
    main.querySelectorAll('.zone').forEach((zone) => observer.observe(zone));
  }

  function setupNews() {
    const newsFilter = main.querySelector('.news-controls');
    if (!newsFilter) return;
    const category = newsFilter.querySelector('select');
    const count = newsFilter.querySelector('.news-count');
    const entries = [...main.querySelectorAll('.news-table tbody tr[data-category]')];
    const empty = main.querySelector('.news-empty');
    const params = new URLSearchParams(location.search);
    const showEmpty = params.get('preview') === 'empty';
    if (showEmpty) main.querySelector('.news-proof').textContent = '記事が未登録の場合のデザイン確認です。';
    const emptyText = empty.querySelector('p');

    function filterNews() {
      let visible = 0;
      for (const entry of entries) {
        entry.hidden = showEmpty || category.value !== 'all' && category.value !== entry.dataset.category;
        if (!entry.hidden) visible++;
      }
      count.textContent = visible + '件';
      empty.hidden = visible > 0;
      emptyText.textContent = !showEmpty && entries.length && !visible ? 'このカテゴリのお知らせはありません。' : 'このプレビューに表示できる記事はありません。';
    }
    const initial = params.get('category');
    if ([...category.options].some((option) => option.value === initial)) category.value = initial;
    category.addEventListener('change', filterNews);
    newsFilter.addEventListener('submit', (event) => event.preventDefault());
    filterNews();
    newsFilter.hidden = false;
  }
  setupNews();
  draw();
})();
