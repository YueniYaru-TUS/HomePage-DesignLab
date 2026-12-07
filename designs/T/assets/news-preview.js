(() => {
  const filters = Array.from(document.querySelectorAll("[data-news-filter]"));
  const entries = Array.from(document.querySelectorAll("[data-news-entry]"));
  const count = document.querySelector(".news-count");
  const empty = document.querySelector("[data-news-empty]");

  function select(category) {
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = category !== "all" && category !== entry.dataset.newsEntry;
      if (!entry.hidden) visible += 1;
    }

    for (const filter of filters) {
      filter.setAttribute("aria-pressed", String(filter.dataset.newsFilter === category));
    }

    count.textContent = `掲載例 ${visible}件`;
    empty.hidden = visible > 0;
  }

  for (const filter of filters) {
    filter.addEventListener("click", () => select(filter.dataset.newsFilter));
  }
  filters[0].closest("nav").hidden = false;
  count.hidden = false;
  select("all");
})();
