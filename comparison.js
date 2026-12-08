const designs = new Map([
  ['current', '公式サイト'],
  ['first', '第一案'],
  ['second', '第二案'],
  ['M', '交わる、動き出す。'],
  ['N', '重なり合う紙面'],
  ['O', '一本の線から'],
  ['P', '思考の展覧会'],
  ['Q', 'ことばが、形になる。'],
  ['R', '交差する余白'],
  ['S', 'アイデアの集まる机'],
  ['T', '静と動'],
  ['U', '対話する二つの画面'],
]);
const pages = new Map([
  ['index', 'HOME'],
  ['about', 'About'],
  ['activity', 'Activity'],
  ['works', 'Works'],
  ['news', 'News'],
  ['contact', 'Contact'],
]);
const officialOrigin = 'https://yueniyaru.com';
const currentPaths = {
  index: '/',
  about: '/about.html',
  activity: '/activity.html',
  works: '/achievements.html',
  news: '/news.html',
  contact: '/connect/',
};
const officialSites = new Map([
  ['current', { label: '現行', paths: currentPaths }],
  ['first', {
    label: '小改変',
    paths: {
      index: '/design-preview/first.html',
      about: '/design-preview/first-about.html',
      activity: '/design-preview/first-activity.html',
      works: '/design-preview/first-achievements.html',
    },
  }],
  ['second', {
    label: '中改変',
    paths: {
      index: '/design-preview/second.html',
      about: '/design-preview/second-about.html',
      activity: '/design-preview/second-activity.html',
      works: '/design-preview/second-achievements.html',
    },
  }],
]);
const sizes = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 720 },
};
const storagePrefix = 'yueni-yaru.design-lab.review.v1';
const selected = new Set(['M', 'N']);
const cards = new Map();
const panels = new Map();
const drafts = new Map();
const maxSelected = 3;
let page = 'index';
let viewport = 'desktop';
let view = 'compare';

const catalog = document.querySelector('#designs');
const pageOptions = document.querySelector('#pages');
const viewSelect = document.querySelector('#view');
const panelList = document.querySelector('#panels');
const selectionHelp = document.querySelector('#selection-help');
const viewSummary = document.querySelector('#view-summary');
const template = document.querySelector('#panel-template');
const viewportButtons = document.querySelectorAll('[data-viewport]');

function makeButton(text) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  return button;
}

function designLabel(id) {
  return officialSites.get(id)?.label ?? `${id}案`;
}

function updateSelection(message = '') {
  for (const [id, button] of cards) {
    button.setAttribute('aria-pressed', selected.has(id));
  }
  selectionHelp.textContent = message || `選択中 ${selected.size}件 ／ 最大${maxSelected}件`;
  const options = [...selected].map(id => new Option(`${designLabel(id)}のみ`, id));
  if (selected.size > 1) {
    options.unshift(new Option('並列比較', 'compare'));
  }
  if (!options.some(option => option.value === view)) {
    view = options[0].value;
  }
  viewSelect.replaceChildren(...options);
  viewSelect.value = view;
  renderPanels();
}

function toggleDesign(id) {
  if (selected.has(id)) {
    if (selected.size === 1) {
      selectionHelp.textContent = 'プレビューする案を1件以上選んでください。';
      return;
    }
    selected.delete(id);
  } else {
    if (selected.size === maxSelected) {
      selectionHelp.textContent = '選択は最大3件です。追加するには、選択中の案を1件解除してください。';
      return;
    }
    selected.add(id);
    if (selected.size === 2) view = 'compare';
  }
  updateSelection();
}

function getReview(key) {
  if (drafts.has(key)) return drafts.get(key);
  try {
    const review = JSON.parse(localStorage.getItem(key));
    return {
      rating: ['1', '2', '3', '4', '5'].includes(review?.rating) ? review.rating : '',
      note: typeof review?.note === 'string' ? review.note : '',
    };
  } catch {
    return { rating: '', note: '' };
  }
}

function reviewStatus(panel, message, failed = false) {
  panel.status.textContent = message;
  panel.status.toggleAttribute('data-error', failed);
}

function saveReview(panel) {
  const review = { rating: panel.rating.value, note: panel.note.value };
  try {
    if (review.rating || review.note) {
      localStorage.setItem(panel.reviewKey, JSON.stringify(review));
    } else {
      localStorage.removeItem(panel.reviewKey);
    }
    drafts.delete(panel.reviewKey);
    reviewStatus(panel, 'このブラウザーに保存しました');
  } catch {
    drafts.set(panel.reviewKey, review);
    reviewStatus(panel, '保存できませんでした。入力は再読み込みまで保持されます。', true);
  }
}

