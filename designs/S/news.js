(() => {
  const index = document.querySelector('#news-index');
  const filter = index.querySelector('.filter');
  const buttons = Array.from(filter.querySelectorAll('[data-news-filter]'));
  const articles = Array.from(index.querySelectorAll('[data-news-article]'));
  const toggle = index.querySelector('#news-empty-toggle');
  const empty = index.querySelector('#news-empty');
  const count = index.querySelector('#news-count');
  let category = 'ALL';
  let emptyPreview = false;

  function render() {
    let visible = 0;
    for (const article of articles) {
      article.hidden = emptyPreview || (category !== 'ALL' && article.dataset.newsArticle !== category);
      if (!article.hidden) visible += 1;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.newsFilter === category));
    toggle.setAttribute('aria-pressed', String(emptyPreview));
    toggle.textContent = emptyPreview ? 'サンプル記事を表示する' : '掲載なしの表示に切り替える';
    count.textContent = emptyPreview ? '掲載なしのプレビュー' : `サンプル記事 ${visible}件`;
    empty.hidden = visible > 0;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      category = button.dataset.newsFilter;
      emptyPreview = false;
      render();
    });
  }
  toggle.addEventListener('click', () => {
    emptyPreview = !emptyPreview;
    render();
  });
  for (const control of [filter, toggle, count]) control.hidden = false;
  render();
})();
