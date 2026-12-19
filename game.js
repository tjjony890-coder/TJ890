const TJ890_STATE = {
  brand: "TJ890",
  balance: 1000,
  jackpot: 48291530,
  user: null,
  activeCategory: "all",
  games: [
    {
      id: "aviator",
      title: "Aviator",
      provider: "JILI",
      category: "crash",
      cost: 50,
      players: "1.4K",
      grad: "linear-gradient(135deg, #4b1d3f, #142b29)"
    },
    {
      id: "crazy-time",
      title: "Crazy Time",
      provider: "Evolution",
      category: "live",
      cost: 100,
      players: "1.2K",
      grad: "linear-gradient(135deg, #5c3a14, #142b29)"
    },
    {
      id: "super-ace",
      title: "Super Ace",
      provider: "JILI",
      category: "slots",
      cost: 25,
      players: "4.1K",
      grad: "linear-gradient(135deg, #165947, #0d1f1d)"
    },
    {
      id: "cricket-live",
      title: "Cricket Live",
      provider: "SPORTS",
      category: "sports",
      cost: 50,
      players: "1.3K",
      grad: "linear-gradient(135deg, #143f5c, #0d1f1d)"
    },
    {
      id: "gates-olympus",
      title: "Gates of Olympus",
      provider: "Pragmatic",
      category: "slots",
      cost: 40,
      players: "2.3K",
      grad: "linear-gradient(135deg, #3c2a63, #112624)"
    },
    {
      id: "ocean-king",
      title: "Ocean King",
      provider: "FISHING",
      category: "fishing",
      cost: 30,
      players: "980",
      grad: "linear-gradient(135deg, #0d4b63, #0b1c1a)"
    }
  ]
};

const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const loadingText = document.getElementById("loadingText");
const loadingSpinner = document.getElementById("loadingSpinner");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("usernameInput");
const balanceValue = document.getElementById("balanceValue");
const jackpotAmount = document.getElementById("jackpotAmount");
const statusMessage = document.getElementById("statusMessage");
const gameGrid = document.getElementById("gameGrid");
const gameCount = document.getElementById("gameCount");
const depositBtn = document.getElementById("depositBtn");

function renderBalance() {
  balanceValue.textContent = TJ890_STATE.balance.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function renderGames() {
  const filtered =
    TJ890_STATE.activeCategory === "all"
      ? TJ890_STATE.games
      : TJ890_STATE.games.filter((g) => g.category === TJ890_STATE.activeCategory);

  gameCount.textContent = `${filtered.length} টি`;

  gameGrid.innerHTML = filtered
    .map(
      (game) => `
      <article class="game-card">
        <div class="game-thumb" style="background:${game.grad};">
          <span class="provider-tag">${game.provider}</span>
          <div class="thumb-title">${game.title}</div>
        </div>
        <div class="game-info">
          <div class="game-meta">
            <strong>${game.title}</strong>
            <small>${game.players} Players • ৳${game.cost}</small>
          </div>
          <button type="button" class="play-btn" onclick="playGame('${game.id}')">PLAY</button>
        </div>
      </article>
    `
    )
    .join("");
}

function playGame(gameId) {
  const game = TJ890_STATE.games.find((g) => g.id === gameId);
  if (!game) return;

  if (TJ890_STATE.balance < game.cost) {
    statusMessage.textContent = "পর্যাপ্ত ব্যালেন্স নেই। + Deposit বাটনে ক্লিক করুন।";
    return;
  }

  const multiplier = Math.random() < 0.45 ? 0 : Math.random() < 0.78 ? 1.5 : 2.5;
  const payout = Math.round(game.cost * multiplier);
  TJ890_STATE.balance = TJ890_STATE.balance - game.cost + payout;

  renderBalance();
  statusMessage.textContent = `${game.title}: ${
    payout > 0 ? `আপনি ৳${payout} পেয়েছেন!` : "এবার কোনো রিটার্ন আসেনি।"
  }`;
}

window.addEventListener("DOMContentLoaded", () => {
  renderBalance();
  renderGames();

  setTimeout(() => {
    loadingSpinner.classList.add("hidden");
    loadingText.textContent = "TJ890 অ্যাকাউন্টে লগিন করুন";
    loginForm.classList.remove("hidden");
  }, 1200);

  setInterval(() => {
    TJ890_STATE.jackpot += Math.floor(Math.random() * 120) + 15;
    jackpotAmount.textContent = `৳ ${TJ890_STATE.jackpot.toLocaleString("en-US")}.00`;
  }, 2000);
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim() || "Player";
  TJ890_STATE.user = username;

  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  statusMessage.textContent = `স্বাগতম, ${username} — TJ890-এ যুক্ত হয়েছেন।`;
});

depositBtn.addEventListener("click", () => {
  TJ890_STATE.balance += 500;
  renderBalance();
  statusMessage.textContent = "ডেমো ব্যালেন্সে ৳500.00 যোগ করা হয়েছে।";
});

document.querySelectorAll(".cat-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    TJ890_STATE.activeCategory = btn.dataset.cat;
    renderGames();
  });
});

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    statusMessage.textContent = `বর্তমান সেকশন: ${btn.textContent}`;
  });
});
