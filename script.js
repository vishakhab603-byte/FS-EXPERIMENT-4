const text = document.getElementById("text");
const count = document.getElementById("count");
const max = 100;

text.addEventListener("input", () => {
  let len = text.value.length;
  count.textContent = `${len} / ${max} characters`;

  count.classList.toggle("warning", len > 80);
});
