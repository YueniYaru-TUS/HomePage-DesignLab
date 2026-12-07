'use strict';

const toolbar = document.querySelector('.news-toolbar');
const buttons = [...toolbar.querySelectorAll('button')];
const entries = [...document.querySelectorAll('.news-entry')];
const list = document.querySelector('.news-entries');
const count = document.querySelector('.news-count');
const sampleNote = document.getElementById('sample-note');
const empty = document.getElementById('published-empty');

function setFilter(filter) {
  const published = filter === 'published';
  for (const entry of entries) entry.hidden = filter !== 'all' && filter !== entry.dataset.category;
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  list.hidden = published;
  empty.hidden = !published;
  sampleNote.hidden = published;
  count.textContent = `${entries.filter((entry) => !entry.hidden).length}件`;
}

for (const button of buttons) button.addEventListener('click', () => setFilter(button.dataset.filter));
setFilter('all');
toolbar.hidden = false;
count.hidden = false;
