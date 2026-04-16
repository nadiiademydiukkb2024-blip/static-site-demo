document.addEventListener("DOMContentLoaded", () => {
  // 1. Інфо про браузер (Завдання 1)
  localStorage.setItem("userBrowserInfo", navigator.userAgent);
  const footerInfo = document.getElementById("browser-info");
  if (footerInfo)
    footerInfo.innerText =
      "Дані системи (LocalStorage): " + localStorage.getItem("userBrowserInfo");

  // 2. Запит за варіантом 8 (Завдання 2)
  const url = `https://jsonplaceholder.typicode.com/posts/8/comments`;
  fetch(url)
    .then((response) => response.json())
    .then((comments) => {
      const container = document.getElementById("comments-container");
      container.innerHTML = "";
      comments.forEach((comment) => {
        const div = document.createElement("div");
        div.classList.add("comment-box");
        div.innerHTML = `<strong>${comment.email}</strong><p>${comment.body}</p>`;
        container.appendChild(div);
      });
    });

  // 3. Модальне вікно (через 15 секунд) (Завдання 3)
  const modal = document.getElementById("feedback-modal");
  const closeBtn = document.getElementById("close-modal");

  setTimeout(() => {
    if (modal) modal.style.display = "block";
  }, 15000); // 15 секунд

  if (closeBtn) {
    closeBtn.onclick = () => (modal.style.display = "none");
  }

  // 4. Нічна тема (Завдання 4)
  const themeBtn = document.getElementById("theme-toggle");
  const currentHour = new Date().getHours();

  // Автоматично (21:00 - 07:00)
  if (currentHour >= 21 || currentHour < 7) {
    document.body.classList.add("dark-mode");
  }

  // Ручне перемикання
  if (themeBtn) {
    themeBtn.onclick = () => document.body.classList.toggle("dark-mode");
  }
});
