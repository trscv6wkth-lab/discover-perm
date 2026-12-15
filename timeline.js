const dates = all("#years button");
dates.forEach(
  (b, i) =>
    (b.onclick = () => {
      selectButton(dates, i);
      const [y, title, story, src, caption] = yearsData[i];
      $("#event").innerHTML =
        '<div class="split"><div><small>' +
        y +
        "</small><h3>" +
        title +
        "</h3><p>" +
        story +
        '</p></div><div><img src="' +
        src +
        '" alt="' +
        caption +
        '"><p>' +
        caption +
        "</p></div></div>";
    }),
);
dates[0].click();
