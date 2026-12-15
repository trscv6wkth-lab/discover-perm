const cats = all("#categories button"),
  pictures = all("[data-cat]"),
  viewer = $("dialog");
let group = pictures,
  index = 0;
cats.forEach(
  (b, i) =>
    (b.onclick = () => {
      selectButton(cats, i);
      pictures.forEach(
        (pic) => (pic.hidden = !!i && pic.dataset.cat !== b.textContent),
      );
      group = pictures.filter((pic) => !pic.hidden);
    }),
);
cats[0].click();
function display(n) {
  index = (n + group.length) % group.length;
  const image = group[index].querySelector("img");
  $("dialog img").src = image.src;
  $("dialog img").alt = image.alt;
  $("dialog span").textContent =
    image.alt + " · " + (index + 1) + " / " + group.length;
}
pictures.forEach(
  (p) =>
    (p.onclick = () => {
      display(group.indexOf(p));
      viewer.showModal();
    }),
);
const [closeView, prev, next] = all("dialog button");
closeView.onclick = () => viewer.close();
prev.onclick = () => display(index - 1);
next.onclick = () => display(index + 1);
viewer.onkeydown = (e) => {
  if (e.key === "ArrowLeft") prev.click();
  if (e.key === "ArrowRight") next.click();
};
let startX;
viewer.ontouchstart = (e) => (startX = e.touches[0].clientX);
viewer.ontouchend = (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 60) display(index - Math.sign(diff));
};
