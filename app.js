const objects = [
  {
    name: "Кресло с подлокотниками",
    label: "Дерево и обивка",
    image: "hero.webp",
    item: "Кресло",
    alt: "Винтажное кресло с деревянными подлокотниками и оливковой обивкой",
    story:
      "У этого кресла выразительный силуэт и тёплый рисунок подлокотников. Новая обивка может подчеркнуть их, если подобрать спокойный оттенок и сохранить толщину подушек.",
    detail:
      "Под тканью стоит проверить наполнитель и основание сиденья. У каркаса — соединения ножек, люфт подлокотников и следы старого клея.",
  },
  {
    name: "Комод из ореха",
    label: "Шпон и отделка",
    image: "sideboard.webp",
    item: "Комод или буфет",
    alt: "Деревянный комод с выразительным рисунком ореха",
    story:
      "Лицо комода — рисунок дерева на фасадах. При восстановлении отделки важно подобрать тон так, чтобы сохранить различия между светлыми и тёмными волокнами.",
    detail:
      "Осмотреть кромки, проверить сцепление шпона и ход ящиков. Перед снятием покрытия мастер делает пробу на малозаметном участке.",
  },
  {
    name: "Венский стул",
    label: "Гнутое дерево и плетение",
    image: "chair.webp",
    item: "Стул",
    alt: "Гнутый деревянный стул с плетёным сиденьем",
    story:
      "Лёгкая линия спинки и плетёное сиденье определяют характер стула. Здесь особенно заметны даже небольшие изменения оттенка и рисунка плетения.",
    detail:
      "Проверить крепёж под сиденьем, состояние обода и натяжение полотна. Важно сохранить геометрию гнутых деталей при сборке.",
  },
];

const cards = document.querySelector("#cases");
const caseDialog = document.querySelector("#case-dialog");
const brief = document.querySelector("#brief");
const heroPhoto = document.querySelector("#featured-img");
let selected = 0;
let featured = 0;

function showCase(index) {
  selected = index;
  const entry = objects[index];
  const photo = document.querySelector("#case-img");
  photo.src = "assets/" + entry.image;
  photo.alt = entry.alt;
  for (const [id, value] of Object.entries({
    "case-name": entry.name,
    "case-kind": entry.label,
    "case-story": entry.story,
    "case-detail": entry.detail,
  })) {
    document.getElementById(id).textContent = value;
  }
  caseDialog.showModal();
  caseDialog.scrollTop = 0;
}
for (const [index, entry] of objects.entries()) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "case-card";
  button.innerHTML =
    '<span class="case-photo"><img loading="lazy" src="assets/' +
    entry.image +
    '" alt="' +
    entry.alt +
    '"></span><span class="case-meta">' +
    entry.label +
    '</span><span class="case-name">' +
    entry.name +
    '</span><span class="case-open">Рассмотреть</span>';
  button.addEventListener("click", () => showCase(index));
  cards.append(button);
}
function move(step) {
  featured = (featured + step + objects.length) % objects.length;
  const target = objects[featured];
  heroPhoto.src = "assets/" + target.image;
  heroPhoto.alt = target.alt;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroPhoto.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 280 });
  }
  document.querySelector("#featured-title").textContent = target.name;
  document.querySelector("#position").textContent =
    String(featured + 1).padStart(2, "0") + " / 03";
}
document.querySelector(".prev").addEventListener("click", () => move(-1));
document.querySelector(".next").addEventListener("click", () => move(1));
function openBrief() {
  brief.querySelector(".status").textContent = "";
  brief.showModal();
  brief.scrollTop = 0;
}
document
  .querySelectorAll("[data-brief]")
  .forEach((button) => button.addEventListener("click", openBrief));
document.querySelector("#case-brief").addEventListener("click", () => {
  caseDialog.close();
  document.querySelector("#item").value = objects[selected].item;
  openBrief();
});
for (const dialog of document.querySelectorAll("dialog")) {
  dialog
    .querySelector(".close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom)
    )
      dialog.close();
  });
}
document.querySelector("#brief-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const issue = document.querySelector("#issue");
  if (!issue.value.trim()) {
    issue.setCustomValidity("Добавьте короткое описание предмета.");
    issue.reportValidity();
    return;
  }
  const lines = [
    "Второй слой — карточка предмета",
    "",
    "Предмет: " + document.querySelector("#item").value,
    "Что требует внимания: " + issue.value.trim(),
    "Хочется сохранить: " +
      (document.querySelector("#keep").value.trim() || "Обсудить с мастером"),
    "",
    "К описанию полезно приложить фото предмета целиком и крупные планы повреждений.",
  ];
  const file = new Blob(["\uFEFF", lines.join("\r\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Второй слой — карточка предмета.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  brief.querySelector(".status").textContent =
    "Описание подготовлено для скачивания.";
});
document
  .querySelector("#issue")
  .addEventListener("input", (event) => event.target.setCustomValidity(""));
document.querySelector("#compare-range").addEventListener("input", (event) => {
  const range = event.target;
  range.parentElement.style.setProperty("--split", range.value + "%");
  range.setAttribute("aria-valuetext", range.value + "% до реставрации");
});
