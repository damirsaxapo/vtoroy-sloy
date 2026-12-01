const menu = document.querySelector(".mobile-nav");
document.addEventListener("click", (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

if (document.body.dataset.page === "index") {
  const destinations = {
    collection: "projects.html",
    compare: "weave.html",
    approach: "projects.html#estimates",
    brief: "estimate.html",
  };
  const fragment = location.hash.slice(1);
  if (Object.hasOwn(destinations, fragment))
    location.replace(destinations[fragment]);
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
for (const folders of document.querySelectorAll(".folders")) {
  const tablist = folders.querySelector(".folder-tabs");
  const tabs = [...tablist.querySelectorAll("[data-folder]")];
  const panels = [...folders.querySelectorAll(".folder-panel")];
  tablist.setAttribute("role", "tablist");
  function openFolder(index, animate) {
    for (const [i, tab] of tabs.entries()) {
      const selected = index === i;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    }
    if (animate && !reduceMotion.matches) {
      panels[index].animate(
        [
          {
            transform: "perspective(1200px) rotateX(-4deg) translateY(9px)",
            opacity: 0.6,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 350, easing: "cubic-bezier(.16,.7,.25,1)" },
      );
    }
  }
  for (const [i, tab] of tabs.entries()) {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => openFolder(i, true));
    tab.addEventListener("keydown", (event) => {
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      openFolder(next, true);
    });
  }
  openFolder(0, false);
}

const range = document.querySelector("#compare-range");
if (range) {
  const stage = range.closest(".compare-pic");
  range.addEventListener("input", () => {
    stage.style.setProperty("--split", range.value + "%");
    range.setAttribute("aria-valuetext", range.value + "% до реставрации");
  });
  const zoom = document.querySelector(".zoom-detail");
  zoom.addEventListener("click", () => {
    const active = stage.classList.toggle("is-close");
    zoom.setAttribute("aria-pressed", String(active));
    zoom.textContent = active ? "Вернуть общий план" : "Увеличить деталь";
  });
}

const story = document.querySelector(".narrative");
if (story) {
  const chapters = [...story.querySelectorAll(".narr-step")];
  const photos = story.querySelectorAll(".narr-screen img");
  const counter = story.querySelector(".narr-count");
  function selectChapter(index) {
    photos.forEach((photo, i) => photo.classList.toggle("active", i === index));
    counter.textContent = index + 1 + " / " + chapters.length;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) selectChapter(chapters.indexOf(entry.target));
    },
    { rootMargin: "-42% 0px -52% 0px" },
  );
  chapters.forEach((chapter) => observer.observe(chapter));
}
