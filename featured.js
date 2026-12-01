const defects = [
  {
    name: "Разошёлся кант",
    image: "fabric-macro.webp",
    alt: "Протёртая оливковая ткань и наполнитель вдоль переднего шва",
    note: "Когда шов расходится, первым делом проверяют ткань с обеих сторон канта. Затем смотрят, держит ли подушка форму.",
    path: "fabric.html",
  },
  {
    name: "Поднялся шпон",
    image: "veneer-macro.webp",
    alt: "Отслоившаяся ореховая облицовка у края нижнего ящика",
    note: "Светлая полоска на нижней кромке выдаёт основание фасада. Здесь мастер проверяет, какую часть родной облицовки можно закрепить обратно.",
    path: "veneer.html",
  },
  {
    name: "Лопнуло плетение",
    image: "chair-detail.webp",
    alt: "Разрыв тростниковых полосок у края сиденья",
    note: "Оборванные полоски видны у переднего края. Для замены полотна важно проверить и деревянный паз по окружности обода.",
    path: "weave.html",
  },
];
let currentDefect = 0;
const byId = (id) => document.getElementById(id);
function moveFeatured(step) {
  currentDefect = (currentDefect + step + defects.length) % defects.length;
  const defect = defects[currentDefect];
  const image = byId("featured-img");
  image.src = "assets/" + defect.image;
  image.alt = defect.alt;
  byId("featured-link").href = byId("featured-read").href = defect.path;
  byId("featured-title").textContent = defect.name;
  byId("featured-note").textContent = defect.note;
  byId("position").textContent =
    String(currentDefect + 1).padStart(2, "0") + " / 03";
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    image.animate(
      [
        { opacity: 0.55, transform: "scale(1.03)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320 },
    );
  }
}
document
  .querySelector(".next")
  .addEventListener("click", () => moveFeatured(1));
document
  .querySelector(".prev")
  .addEventListener("click", () => moveFeatured(-1));
