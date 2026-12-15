const groups = [
  "Архитектура",
  "Музеи",
  "Городские достопримечательности",
  "Природные объекты",
];
const locations = [
  [0, 58.0146, 56.228, "Соборная мечеть", "Минарет на Осинской", "places#p4"],
  [
    0,
    58.0162,
    56.2336,
    "Преображенский собор",
    "Колокольня на высоком берегу",
    "places#p5",
  ],
  [0, 58.0159, 56.2575, "Дом Грибушина", "Купеческий особняк", "places#p6"],
  [1, 58.0187, 56.2496, "Дом Мешкова", "История Прикамья", "culture#c3"],
  [
    1,
    58.0068,
    56.286,
    "PERMM",
    "Выставки современного искусства",
    "culture#c2",
  ],
  [
    2,
    58.00986,
    56.23958,
    "Пермяк — солёные уши",
    "Бронзовая рамка и фотограф",
    "places#p2",
  ],
  [
    2,
    58.0203,
    56.2502,
    "Счастье не за горами",
    "Красные буквы на набережной",
    "places#p1",
  ],
  [
    2,
    58.0104,
    56.224,
    "Эспланада",
    "Площадка городских праздников",
    "places#p8",
  ],
  [3, 58.654, 57.574, "Усьвинские столбы", "Известняковые скалы", "nature#n2"],
  [3, 58.721, 57.634, "Каменный город", "Лабиринт из песчаника", "nature#n3"],
  [3, 60.405, 57.018, "Ветлан", "Скала над Вишерой", "nature#n5"],
  [3, 57.44, 57.005, "Ледяная пещера", "Экскурсии приостановлены", "nature#n7"],
];
const map = L.map("map", { scrollWheelZoom: false }),
  markers = L.featureGroup().addTo(map);
const baseMap = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);
const fallback = L.layerGroup().addTo(map);
const notice = document.createElement("p");
notice.textContent =
  "Схема ориентиров • точки приблизительные. Для навигации откройте Яндекс Карты.";
$("#map").after(notice);
L.control.scale({ imperial: false }).addTo(map);
function schematic() {
  fallback.clearLayers();
  if (notice.hidden) return;
  const regional = map.getZoom() < 10;
  const towns = regional
    ? [
        [58.01, 56.24, "Пермь"],
        [59.41, 56.8, "Березники"],
        [58.3, 57.82, "Чусовой"],
        [59.65, 56.77, "Соликамск"],
      ]
    : [
        [58.012, 56.24, "ПЕРМЬ"],
        [58.021, 56.23, "КАМА"],
      ];
  towns.forEach(([lat, lon, t]) =>
    L.marker([lat, lon], {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({ className: "geolabel", html: t, iconSize: [82, 16] }),
    }).addTo(fallback),
  );
  if (!regional && map.getZoom() < 16)
    L.polyline(
      [
        [57.985, 56.144],
        [58.002, 56.184],
        [58.012, 56.202],
        [58.019, 56.221],
        [58.022, 56.24],
        [58.029, 56.267],
        [58.038, 56.288],
        [58.06, 56.3],
      ],
      {
        weight: Math.max(3, 12 * 2 ** (map.getZoom() - 12)),
        color: "#98c4d2",
        interactive: false,
      },
    ).addTo(fallback);
}
baseMap.on("tileload", () => {
  notice.hidden = true;
  fallback.clearLayers();
});
baseMap.on("tileerror", () => {
  if (!document.querySelector(".leaflet-tile-loaded")) {
    notice.hidden = false;
    schematic();
  }
});
map.on("zoomend", schematic);
$("#layers").innerHTML = groups
  .map((s) => "<button>" + s + "</button>")
  .join("");
const layers = all("#layers button");
layers.forEach(
  (b, i) =>
    (b.onclick = () => {
      selectButton(layers, i);
      markers.clearLayers();
      $("#pins").replaceChildren();
      locations
        .filter((row) => row[0] === i)
        .forEach(([, lat, lon, t, d, href], j) => {
          const marker = L.marker([lat, lon], {
            title: t,
            alt: t,
            icon: L.divIcon({
              className: "marker",
              html: String(j + 1),
              iconSize: [22, 22],
            }),
          }).addTo(markers);
          marker.bindPopup(
            "<strong>" +
              t +
              "</strong><p>" +
              d +
              '</p><a href="' +
              href.replace("#", ".html#") +
              '">Подробнее →</a>',
          );
          const choice = document.createElement("button");
          choice.textContent = j + 1 + ". " + t;
          choice.onclick = () => {
            map.setView(marker.getLatLng(), i === 3 ? 10 : 16, {
              animate: false,
            });
            marker.openPopup();
          };
          $("#pins").append(choice);
        });
      map.fitBounds(markers.getBounds(), {
        padding: [35, 35],
        maxZoom: 15,
        animate: false,
      });
    }),
);
layers[2].click();
schematic();
