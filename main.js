const $ = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const menu = $("#menu"),
  toggle = $("#toggle");
function showMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => showMenu(menu.hidden);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") showMenu(false);
});
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) showMenu(false);
});
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((items) =>
    items.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add("seen");
        observer.unobserve(item.target);
      }
    }),
  );
  all(".reveal").forEach((section) => observer.observe(section));
}
function selectButton(buttons, selected) {
  buttons.forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === selected)),
  );
}
