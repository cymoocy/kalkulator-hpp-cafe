const counterButton = document.querySelector("#counterButton");
const counter = document.querySelector("#counter");
const themeButton = document.querySelector("#themeButton");

let count = 0;

counterButton.addEventListener("click", () => {
  count += 1;
  counter.textContent = count;
});

themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "Mode terang" : "Mode gelap";
});
