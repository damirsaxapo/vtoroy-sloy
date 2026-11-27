const furniture = {
  joint: {
    item: "Стул",
    image: "joint.webp",
    before: "joint-before.webp",
    alt: "Плотное соединение под сиденьем венского стула после ремонта",
    beforeAlt: "Зазор между деревянными деталями под сиденьем стула",
  },
  chair: {
    name: "Венский стул",
    item: "Стул",
    image: "chair.webp",
    before: "chair-before.webp",
    alt: "Венский стул с плетёным сиденьем",
    beforeAlt: "Потёртые ножки и разорванное плетение венского стула",
  },
  armchair: {
    name: "Кресло с подлокотниками",
    item: "Кресло",
    image: "hero.webp",
    before: "hero-before.webp",
    alt: "Дубовое кресло с оливковой обивкой",
    beforeAlt: "То же кресло с протёртой обивкой",
  },
  dresser: {
    name: "Комод из ореха",
    item: "Комод или буфет",
    image: "sideboard.webp",
    before: "sideboard-before.webp",
    alt: "Ореховый комод с восстановленным шпоном",
    beforeAlt: "Тот же комод с повреждённой кромкой шпона",
  },
};
const repairs = {
  weave: {
    subject: "chair",
    title: "Новое плетение для венского стула",
    worn: "Полотно порвалось в середине сиденья и перестало держать натяжение.",
    kept: "Гнутую спинку, обод сиденья и рисунок дерева.",
    fixed:
      "Старое полотно сняли, паз очистили, новую сетку натянули и закрепили в ободе.",
    tip: "Снимите разрыв сверху и край плетения снизу, там, где полотно входит в обод.",
    estimate: "Замена плетения одного сиденья",
    numbers: "от 8 000 ₽ · 4–7 рабочих дней",
  },
  joint: {
    subject: "joint",
    title: "Устойчивость венского стула",
    worn: "Крепление под сиденьем ослабло. Под нагрузкой ножка смещалась относительно обода.",
    kept: "Родные гнутые ножки и спинку. При разборке отметили положение каждой детали.",
    fixed:
      "Разобрали подвижный узел, восстановили посадку и собрали каркас. После сборки проверили опору на ровном полу.",
    tip: "Снимите шаткий узел снизу и место, где ножка входит в обод. Покажите трещину или зазор рядом с линейкой.",
    estimate: "Ремонт одного соединения стула",
    numbers: "от 3 500 ₽ · 2–4 рабочих дня",
  },
  fabric: {
    subject: "armchair",
    title: "Новая обивка любимого кресла",
    worn: "На посадочном месте ткань истончилась, волокна разошлись на сгибе.",
    kept: "Дубовый каркас, подлокотники и пропорции мягких подушек.",
    fixed:
      "Сняли старые чехлы, проверили основание и обтянули подушки плотной тканью оливкового оттенка.",
    tip: "Снимите всё сиденье и крупно протёртое место. Добавьте боковой профиль подушки, чтобы было видно проседание.",
    estimate: "Перетяжка сиденья и спинки",
    numbers: "от 15 000 ₽ · 5–10 рабочих дней",
  },
  veneer: {
    subject: "dresser",
    title: "Целая кромка орехового комода",
    worn: "У края фасада шпон отслоился, местами открылось основание.",
    kept: "Основную облицовку фасадов, направление волокон и латунные ручки.",
    fixed:
      "Закрепили поднятые края и поставили вставку по рисунку древесины. Тон подбирали после пробного выкраса.",
    tip: "Снимите фасад прямо и сбоку при косом свете. Положите линейку у края отслоения, не приподнимая шпон.",
    estimate: "Локальный ремонт кромки шпона",
    numbers: "от 6 000 ₽ · 3–6 рабочих дней",
  },
};
const genericTip =
  "Снимите повреждение прямо и сбоку при хорошем свете. Включите в кадр участок целой поверхности рядом.";
const element = (id) => document.getElementById(id);
const slider = element("compare-range");
const problem = element("problem");
const item = element("item");
let selected = "weave";
function moveBoundary(percent) {
  slider.value = percent;
  slider.parentElement.style.setProperty("--split", percent + "%");
  slider.setAttribute("aria-valuetext", percent + "% до реставрации");
}
function setFormCase(key) {
  problem.value = key;
  item.value = furniture[repairs[key].subject].item;
  element("form-tip").textContent = repairs[key].tip;
  updateDescriptionRequirement();
}
function selectCase(key) {
  selected = key;
  const example = repairs[key];
  const piece = furniture[example.subject];
  for (const button of document.querySelectorAll("[data-symptom]")) {
    button.setAttribute("aria-pressed", String(button.dataset.symptom === key));
  }
  const content = {
    "case-name": example.title,
    "case-worn": example.worn,
    "case-kept": example.kept,
    "case-fixed": example.fixed,
    "case-tip": example.tip,
    "estimate-task": example.estimate,
    "estimate-numbers": example.numbers,
  };
  for (const [id, value] of Object.entries(content))
    element(id).textContent = value;
  element("after-photo").src = "assets/" + piece.image;
  element("after-photo").alt = piece.alt;
  element("before-photo").src = "assets/" + piece.before;
  element("before-photo").alt = piece.beforeAlt;
  element("case-macro").hidden = key !== "weave";
  document.querySelector(".image-note").textContent =
    key === "joint"
      ? "Сдвиньте границу и сравните стык деталей. Слева в соединении виден зазор."
      : "Сдвиньте границу, чтобы рассмотреть повреждение и результат.";
  moveBoundary(48);
}
document.querySelectorAll("[data-symptom]").forEach((button) =>
  button.addEventListener("click", () => {
    selectCase(button.dataset.symptom);
    setFormCase(selected);
  }),
);
slider.addEventListener("input", () => moveBoundary(slider.value));
element("case-brief").addEventListener("click", () => setFormCase(selected));

