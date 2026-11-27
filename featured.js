const element = (id) => document.getElementById(id);
const featuredPieces = [
  {
    name: "Кресло с подлокотниками",
    image: "hero.webp",
    alt: "Дубовое кресло с оливковой обивкой",
    path: "fabric.html",
  },
  {
    name: "Комод из ореха",
    image: "sideboard.webp",
    alt: "Ореховый комод с восстановленным шпоном",
    path: "veneer.html",
  },
  {
    name: "Венский стул",
    image: "chair.webp",
    alt: "Венский стул с плетёным сиденьем",
    path: "weave.html",
  },
];
let featured = 0;
function moveFeatured(step) {
  featured = (featured + step + featuredPieces.length) % featuredPieces.length;
  const piece = featuredPieces[featured];
  const image = element("featured-img");
  image.src = "assets/" + piece.image;
  image.alt = piece.alt;
  element("featured-link").href = piece.path;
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
