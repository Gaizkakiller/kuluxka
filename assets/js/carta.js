const drinkList = document.querySelector(".menu-drink-list");
const menuHeader = document.querySelector(".menu-header");

drinkList.addEventListener("toggle", ({ target }) => {
  if (!target.open) return;

  const summary = target.querySelector("summary");
  if (summary.getBoundingClientRect().top < menuHeader.getBoundingClientRect().bottom) {
    summary.scrollIntoView({ block: "start", behavior: "instant" });
  }
}, true);
