(() => {
  const filter = document.querySelector(".news-filter");
  if (filter) {
    const rows = [...document.querySelectorAll(".news-row")];
    const status = document.querySelector("#news-results");
    const empty = document.querySelector(".news-no-match");
    filter.hidden = false;
    filter.addEventListener("click", event => {
      const choice = event.target.closest("button");
      if (!choice) return;
      const selected = choice.dataset.category;
      filter.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(choice === button)));
      let count = 0;
      rows.forEach(row => {
        row.hidden = selected !== "all" && row.dataset.category !== selected;
        if (!row.hidden) count++;
      });
      status.textContent = count + "件";
      empty.hidden = count !== 0;
    });
  }

  const form = document.querySelector("#preview-form");
  if (!form) return;
  const fields = form.querySelector(".contact-form-fields");
  const types = [...form.querySelectorAll("[name=category]")];
  const extras = [...form.querySelectorAll("[data-contact-category]")];
  const review = document.querySelector(".form-review");
  const values = review.querySelector(".review-values");

  function updateFields() {
    const current = types.find(input => input.checked)?.value;
    extras.forEach(group => {
      group.hidden = group.dataset.contactCategory !== current;
      group.disabled = group.hidden;
    });
  }

  function selectType(type) {
    const selected = types.find(input => input.value === type);
    if (selected) selected.checked = true;
    updateFields();
  }

  function showForm(focus) {
    review.hidden = true;
    form.hidden = false;
    if (focus) form.querySelector("[name=category]:checked")?.focus();
  }

  function addValue(label, value) {
    if (!value) return;
    const line = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    line.append(term, description);
    values.append(line);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const current = types.find(input => input.checked);
    const selectedFields = extras.find(group => !group.disabled);
    const topic = selectedFields?.querySelector("select");
    values.replaceChildren();
    addValue("お問い合わせの種類", current.closest("label").textContent.trim());
    addValue("お名前", form.elements.namedItem("name").value);
    addValue("メールアドレス", form.elements.namedItem("email").value);
    if (selectedFields) {
      addValue(current.value === "student" ? "学校名・所属" : "所属・団体名", selectedFields.querySelector("input").value);
      addValue("相談内容の分類", topic.value ? topic.selectedOptions[0].textContent : "");
    }
    addValue("メッセージ", form.elements.namedItem("message").value);
    form.hidden = true;
    review.hidden = false;
    review.querySelector("h3").focus();
  });
  form.addEventListener("change", event => { if (event.target.name === "category") updateFields(); });
  review.querySelector("[data-contact-back]").addEventListener("click", () => showForm(true));
  document.querySelectorAll("[data-contact-start]").forEach(link => link.addEventListener("click", () => {
    showForm(false);
    selectType(link.dataset.contactStart);
  }));
  selectType(new URLSearchParams(location.search).get("type"));
  fields.disabled = false;
})();