const featuredPieces = [furniture.armchair, furniture.dresser, furniture.chair];
let featured = 0;
function moveFeatured(step) {
  featured = (featured + step + featuredPieces.length) % featuredPieces.length;
  const piece = featuredPieces[featured];
  const image = element("featured-img");
  image.src = "assets/" + piece.image;
  image.alt = piece.alt;
  element("featured-title").textContent = piece.name;
  element("position").textContent =
    String(featured + 1).padStart(2, "0") + " / 03";
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    image.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 280 });
}
document
  .querySelector(".next")
  .addEventListener("click", () => moveFeatured(1));
document
  .querySelector(".prev")
  .addEventListener("click", () => moveFeatured(-1));
function updateDescriptionRequirement() {
  element("issue").required = problem.value === "other";
  element("issue").setCustomValidity("");
  element("issue-note").textContent = element("issue").required
    ? "опишите повреждение"
    : "по желанию";
}
problem.addEventListener("change", () => {
  element("form-tip").textContent = repairs[problem.value]?.tip || genericTip;
  updateDescriptionRequirement();
});
selectCase(selected);
element("form-tip").textContent = genericTip;

const photos = [];
const picker = element("photos");
const submit = element("save-brief");
const extensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
function renderPhotos() {
  const list = element("photo-list");
  list.replaceChildren();
  for (const photo of photos) {
    const row = document.createElement("div");
    const img = new Image();
    img.src = photo.url;
    img.alt = "";
    const name = document.createElement("span");
    name.textContent = photo.file.name;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Убрать";
    remove.setAttribute("aria-label", "Убрать " + photo.file.name);
    remove.addEventListener("click", () => {
      photos.splice(photos.indexOf(photo), 1);
      URL.revokeObjectURL(photo.url);
      renderPhotos();
      element("file-status").textContent = "Файл убран.";
      picker.focus();
    });
    row.append(img, name, remove);
    list.append(row);
  }
  submit.textContent = photos.length
    ? "Скачать карточку с фото (.zip)"
    : "Скачать карточку (.txt)";
}
picker.addEventListener("change", async () => {
  const files = [...picker.files];
  picker.value = "";
  picker.disabled = submit.disabled = true;
  const messages = [];
  try {
    for (const file of files) {
      if (photos.length >= 4) {
        messages.push(
          "Помещается до четырёх фотографий. Уберите лишнюю, чтобы добавить другую.",
        );
        break;
      }
      if (!extensions[file.type] || file.size > 8 * 1024 * 1024) {
        messages.push(file.name + " — выберите JPG, PNG или WebP до 8 МБ.");
        continue;
      }
      const url = URL.createObjectURL(file);
      const preview = new Image();
      preview.src = url;
      try {
        await preview.decode();
        photos.push({ file, url });
      } catch {
        URL.revokeObjectURL(url);
        messages.push(file.name + " — изображение не открылось.");
      }
    }
  } finally {
    picker.disabled = submit.disabled = false;
    renderPhotos();
    element("file-status").textContent =
      messages.join(" ") || "Добавлено фотографий: " + photos.length + ".";
  }
});
const form = element("brief-form");
const status = form.querySelector(".status");
form.addEventListener("input", () => {
  status.textContent = "";
  element("issue").setCustomValidity("");
});
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const note = element("issue").value.trim();
  if (element("issue").required && !note) {
    element("issue").setCustomValidity("Опишите, что случилось с предметом.");
    element("issue").reportValidity();
    return;
  }
  const attachments = [...photos];
  const lines = [
    "Второй слой — карточка для предварительной оценки",
    "",
    "Предмет: " + item.value,
    "Повреждение: " + problem.selectedOptions[0].textContent,
    "Размеры: " + (element("sizes").value.trim() || "Уточнить"),
    "Комментарий: " + (note || "—"),
    "Приложено фото: " + attachments.length,
  ];
  const description = "\uFEFF" + lines.join("\r\n");
  submit.disabled = picker.disabled = true;
  try {
    let file = new Blob([description], { type: "text/plain;charset=utf-8" });
    let extension = ".txt";
    if (attachments.length) {
      const contents = {
        "Описание.txt": new TextEncoder().encode(description),
      };
      for (const [i, photo] of attachments.entries()) {
        contents["Фото-" + (i + 1) + "." + extensions[photo.file.type]] =
          new Uint8Array(await photo.file.arrayBuffer());
      }
      file = new Blob([fflate.zipSync(contents, { level: 0 })], {
        type: "application/zip",
      });
      extension = ".zip";
    }
    const link = document.createElement("a");
    const url = URL.createObjectURL(file);
    link.href = url;
    link.download = "Второй слой — оценка" + extension;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = "Карточка подготовлена. Её можно передать мастеру.";
  } catch {
    status.textContent =
      "Не удалось подготовить файл. Повторите скачивание или попробуйте фото меньшего размера.";
  } finally {
    submit.disabled = picker.disabled = false;
  }
});
renderPhotos();