function fitFrame(panel) {
  const { width, height } = sizes[viewport];
  const available = panel.stage.clientWidth;
  if (!available) return;
  const scale = Math.min(1, available / width);
  panel.space.style.width = `${width * scale}px`;
  panel.space.style.height = `${height * scale}px`;
  panel.frame.style.width = `${width}px`;
  panel.frame.style.height = `${height}px`;
  panel.frame.style.transform = `scale(${scale})`;
}

const stageObserver = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const panel = panels.get(target.dataset.design);
    if (panel) fitFrame(panel);
  }
});

function createPanel(id, before) {
  const element = template.content.firstElementChild.cloneNode(true);
  const panel = {
    element,
    heading: element.querySelector('h3'),
    link: element.querySelector('.page-link'),
    frame: element.querySelector('iframe'),
    space: element.querySelector('.frame-space'),
    stage: element.querySelector('.stage'),
    rating: element.querySelector('.rating'),
    note: element.querySelector('textarea'),
    status: element.querySelector('.save-status'),
  };
  panel.heading.id = `heading-${id}`;
  element.setAttribute('aria-labelledby', panel.heading.id);
  if (officialSites.has(id)) {
    panel.frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    panel.frame.referrerPolicy = 'no-referrer';
    panel.link.textContent = '公式サイトで開く ↗';
  }
  panel.stage.dataset.design = id;
  panel.rating.addEventListener('change', () => saveReview(panel));
  panel.note.addEventListener('input', () => saveReview(panel));
  panels.set(id, panel);
  panelList.insertBefore(element, before);
  stageObserver.observe(panel.stage);
  return panel;
}

function showPage(panel, id) {
  const official = officialSites.get(id);
  const shared = official && !official.paths[page];
  const path = official
    ? officialOrigin + (official.paths[page] ?? currentPaths[page])
    : `designs/${id}/${page}.html`;
  if (panel.link.getAttribute('href') === path) return;
  const sharedLabel = shared ? '（公式共通）' : '';
  const label = `${designLabel(id)}の${pages.get(page)}${sharedLabel}`;
  panel.heading.textContent = `${designLabel(id)} ｜ ${designs.get(id)}${sharedLabel}`;
  panel.link.href = path;
  panel.link.setAttribute('aria-label', `${label}を別タブで開く`);
  panel.frame.title = label;
  panel.frame.src = path;
  panel.reviewKey = `${storagePrefix}.${id}.${page}`;
  const review = getReview(panel.reviewKey);
  panel.rating.value = review.rating;
  panel.note.value = review.note;
  if (drafts.has(panel.reviewKey)) {
    reviewStatus(panel, '保存できませんでした。入力は再読み込みまで保持されます。', true);
  } else {
    reviewStatus(panel, review.rating || review.note ? 'このブラウザーに保存済み' : '評価とメモは案・ページごとに自動保存');
  }
}

function renderPanels() {
  const visible = view === 'compare' ? [...selected] : [view];
  for (const [id, panel] of panels) {
    if (visible.includes(id)) continue;
    stageObserver.unobserve(panel.stage);
    panel.element.remove();
    panels.delete(id);
  }
  let before = null;
  for (const id of [...visible].reverse()) {
    const panel = panels.get(id) ?? createPanel(id, before);
    showPage(panel, id);
    fitFrame(panel);
    before = panel.element;
  }
  const names = visible.map(id => officialSites.get(id)?.label ?? id);
  viewSummary.textContent = `${names.join(' / ')} ・ ${pages.get(page)} ・ ${sizes[viewport].width} px`;
}

for (const [id, title] of designs) {
  const item = document.createElement('li');
  const button = makeButton('');
  const code = document.createElement('strong');
  const name = document.createElement('span');
  code.textContent = officialSites.get(id)?.label ?? id;
  name.textContent = title;
  button.append(code, name);
  button.className = 'design-option';
  button.setAttribute('aria-label', `${designLabel(id)} ${title}`);
  button.addEventListener('click', () => toggleDesign(id));
  cards.set(id, button);
  item.append(button);
  catalog.append(item);
}

for (const [id, label] of pages) {
  const button = makeButton(label);
  button.setAttribute('aria-pressed', id === page);
  button.addEventListener('click', () => {
    page = id;
    for (const option of pageOptions.children) {
      option.setAttribute('aria-pressed', option === button);
    }
    renderPanels();
  });
  pageOptions.append(button);
}

for (const button of viewportButtons) {
  button.addEventListener('click', () => {
    viewport = button.dataset.viewport;
    for (const option of viewportButtons) {
      option.setAttribute('aria-pressed', option === button);
    }
    renderPanels();
  });
}
viewSelect.addEventListener('change', () => {
  view = viewSelect.value;
  renderPanels();
});

updateSelection();
