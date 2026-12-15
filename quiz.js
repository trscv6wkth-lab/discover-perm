const quiz = $("#quiz");
let step = 0,
  score = 0;
function question() {
  if (step === questions.length) {
    quiz.innerHTML =
      "<h3>Результат — " +
      score +
      " из " +
      step +
      "</h3><p>" +
      (score > 12
        ? "Вы настоящий знаток Прикамья!"
        : score > 7
          ? "Отличное начало. Загляните в историю города."
          : "Попробуйте ещё раз после прогулки по разделам.") +
      '</p><button class="cta">Пройти ещё раз</button>';
    quiz.querySelector("button").onclick = () => {
      step = score = 0;
      question();
    };
    return;
  }
  const [title, correct, b, c, explanation] = questions[step];
  const options = [b, c];
  options.splice(Math.floor(Math.random() * 3), 0, correct);
  quiz.innerHTML =
    "<b>Вопрос " +
    (step + 1) +
    ' / 15</b><progress max="15" value="' +
    step +
    '"></progress><h3>' +
    title +
    "</h3>" +
    options.map((x) => '<button class="answer">' + x + "</button>").join("") +
    '<p></p><button hidden class="cta">' +
    (step === 14 ? "Итоги" : "Следующий вопрос →") +
    "</button>";
  all(".answer").forEach(
    (button) =>
      (button.onclick = () => {
        const right = button.textContent === correct;
        if (right) score++;
        all(".answer").forEach((a) => {
          a.disabled = true;
          if (a.textContent === correct) a.classList.add("right");
          else if (a === button) a.classList.add("wrong");
        });
        $("#quiz p").textContent =
          (right ? "Верно! " : "Правильный ответ — " + correct + ". ") +
          explanation;
        $("progress").value = ++step;
        $("#quiz .cta").hidden = false;
        $("#quiz .cta").onclick = question;
      }),
  );
}
question();
