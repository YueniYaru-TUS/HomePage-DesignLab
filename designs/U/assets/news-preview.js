(() => {
  const group = document.querySelector('.news-categories');
  const category = document.querySelector('#news-category');
  const items = [...document.querySelectorAll('[data-news-category]')];
  const empty = document.querySelector('#news-empty');
  const buttons = [...group.querySelectorAll('[data-filter]')];

  function filter(selected) {
    let visible = 0;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const item of items) {
      const key = selected.dataset.filter;
      item.hidden = key !== 'all' && item.dataset.newsCategory !== key;
      if (!item.hidden) visible += 1;
    }
    category.textContent = selected.dataset.filter === 'all' ? 'すべてのお知らせ' : selected.textContent.trim();
    empty.hidden = visible !== 0;
  }

  buttons.forEach(button => button.addEventListener('click', () => filter(button)));
  group.hidden = false;
})();
