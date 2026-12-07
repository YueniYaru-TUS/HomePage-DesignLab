(() => {
  const site = document.querySelector(".site");
  const main = site.querySelector(".canvas");
  const landscape = main.querySelector(".landscape");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const page = site.dataset.page;

  // Each guide pins a bend to a fraction of a real section or figure.
  // A fourth value can move that bend sideways on small screens.
  const guides = {
    home: [
      [[.78], [.57, ".hero", .55], [.88, ".about", .38], [.31, ".activity", .28], [.78, ".activity", .64], [.43, ".works", .45], [.89, ".news", .5], [.5, ".contact", .7], [.7]],
      [[.14], [.24, ".hero", .4], [-.06, ".about", .4], [.67, ".activity", .19], [.18, ".activity", .55], [.61, ".works", .24], [.15, ".news", .7], [.32, ".contact", .7], [.62]],
      [[.96], [.76, ".hero", .55], [.13, ".about", .55], [.9, ".activity", .3], [.13, ".activity", .8], [.88, ".works", .7], [.07, ".contact", .55], [.4]],
    ],
    about: [
      [[.82], [.74, ".about-hero", .32, .84], [.25, "#vision", .42, .17], [.66, "#background", .24, .72], [.59, "#background", .76, .62], [.27, "#people", .41, .21], [.77, "#philosophy", .43, .75], [.53, "#overview", .55, .52], [.77]],
      [[.03], [.26, ".about-hero", .42, .22], [.64, "#vision", .06, .67], [.46, "#vision", .71, .52], [.15, "#background", .53, .2], [.67, "#people", .33, .67], [.23, "#philosophy", .6, .19], [.47, "#overview", .63, .45], [.28]],
      [[1.02], [.6, ".about-hero", .62, .49], [.88, "#vision", .35, .94], [.38, "#background", .37, .1], [.83, "#people", .54, .86], [.14, "#philosophy", .4, .19], [.69, "#overview", .64, .62], [.7]],
    ],
    activity: [
      [[.96], [.81, ".activity-hero", .34, .84], [.53, ".step-1", .44, .68], [.18, ".step-2", .46, .27], [.73, ".step-3", .38, .71], [.33, ".activity-records", .55, .31], [.52, ".activity-join", .64, .57], [.65]],
      [[.08], [.31, ".activity-hero", .64, .25], [.61, ".step-1", .73, .64], [.37, ".step-2", .46, .48], [.7, ".step-3", .48, .68], [.17, ".activity-records", .32, .16], [.36, ".activity-join", .64, .32], [.19]],
      [[.93], [.88, ".activity-hero", .78, .98], [.71, ".step-1", .58, .82], [.18, ".step-2", .43, .14], [.81, ".step-3", .61, .85], [.35, ".activity-join", .58, .2], [.62]],
    ],
    works: [
      [[.76], [.56, ".works-hero", .49, .64], [.73, ".archive-highlights", .58, .7], [.43, "#project-tutoring", .72, .56], [.21, "#project-scheduling", .48, .27], [.73, "#project-analytics", .65, .75], [.66, "#project-webcontest", .55, .63], [.42, ".archive-credentials", .33, .27], [.78, ".archive-experiences", .45, .75], [.64, ".archive-circle", .7, .63], [.8]],
      [[.07], [.19, ".works-hero", .24, .24], [.38, ".works-hero", .87, .36], [.23, ".archive-highlights", .7, .25], [.55, "#project-scheduling", .3, .54], [.3, "#project-analytics", .7, .23], [.56, "#project-webcontest", .63, .54], [.65, ".archive-credentials", .24, .64], [.17, ".archive-experiences", .6, .16], [.43, ".archive-circle", .6, .46], [.29]],
      [[.94], [.88, ".works-hero", .62, .88], [.72, "#project-tutoring", .25, .8], [.34, "#project-scheduling", .64, .16], [.86, "#project-analytics", .48, .97], [.2, "#project-webcontest", .65, .13], [.7, ".archive-credentials", .68, .82], [.83, ".archive-experiences", .46, .75], [.43]],
    ],
    news: [
      [[.70], [.91, ".news-hero", .23, .92], [.67, ".news-index", .14, .72], [.81, ".news-index", .79, .85], [.56, ".news-next", .66, .66], [.49]],
      [[.08], [.245, ".news-hero", .55, .3], [.11, ".news-index", .06, .13], [.19, ".news-index", .94, .22], [.58, ".news-next", .78, .7], [.61]],
      [[1.05], [.92, ".news-hero", .81, .94], [.97, ".news-index", .25, .98], [.65, ".news-index", .89, .74], [.71]],
    ],
    "work-detail": [
      [[.94], [.67, ".work-detail-hero", .27, .76], [.39, ".work-detail-notes", .47, .33], [.6, ".work-detail-visual", .35, .76], [.22, ".work-detail-visual", .78, .28], [.82, ".detail-bottom", .45, .67], [.78]],
      [[.03], [.27, ".work-detail-hero", .34, .22], [.54, ".work-detail-notes", .52, .51], [.14, ".work-detail-visual", .18, .15], [.61, ".work-detail-visual", .74, .64], [.46, ".detail-bottom", .45, .45], [.21]],
      [[.84], [.93, ".work-detail-hero", .67, .85], [.22, ".work-detail-notes", .72, .13], [.87, ".work-detail-visual", .54, .91], [.58]],
    ],
    "news-detail": [
      [[.83], [.93, ".news-detail-hero", .27, .84], [.72, ".news-detail-body", .38, .72], [.62, ".news-next", .53, .57], [.51]],
      [[.07], [.36, ".news-detail-hero", .48, .29], [.2, ".news-detail-body", .21, .16], [.42, ".news-detail-body", .91, .48], [.51]],
      [[.96], [.81, ".news-detail-hero", .62, .85], [.86, ".news-detail-body", .47, .93], [.59]],
    ],
    contact: [
      [[.22], [.60, ".contact-hero", .28, .65], [.33, ".contact-hero", .78, .35], [.13, ".route-partners", .57, .07], [.47, ".route-students", .80, .46], [.79, ".contact-form-section", .50, .84], [.72]],
      [[.05], [.23, ".contact-hero", .26, .21], [.42, ".contact-hero", .88, .46], [.78, ".route-students", .58, .94], [.64, ".contact-form-section", .18, .58], [.18, ".contact-form-section", .83, .2], [.38]],
      [[.85], [.96, ".contact-hero", .6, .95], [.52, ".route-partners", .31, .93], [.71, ".route-students", .79, .12], [.33, ".contact-form-section", .68, .3], [.43]],
    ],
  };

  const paths = [".a", ".b", ".ribbon"].map(name => landscape.querySelector(name));
  const groups = [".field-a", ".field-b", ".field-c"].map(name => landscape.querySelector(name));
  const artwork = [...main.querySelectorAll(".act-art")];
  const landmarks = new Map(guides[page].flat().filter(point => point[1])
    .map(([, selector]) => [selector, main.querySelector(selector)]));
  const clamp = value => Math.max(0, Math.min(1, value));

  function curve(points) {
    let path = "M" + points[0].join(" ");
    points.slice(1).forEach(([x, y], index) => {
      const [previousX, previousY] = points[index];
      const midY = (previousY + y) / 2;
      path += " C" + [previousX, midY, x, midY, x, y].join(" ");
    });
    return path;
  }

  function draw() {
    const bounds = main.getBoundingClientRect();
    const width = bounds.width;
    const height = bounds.height;
    if (!width || !height) return;

    const positions = new Map([...landmarks].map(([selector, element]) => {
      const box = element.getBoundingClientRect();
      return [selector, [box.top - bounds.top, box.height]];
    }));
    const compact = width < 550;
    const bleed = Math.max(100, width * .12);
    const top = -bleed;
    const bottom = height + bleed;
    landscape.setAttribute("viewBox", ["0", "0", width, height].join(" "));

    guides[page].forEach((guide, index) => {
      const points = guide.map(([x, selector, fraction, smallX], point) => {
        if (page === "home" && compact && index < 2) x = .5 + (x - .5) * .75;
        if (compact && smallX !== undefined) x = smallX;
        if (!selector) return [Math.round(x * width), point === 0 ? top : bottom];
        const [y, length] = positions.get(selector);
        return [Math.round(x * width), Math.round(y + length * fraction)];
      });
      const middle = curve(points);
      if (index === 2) {
        paths[index].setAttribute("d", middle);
        const ratio = {home: .13, about: .105, activity: .113, works: .103, news: .075, "news-detail": .075, "work-detail": .103, contact: .12}[page];
        paths[index].setAttribute("stroke-width", Math.max(page === "news" ? 18 : 30, width * ratio));
        return;
      }
      const farX = index === 0 ? width + bleed : -bleed;
      paths[index].setAttribute("d", middle + " L" + farX + " " + bottom + " V" + top + "Z");
      if (index === 1) landscape.querySelector(".edge").setAttribute("d", middle);
    });
    update();
  }

  let frame = 0;
  let redraw = false;

  function update() {
    const scroller = document.scrollingElement;
    const progress = clamp(scroller.scrollTop / Math.max(1, scroller.scrollHeight - scroller.clientHeight));
    const amplitude = page === "home" ? .038 : .027;
    const distance = motion.matches ? 0 : Math.sin(progress * Math.PI * 2) * main.clientWidth * amplitude;
    [distance, -distance * .7, distance * .55].forEach((x, index) => {
      groups[index].setAttribute("transform", "translate(" + Number(x.toFixed(3)) + " 0)");
    });
    if (page === "home") {
      artwork.forEach(element => {
        const bounds = element.getBoundingClientRect();
        const visible = clamp((innerHeight - bounds.top) / (innerHeight + bounds.height));
        element.style.setProperty("--turn", (motion.matches ? 0 : (visible - .5) * 16) + "deg");
      });
    }
  }

  function schedule(needsDraw = false) {
    redraw ||= needsDraw;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (redraw) {
        redraw = false;
        draw();
      } else {
        update();
      }
    });
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(() => schedule(true));
    [main, ...landmarks.values()].forEach(element => observer.observe(element));
  }
  addEventListener("resize", () => schedule(true), { passive: true });
  addEventListener("scroll", () => schedule(), { passive: true });
  addEventListener("pageshow", () => schedule(true));
  motion.addEventListener("change", () => schedule());
  document.fonts?.ready.then(() => schedule(true));
  draw();
})();

