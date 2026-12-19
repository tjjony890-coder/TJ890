if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

const CUSTOM_GAMES_KEY = "tj890_custom_games_v1";
let currentCategory = "all";

const DEFAULT_GAMES = [
  { id: "speed-tap", title: "স্পিড ট্যাপ", icon: "⚡", cat: "tap", badge: "১০ সেকেন্ড", type: "link", url: "./games/tap-speed/index.html" },
  { id: "emoji-spin", title: "ইমোজি স্পিন", icon: "🎰", cat: "arcade", badge: "আসছে", type: "soon" },
  { id: "memory-match", title: "মেমরি ম্যাচ", icon: "🃏", cat: "arcade", badge: "আসছে", type: "soon" }
];

function syncBestScore() {
  const best = localStorage.getItem("tj890_tap_best") || "0";
  document.getElementById("bestVal").textContent = best;
}

function getCustomGames() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_GAMES_KEY) || "[]"); }
  catch { return []; }
}

function saveCustomGames(list) {
  localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(list));
}

function renderGames() {
  const grid = document.getElementById("gameGrid");
  const allGames = [...DEFAULT_GAMES, ...getCustomGames()];
  const filtered = allGames.filter(g => currentCategory === "all" || g.cat === currentCategory);

  grid.innerHTML = "";

  filtered.forEach(game => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-icon">${game.icon || "🕹️"}</div>
      <div class="game-title">${escapeHtml(game.title)}</div>
      <div class="game-tag">${escapeHtml(game.badge || "গেম")}</div>
    `;

    if (game.isCustom) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "del-btn";
      del.textContent = "✕";
      del.onclick = (e) => {
        e.stopPropagation();
        saveCustomGames(getCustomGames().filter(item => item.id !== game.id));
        renderGames();
      };
      card.appendChild(del);
    }

    card.onclick = () => {
      if (game.type === "link") window.location.href = game.url;
      else if (game.type === "iframe") openGamePlayer(game.title, game.url);
      else alert("শীঘ্রই আসছে!");
    };

    grid.appendChild(card);
  });

  const addCard = document.createElement("div");
  addCard.className = "game-card";
  addCard.innerHTML = `
    <div class="game-icon">➕</div>
    <div class="game-title">নতুন গেম</div>
    <div class="game-tag">কাস্টম</div>
  `;
  addCard.onclick = openAddGameModal;
  grid.appendChild(addCard);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function filterGames(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderGames();
}

const addGameModal = document.getElementById("addGameModal");
const addGameForm = document.getElementById("addGameForm");
const addGameError = document.getElementById("addGameError");
const playerModal = document.getElementById("playerModal");
const gameFrame = document.getElementById("gameFrame");

function openAddGameModal() {
  addGameError.classList.add("hidden");
  addGameForm.reset();
  addGameModal.classList.remove("hidden");
}
function closeAddGameModal() { addGameModal.classList.add("hidden"); }

function openGamePlayer(title, url) {
  if (!/^https:\/\//i.test(url)) return;
  document.getElementById("playerTitle").textContent = title;
  gameFrame.src = url;
  playerModal.classList.remove("hidden");
}
function closeGamePlayer() {
  gameFrame.src = "";
  playerModal.classList.add("hidden");
}

document.getElementById("closeAddModalBtn").onclick = closeAddGameModal;
document.getElementById("cancelAddBtn").onclick = closeAddGameModal;
document.getElementById("closePlayerBtn").onclick = closeGamePlayer;

addGameForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("gameTitleInput").value.trim();
  const cat = document.getElementById("gameCategoryInput").value;
  const url = document.getElementById("gameUrlInput").value.trim();

  if (!title || !/^https:\/\//i.test(url)) {
    addGameError.textContent = "সঠিক নাম ও https:// দিয়ে শুরু হওয়া লিংক দিন।";
    addGameError.classList.remove("hidden");
    return;
  }

  const item = {
    id: "custom-" + Date.now(),
    title,
    icon: "🕹️",
    cat,
    badge: "কাস্টম",
    type: "iframe",
    url,
    isCustom: true
  };

  saveCustomGames([item, ...getCustomGames()]);
  closeAddGameModal();
  renderGames();
});

function shareApp() {
  const url = window.location.href;
  if (navigator.share) navigator.share({ title: "TJ890 গেম হাব", url });
  else if (navigator.clipboard) {
    navigator.clipboard.writeText(url);
    alert("লিংক কপি হয়েছে: " + url);
  }
}

function resetScores() {
  if (confirm("সব গেমের লোকাল স্কোর রিসেট করবেন? (কাস্টম গেম থাকবে)")) {
    localStorage.removeItem("tj890_tap_best");
    syncBestScore();
  }
}

syncBestScore();
renderGames();
