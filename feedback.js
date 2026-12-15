const endpoint = "https://script.google.com/macros/s/AKfycbyiQHxQuwcV4pnEyTatEsSyTXTY-O_BavjQ42XzxSg5imvUBYfKbuKvE2vwt2KSHb-Z/exec";
const form = $("form"),
  statusLine = $("[role=status]"),
  submitButton = $("form button");
let requestId = "",
  pending = false;
if (!endpoint)
  statusLine.textContent =
    "Отправка через почтовое приложение. Подтвердите отправку в нём.";
form.oninput = () => {
  requestId = "";
};
form.onsubmit = async (e) => {
  e.preventDefault();
  if (pending) return;
  const data = new URLSearchParams(new FormData(form));
  const name = data.get("name").trim(),
    message = data.get("message").trim();
  if (
    !name ||
    message.length < 5 ||
    /https?:|www\./i.test(message) ||
    data.get("website")
  ) {
    statusLine.textContent =
      "Введите имя и не менее 5 символов отзыва без ссылок.";
    return;
  }
  if (!endpoint) {
    location.href =
      "mailto:levaleksandrovich2109@gmail.com?subject=PERM&body=" +
      encodeURIComponent(name + " • " + data.get("rating") + "/5\n" + message);
    statusLine.textContent =
      "Завершите отправку в почтовом приложении. Если оно не открылось, воспользуйтесь адресом автора.";
    return;
  }
  requestId = requestId || crypto.randomUUID();
  data.set("id", requestId);
  pending = submitButton.disabled = true;
  const control = new AbortController(),
    timer = setTimeout(() => control.abort(), 25000);
  statusLine.textContent = "Отправляем…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: data,
      signal: control.signal,
    });
    if (!response.ok || (await response.json()).ok !== true) throw Error();
    statusLine.textContent = "Спасибо! Отзыв сохранён.";
    form.reset();
    requestId = "";
  } catch {
    statusLine.textContent =
      "Сохранение не подтверждено. Повторите попытку через несколько секунд или напишите автору.";
  } finally {
    clearTimeout(timer);
    setTimeout(() => (pending = submitButton.disabled = false), 4200);
  }
};
