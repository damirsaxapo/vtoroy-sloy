const cases = {
  weave: {
    tip: "Снимите разрыв сверху и край плетения снизу, там, где полотно входит в обод.",
    item: "Стул",
  },
  joint: {
    tip: "Снимите шаткий узел снизу и место, где ножка входит в обод. Покажите трещину или зазор рядом с линейкой.",
    item: "Стул",
  },
  fabric: {
    tip: "Снимите всё сиденье и крупно протёртое место. Добавьте боковой профиль подушки, чтобы было видно проседание.",
    item: "Кресло",
  },
  veneer: {
    tip: "Снимите фасад прямо и сбоку при косом свете. Положите линейку у края отслоения, не приподнимая шпон.",
    item: "Комод или буфет",
  },
};
const genericTip =
  "Снимите повреждение прямо и сбоку при хорошем свете. Включите в кадр участок целой поверхности рядом.";
const element = (id) => document.getElementById(id);
const problem = element("problem");
function updateDescriptionRequirement() {
  element("issue").required = problem.value === "other";
  element("issue").setCustomValidity("");
  element("issue-note").textContent = element("issue").required
    ? "опишите повреждение"
    : "по желанию";
}
problem.addEventListener("change", () => {
  element("form-tip").textContent = cases[problem.value]?.tip || genericTip;
  updateDescriptionRequirement();
});
const preset = new URLSearchParams(location.search).get("case");
if (Object.hasOwn(cases, preset)) {
  problem.value = preset;
  element("item").value = cases[preset].item;
}
element("form-tip").textContent = cases[problem.value]?.tip || genericTip;
updateDescriptionRequirement();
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
