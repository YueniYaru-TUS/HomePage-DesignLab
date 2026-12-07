'use strict';

const form = document.getElementById('contact-form');
const fields = form.querySelector('.contact-form-fields');
const categories = [...form.querySelectorAll('[name="category"]')];
const groups = [...form.querySelectorAll('[data-contact-category]')];
const textFields = [...form.querySelectorAll('input:not([type="radio"]), textarea')];
const hint = document.getElementById('contact-type-hint');
const typeError = document.getElementById('contact-type-error');
const result = document.getElementById('contact-result');
const confirmation = document.getElementById('contact-confirmation');
const confirmationValues = document.getElementById('confirmation-values');
const confirmationButton = form.querySelector('button[type="submit"]');
const descriptions = {
  student: '参加や見学のご希望、活動について気になることなど、お気軽にご相談ください。',
  partner: '開発・DX・AI活用のご相談、交流・登壇・共同企画など、ご相談の概要をお聞かせください。',
  other: '上の種類に当てはまらないご相談は、メッセージ欄に内容をご記入ください。',
};

function updateCategory() {
  const category = categories.find((item) => item.checked)?.value;
  for (const group of groups) {
    const visible = group.dataset.contactCategory === category;
    group.hidden = !visible;
    group.disabled = !visible;
  }
  hint.textContent = descriptions[category] ?? '種類を選ぶと、ご相談に合った項目が表示されます。';
  typeError.textContent = '';
  categories.forEach((item) => item.removeAttribute('aria-invalid'));
  result.textContent = '';
}

function validate(field) {
  let message = '';
  if (field.required && !field.value.trim()) message = 'この項目を入力してください。';
  else if (field.validity.typeMismatch) message = 'メールアドレスの形式をご確認ください。';
  document.getElementById(`${field.id}-error`).textContent = message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !message;
}

function confirmationRow(label, value) {
  const row = document.createElement('div');
  const term = document.createElement('dt');
  const description = document.createElement('dd');
  term.textContent = label;
  description.textContent = value.trim() || '未入力';
  row.append(term, description);
  return row;
}

for (const item of categories) item.addEventListener('change', updateCategory);
form.addEventListener('input', (event) => {
  result.textContent = '';
  if (textFields.includes(event.target) && event.target.hasAttribute('aria-invalid')) validate(event.target);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const category = categories.find((item) => item.checked);
  const invalid = [];
  if (!category) {
    typeError.textContent = 'お問い合わせの種類を選んでください。';
    categories.forEach((item) => item.setAttribute('aria-invalid', 'true'));
    invalid.push(categories[0]);
  }
  for (const field of textFields) {
    if (field.willValidate && !validate(field)) invalid.push(field);
  }
  if (invalid.length) {
    result.textContent = '入力内容に確認が必要な項目があります。';
    invalid[0].focus();
    return;
  }

  const rows = [confirmationRow('お問い合わせの種類', category.labels[0].textContent)];
  for (const field of form.querySelectorAll('input:not([type="radio"]), textarea, select')) {
    if (field.matches(':disabled')) continue;
    const label = field.labels[0].textContent.replace(/\s+(必須|任意)\s*$/, '');
    const value = field instanceof HTMLSelectElement ? (field.value ? field.selectedOptions[0].textContent : '') : field.value;
    rows.push(confirmationRow(label, value));
  }
  confirmationValues.replaceChildren(...rows);
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
  confirmation.scrollIntoView({ block: 'start' });
});

document.getElementById('contact-edit').addEventListener('click', () => {
  confirmation.hidden = true;
  confirmationValues.replaceChildren();
  form.hidden = false;
  confirmationButton.focus();
});

const requested = new URLSearchParams(location.search).get('type');
categories.forEach((item) => { item.checked = item.value === requested; });
updateCategory();
fields.disabled = false;
