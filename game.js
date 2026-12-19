const TJ890_APP = {
  brand: "TJ890",
  balance: 1000,
  jackpot: 48291530,
  user: "Guest",
  category: "all",
  currentGame: null,
  history: [],
  games: [
    { id: "aviator", title: "Aviator", provider: "JILI", category: "crash", cost: 50, players: "1.4K", bg: "linear-gradient(135deg, #5d1d42, #0d2220)" },
    { id: "crazy-time", title: "Crazy Time", provider: "Evolution", category: "live", cost: 100, players: "1.2K", bg: "linear-gradient(135deg, #694112, #0d2220)" },
    { id: "super-ace", title: "Super Ace", provider: "JILI", category: "slots", cost: 25, players: "4.1K", bg: "linear-gradient(135deg, #135c47, #0d2220)" },
    { id: "cricket-live", title: "Cricket Live", provider: "SPORTS", category: "sports", cost: 50, players: "1.3K", bg: "linear-gradient(135deg, #144361, #0d2220)" },
    { id: "gates-olympus", title: "Gates of Olympus", provider: "Pragmatic", category: "slots", cost: 40, players: "2.3K", bg: "linear-gradient(135deg, #3e286b, #0d2220)" },
    { id: "ocean-king", title: "Ocean King", provider: "FISHING", category: "fishing", cost: 30, players: "980", bg: "linear-gradient(135deg, #0e4e66, #0d2220)" }
  ]
};

const el = {
  loginScreen: document.getElementById("loginScreen"),
  appShell: document.getElementById("appShell"),
  loadingText: document.getElementById("loadingText"),
  loadingSpinner: document.getElementById("loadingSpinner"),
  loginForm: document.getElementById("loginForm"),
  usernameInput: document.getElementById("usernameInput"),
  userBadge: document.getElementById("userBadge"),
  balanceValue: document.getElementById("balanceValue"),
  jackpotAmount: document.getElementById("jackpotAmount"),
  statusMessage: document.getElementById("statusMessage"),
  gameGrid: document.getElementById("gameGrid"),
  gameCount: document.getElementById("gameCount"),
  historyList: document.getElementById("historyList"),
  depositBtn: document.getElementById("depositBtn"),
  gameModal: document.getElementById("gameModal"),
  modalGameTitle: document.getElementById("modalGameTitle"),
  modalGameMeta: document.getElementById("modalGameMeta"),
  stageScreen: document.getElementById("stageScreen"),
  multiplierReadout: document.getElementById("multiplierReadout"),
  gameResultText: document.getElementById("gameResultText"),
  spinRoundBtn: document.getElementById("spinRoundBtn"),
  closeGameBtn: document.getElementById("closeGameBtn"),
  backLobbyBtn: document.getElementById("backLobbyBtn")
};

