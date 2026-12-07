(() => {
  const form = document.querySelector("#contact-form");
  const fields = document.querySelector("#preview-fields");
  const categories = Array.from(form.querySelectorAll('[name="category"]'));
  const extras = Array.from(form.querySelectorAll("[data-route]"));
  const review = document.querySelector("#contact-review");
  const reviewHeading = document.querySelector("#review-heading");
  const values = document.querySelector("#contact-review-values");
  const confirmButton = form.querySelector('button[type="submit"]');
  fields.disabled = false;

  function updateInputs() {
    const category = categories.find((input) => input.checked)?.value;
    for (const group of extras) {
      const active = group.dataset.route === category;
      group.hidden = !active;
      group.disabled = !active;
    }
  }

  function appendValue(label, value) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const text = document.createElement("dd");
    term.textContent = label;
    text.textContent = value;
    row.append(term, text);
    values.append(row);
  }

  for (const input of categories) input.addEventListener("change", updateInputs);
  for (const shortcut of document.querySelectorAll("[data-contact-choice]")) {
    shortcut.addEventListener("click", () => {
      const input = categories.find((item) => item.value === shortcut.dataset.contactChoice);
      input.checked = true;
      updateInputs();
      review.hidden = true;
      form.hidden = false;
      requestAnimationFrame(() => input.focus({ preventScroll: true }));
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const category = categories.find((input) => input.checked);
    values.replaceChildren();
    appendValue("お問い合わせの種類", category.labels[0].textContent.trim());
    for (const input of form.querySelectorAll("[data-review-label]:not(:disabled)")) {
      const value =
        input.tagName === "SELECT" && input.value
          ? input.selectedOptions[0].textContent
          : input.value.trim();
      if (value) appendValue(input.dataset.reviewLabel, value);
    }
    form.hidden = true;
    review.hidden = false;
    reviewHeading.focus();
  });
  document.querySelector("#contact-edit").addEventListener("click", () => {
    review.hidden = true;
    form.hidden = false;
    confirmButton.focus();
  });
  updateInputs();
})();
