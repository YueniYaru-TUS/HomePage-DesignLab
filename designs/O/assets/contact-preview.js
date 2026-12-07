(() => {
  const form = document.querySelector('#contact-design-form');
  const fields = form.querySelector('.preview-form-fields');
  const radios = [...form.querySelectorAll('input[name="category"]')];
  const panels = [...form.querySelectorAll('[data-contact-category]')];
  const review = document.querySelector('#contact-review');
  const table = review.querySelector('.review-values');
  const name = form.querySelector('#contact-name');
  const email = form.querySelector('#contact-email');
  const message = form.querySelector('#contact-message');

  function syncCategory() {
    const selection = radios.find((radio) => radio.checked);
    for (const panel of panels) {
      const visible = selection?.value === panel.dataset.contactCategory;
      panel.hidden = !visible;
      panel.disabled = !visible;
    }
  }

  function selectCategory(value) {
    const radio = radios.find((item) => item.value === value);
    if (radio) radio.checked = true;
    syncCategory();
  }

  function showInput(focus) {
    form.hidden = false;
    review.hidden = true;
    if (focus) (radios.find((radio) => radio.checked) || radios[0]).focus();
  }

  for (const radio of radios) radio.addEventListener('change', syncCategory);
  selectCategory(new URLSearchParams(location.search).get('type'));
  fields.disabled = false;
  document.querySelectorAll('[data-select-category]').forEach((link) => {
    link.addEventListener('click', () => {
      showInput(false);
      selectCategory(link.dataset.selectCategory);
    });
  });

  for (const field of [name, message]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of [name, message]) {
      field.setCustomValidity(field.value.trim() ? '' : '空白以外の文字を入力してください。');
    }
    if (!form.reportValidity()) return;

    const selection = radios.find((radio) => radio.checked);
    const values = [
      ['お問い合わせの種類', selection.closest('label').querySelector('span').textContent.trim()],
      ['お名前', name.value.trim()],
      ['メールアドレス', email.value.trim()]
    ];
    const panel = panels.find((element) => !element.disabled);
    if (panel) {
      const affiliation = panel.querySelector('input');
      const topic = panel.querySelector('select');
      const label = affiliation.labels[0].firstChild.textContent.trim();
      values.push([label, affiliation.value.trim() || '入力なし']);
      values.push(['相談内容の分類', topic.value ? topic.selectedOptions[0].textContent.trim() : '選択なし']);
    }
    values.push(['メッセージ', message.value.trim()]);

    table.replaceChildren(...values.map(([label, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      row.append(term, description);
      return row;
    }));
    form.hidden = true;
    review.hidden = false;
    review.querySelector('h3').focus();
  });
  review.querySelector('button').addEventListener('click', () => showInput(true));
})();
