const scoreEl = document.getElementById("score");
const tapBtn = document.getElementById("tapBtn");
const resetBtn = document.getElementById("resetBtn");

const STORAGE_KEY = "tj890_points";
let score = Number(localStorage.getItem(STORAGE_KEY) || 0);
scoreEl.textContent = score;

tapBtn.addEventListener("click", () => {
  score += 10;
  localStorage.setItem(STORAGE_KEY, String(score));
  scoreEl.textContent = score;
});

resetBtn.addEventListener("click", () => {
  score = 0;
  localStorage.setItem(STORAGE_KEY, "0");
  scoreEl.textContent = score;
});