function formatMoney(num) {
  return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function renderBalance() {
  el.balanceValue.textContent = formatMoney(TJ890_APP.balance);
}

function renderHistory() {
  if (!TJ890_APP.history.length) {
    el.historyList.innerHTML = "<li>এখনও কোনো রাউন্ড খেলা হয়নি।</li>";
    return;
  }
  el.historyList.innerHTML = TJ890_APP.history
    .slice(0, 5)
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function renderGames() {
  const list =
    TJ890_APP.category === "all"
      ? TJ890_APP.games
      : TJ890_APP.games.filter((g) => g.category === TJ890_APP.category);

  el.gameCount.textContent = `${list.length} টি`;
  el.gameGrid.innerHTML = list
    .map(
      (game) => `
      <article class="game-card" onclick="openGameRoom('${game.id}')">
        <div class="game-thumb" style="background:${game.bg};">
          <span class="provider-chip">${game.provider}</span>
          <div class="thumb-name">${game.title}</div>
        </div>
        <div class="game-footer">
          <div>
            <strong>${game.title}</strong>
            <small>${game.players} • ৳${game.cost}</small>
          </div>
          <button type="button" class="enter-btn">ENTER</button>
        </div>
      </article>
    `
    )
    .join("");
}

function openGameRoom(gameId) {
  const game = TJ890_APP.games.find((g) => g.id === gameId);
  if (!game) return;

  TJ890_APP.currentGame = game;
  el.modalGameTitle.textContent = game.title;
  el.modalGameMeta.textContent = `${game.provider} • এন্ট্রি ৳${game.cost}`;
  el.multiplierReadout.textContent = "1.00x";
  el.gameResultText.textContent = "রাউন্ড শুরু করতে নিচের বাটনে চাপুন";
  el.stageScreen.style.background = game.bg;
  el.gameModal.classList.remove("hidden");
}

function closeGameRoom() {
  el.gameModal.classList.add("hidden");
  TJ890_APP.currentGame = null;
}

el.spinRoundBtn.addEventListener("click", () => {
  const game = TJ890_APP.currentGame;
  if (!game) return;

  if (TJ890_APP.balance < game.cost) {
    el.gameResultText.textContent = "ব্যালেন্স কম! লবিতে ফিরে + Deposit করুন।";
    return;
  }

  el.spinRoundBtn.disabled = true;
  let ticks = 0;
  const anim = setInterval(() => {
    ticks += 1;
    el.multiplierReadout.textContent = `${(Math.random() * 2.8 + 0.5).toFixed(2)}x`;
    if (ticks >= 8) {
      clearInterval(anim);
      const pool = [0, 0, 1.2, 1.5, 2.0, 2.5];
      const mult = pool[Math.floor(Math.random() * pool.length)];
      const payout = Math.round(game.cost * mult);

      TJ890_APP.balance = TJ890_APP.balance - game.cost + payout;
      renderBalance();

      el.multiplierReadout.textContent = `${mult.toFixed(2)}x`;
      const summary =
        payout > 0
          ? `${game.title}: +৳${payout} (${mult}x)`
          : `${game.title}: -৳${game.cost} (0x)`;

      el.gameResultText.textContent =
        payout > 0 ? `দারুণ! আপনি ৳${payout} জিতেছেন।` : "এই রাউন্ডে রিটার্ন আসেনি।";
      el.statusMessage.textContent = summary;
      TJ890_APP.history.unshift(summary);
      renderHistory();
      el.spinRoundBtn.disabled = false;
    }
  }, 90);
});

el.closeGameBtn.addEventListener("click", closeGameRoom);
el.backLobbyBtn.addEventListener("click", closeGameRoom);

el.depositBtn.addEventListener("click", () => {
  TJ890_APP.balance += 500;
  renderBalance();
  el.statusMessage.textContent = "ডেমো ব্যালেন্সে ৳500.00 যোগ হয়েছে।";
});

document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    TJ890_APP.category = btn.dataset.cat;
    renderGames();
  });
});

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    el.statusMessage.textContent = `বর্তমান ট্যাব: ${btn.textContent}`;
  });
});

el.loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = el.usernameInput.value.trim() || "Player";
  TJ890_APP.user = name;
  el.userBadge.textContent = name;
  el.loginScreen.classList.add("hidden");
  el.appShell.classList.remove("hidden");
  el.statusMessage.textContent = `স্বাগতম, ${name}! যেকোনো গেমে ক্লিক করে ভেতরে যান।`;
});

window.addEventListener("DOMContentLoaded", () => {
  renderBalance();
  renderGames();
  renderHistory();

  setTimeout(() => {
    el.loadingSpinner.classList.add("hidden");
    el.loadingText.textContent = "TJ890 অ্যাকাউন্টে লগিন করুন";
    el.loginForm.classList.remove("hidden");
  }, 1100);

  setInterval(() => {
    TJ890_APP.jackpot += Math.floor(Math.random() * 140) + 20;
    el.jackpotAmount.textContent = `৳ ${TJ890_APP.jackpot.toLocaleString("en-US")}.00`;
  }, 2000);
});
