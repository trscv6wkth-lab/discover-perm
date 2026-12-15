let position = 0,
  queue = [];
all(".slidecontrols button").forEach(
  (button, j) =>
    (button.onclick = () => {
      position = (position + (j ? 1 : -1) + slides.length) % slides.length;
      const [src, caption] = slides[position],
        vista = $(".vista");
      vista.src = src;
      vista.alt = caption;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        vista.animate(
          [
            { opacity: 0.3, transform: "scale(1.04)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 650 },
        );
      $("#caption").textContent = caption;
      $("#num").textContent = "0" + (position + 1);
      $(".track i").style.width = (position + 1) * 25 + "%";
    }),
);
$("#another").onclick = () => {
  if (!queue.length) queue = facts.filter((x) => x !== $("#fact").textContent);
  $("#fact").textContent = queue.splice(
    Math.floor(Math.random() * queue.length),
    1,
  )[0];
};
