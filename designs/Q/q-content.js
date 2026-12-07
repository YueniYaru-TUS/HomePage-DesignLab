"use strict";

const news = document.querySelector("#news-preview");

if (news) {
  const controls = news.querySelector(".news-controls");
  const buttons = [...news.querySelectorAll("[data-filter]")];
  const entries = [...news.querySelectorAll("[data-news-category]")];
  const list = news.querySelector(".news-entries");
  const empty = news.querySelector(".news-empty");
  const emptyControl = news.querySelector("#empty-preview");
  const count = news.querySelector("#news-count");
  let category = "all";

  function updateNews() {
    let visible = 0;
    for (const entry of entries) {
      const matches = category === "all" || entry.dataset.newsCategory === category;
      entry.hidden = emptyControl.checked || !matches;
      if (!entry.hidden) visible += 1;
    }
    list.hidden = visible === 0;
    empty.hidden = visible > 0;
    count.textContent = visible + "件";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      emptyControl.checked = false;
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      updateNews();
    });
  }
  emptyControl.addEventListener("change", updateNews);
  controls.hidden = false;
  updateNews();
}

const form = document.querySelector("#inquiry-form");

if (form) {
  const fields = form.querySelector(".inquiry-fields");
  const radios = [...form.querySelectorAll("input[name='category']")];
  const panels = [...form.querySelectorAll("[data-type]")];
  const hint = form.querySelector("#contact-type-hint");
  const review = document.querySelector(".inquiry-review");
  const reviewFields = review.querySelector("#review-fields");
  const reviewHeading = review.querySelector("#review-heading");
  const descriptions = {
    student: "参加や見学のご希望、活動について気になることをお書きください。",
    partner: "開発・DX・AI活用、登壇、学生との交流、共同企画などの概要をお聞かせください。",
    other: "ご相談の内容をメッセージ欄にお書きください。",
  };

  function setCategory() {
    const selected = radios.find(option => option.checked);
    for (const panel of panels) {
      const active = panel.dataset.type === selected?.value;
      panel.hidden = !active;
      panel.disabled = !active;
    }
    hint.textContent = selected ? descriptions[selected.value] : "種類を選ぶと、ご相談に合った項目が表示されます。";
  }

  function fact(label, value) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = value || "未入力";
    row.append(term, detail);
    return row;
  }

  for (const radio of radios) radio.addEventListener("change", setCategory);

  const requested = new URLSearchParams(location.search).get("type");
  const initial = radios.find(option => option.value === requested);
  if (initial) initial.checked = true;
  setCategory();
  fields.disabled = false;

  form.addEventListener("input", event => {
    if (event.target.matches("input[name='name'], textarea")) event.target.setCustomValidity("");
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const field of [form.elements.namedItem("name"), form.elements.namedItem("message")]) {
      if (!field.value.trim()) {
        field.setCustomValidity("この項目を入力してください。");
        field.reportValidity();
        return;
      }
    }

    const input = new FormData(form);
    const selected = radios.find(option => option.checked);
    if (!selected) return;

    const label = selected.closest("label").textContent.trim();
    const rows = [
      fact("お問い合わせの種類", label),
      fact("お名前", input.get("name").trim()),
      fact("メールアドレス", input.get("email").trim()),
    ];
    const active = panels.find(panel => !panel.disabled);
    if (active) {
      const topic = active.querySelector("select");
      rows.push(
        fact(selected.value === "student" ? "学校名・所属" : "所属・団体名", input.get("affiliation").trim()),
        fact("相談内容の分類", topic.value ? topic.selectedOptions[0].textContent : "")
      );
    }
    rows.push(fact("メッセージ", input.get("message").trim()));
    reviewFields.replaceChildren(...rows);
    form.hidden = true;
    review.hidden = false;
    reviewHeading.focus();
  });

  review.querySelector("#edit-inquiry").addEventListener("click", () => {
    review.hidden = true;
    form.hidden = false;
    reviewFields.replaceChildren();
    const selected = radios.find(option => option.checked);
    (selected || radios[0]).focus();
  });
}
