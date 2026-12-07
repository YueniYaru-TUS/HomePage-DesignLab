(() => {
  const form = document.querySelector('#contact-form');
  const fields = document.querySelector('#contact-form-fields');
  const confirmation = document.querySelector('#contact-confirmation');
  const confirmationValues = document.querySelector('#contact-confirmation-values');
  const reviewHeading = document.querySelector('#contact-confirmation-title');
  const formHeading = document.querySelector('#contact-preview-title');
  const categories = [...form.querySelectorAll('input[name="category"]')];
  const categoryFields = [...form.querySelectorAll('[data-contact-category]')];
  const requiredText = [...form.querySelectorAll('input[type="text"][required], textarea[required]')];

  function syncCategory() {
    const selected = categories.find(radio => radio.checked);
    for (const fields of categoryFields) {
      fields.hidden = fields.dataset.contactCategory !== selected?.value;
      fields.disabled = fields.hidden;
    }
  }

  function showFields() {
    confirmationValues.replaceChildren();
    confirmation.hidden = true;
    form.hidden = false;
  }

  function updateTextValidity(field) {
    const missingText = field.value && !field.value.trim();
    field.setCustomValidity(missingText ? '文字を入力してください。' : '');
  }

  function addRow(label, value) {
    const row = document.createElement('div');
    const name = document.createElement('dt');
    const text = document.createElement('dd');
    name.textContent = label;
    text.textContent = value || '未入力';
    row.append(name, text);
    confirmationValues.append(row);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    requiredText.forEach(updateTextValidity);
    if (!form.reportValidity()) return;

    const selected = categories.find(radio => radio.checked);
    confirmationValues.replaceChildren();
    addRow('お問い合わせの種類', selected.labels[0].textContent.trim());
    for (const field of form.querySelectorAll('.contact-field :is(input,textarea,select):enabled')) {
      const label = field.labels[0].firstChild.textContent.trim();
      const value = field.tagName === 'SELECT' && field.value
        ? field.selectedOptions[0].textContent
        : field.value.trim();
      addRow(label, value);
    }
    form.hidden = true;
    confirmation.hidden = false;
    reviewHeading.focus();
  });

  document.querySelector('#contact-edit').addEventListener('click', () => {
    showFields();
    formHeading.focus();
  });
  requiredText.forEach(field => field.addEventListener('input', () => updateTextValidity(field)));
  categories.forEach(radio => radio.addEventListener('change', syncCategory));

  document.querySelectorAll('[data-contact-select]').forEach(link => link.addEventListener('click', () => {
    const choice = categories.find(radio => radio.value === link.dataset.contactSelect);
    if (choice) choice.checked = true;
    showFields();
    syncCategory();
  }));

  fields.disabled = false;
  syncCategory();
})();
