const TJ890_STATE = {
  brand: "TJ890",
  balance: 1000,
  user: null,
  games: [
    { id: "slot-royale", title: "Royal Spin", cost: 50 },
    { id: "fortune-wheel", title: "Fortune Wheel", cost: 25 },
    { id: "card-clash", title: "Card Clash", cost: 100 },
    { id: "lucky-box", title: "Lucky Box", cost: 30 }
  ]
};

const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const loadingText = document.getElementById("loadingText");
const loadingSpinner = document.getElementById("loadingSpinner");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("usernameInput");
const balanceValue = document.getElementById("balanceValue");
const statusMessage = document.getElementById("statusMessage");
const gameGrid = document.getElementById("gameGrid");

function renderBalance() {
  balanceValue.textContent = TJ890_STATE.balance.toLocaleString();
}

function renderGames() {
  gameGrid.innerHTML = TJ890_STATE.games
    .map(
      (game) => `
      <article class="game-card">
        <div>
          <h3>${game.title}</h3>
          <small style="color:#9fb3b0;">এন্ট্রি: ${game.cost}</small>
        </div>
        <button type="button" onclick="playGame('${game.id}')">খেলুন</button>
      </article>
    `
    )
    .join("");
}

function playGame(gameId) {
  const game = TJ890_STATE.games.find((g) => g.id === gameId);
  if (!game) return;

  if (TJ890_STATE.balance < game.cost) {
    statusMessage.textContent = "পর্যাপ্ত ব্যালেন্স নেই।";
    return;
  }

  const multiplier = Math.random() < 0.5 ? 0 : Math.random() < 0.75 ? 1.5 : 2.5;
  const payout = Math.round(game.cost * multiplier);
  TJ890_STATE.balance = TJ890_STATE.balance - game.cost + payout;

  renderBalance();
  statusMessage.textContent = `${game.title}: ${payout > 0 ? `আপনি ${payout} পেয়েছেন` : "এবার কোনো রিটার্ন আসেনি"}।`;
}

// Login স্ক্রিনে দ্বিতীয় ছবি দেখানো ও লোডিং শেষে ফর্ম খোলা
window.addEventListener("DOMContentLoaded", () => {
  renderBalance();
  renderGames();

  setTimeout(() => {
    loadingSpinner.classList.add("hidden");
    loadingText.textContent = "TJ890 অ্যাকাউন্টে লগিন করুন";
    loginForm.classList.remove("hidden");
  }, 1500);
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim() || "Player";
  TJ890_STATE.user = username;

  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  statusMessage.textContent = `স্বাগতম, ${username} — TJ890-এ যুক্ত হয়েছেন।`;
});

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const tab = btn.dataset.tab;
    statusMessage.textContent = `বর্তমান ট্যাব: ${tab.toUpperCase()}`;
  });
});
