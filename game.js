const CUSTOM_GAMES_KEY = "hub_custom_games_v1";

const addGameModal = document.getElementById("addGameModal");
const addGameForm = document.getElementById("addGameForm");
const addGameError = document.getElementById("addGameError");
const closeAddModalBtn = document.getElementById("closeAddModalBtn");
const cancelAddBtn = document.getElementById("cancelAddBtn");

const playerModal = document.getElementById("playerModal");
const playerTitle = document.getElementById("playerTitle");
const gameFrame = document.getElementById("gameFrame");
const closePlayerBtn = document.getElementById("closePlayerBtn");

function getCustomGames() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_GAMES_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCustomGames(list) {
  localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(list));
}

function openAddGameModal() {
  addGameError.classList.add("hidden");
  addGameForm.reset();
  addGameModal.classList.remove("hidden");
}

function closeAddGameModal() {
  addGameModal.classList.add("hidden");
}

function openGamePlayer(title, url) {
  if (!/^https:\/\//i.test(url)) return;
  playerTitle.textContent = title;
  gameFrame.src = url;
  playerModal.classList.remove("hidden");
}

function closeGamePlayer() {
  gameFrame.src = "";
  playerModal.classList.add("hidden");
}

function removeCustomGame(id) {
  const updated = getCustomGames().filter((g) => g.id !== id);
  saveCustomGames(updated);
  if (typeof renderGames === "function") renderGames();
}

closeAddModalBtn.addEventListener("click", closeAddGameModal);
cancelAddBtn.addEventListener("click", closeAddGameModal);
closePlayerBtn.addEventListener("click", closeGamePlayer);

addGameForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("gameTitleInput").value.trim();
  const category = document.getElementById("gameCategoryInput").value;
  const url = document.getElementById("gameUrlInput").value.trim();

  if (!title || !/^https:\/\//i.test(url)) {
    addGameError.textContent = "সঠিক নাম এবং https:// দিয়ে শুরু হওয়া লিংক দিন।";
    addGameError.classList.remove("hidden");
    return;
  }

  const newGame = {
    id: "custom-" + Date.now(),
    title,
    category: category === "tap" ? "tap" : "arcade",
    badge: "কাস্টম",
    status: "ready",
    type: "webview",
    url,
    isCustom: true,
  };

  saveCustomGames([newGame, ...getCustomGames()]);
  closeAddGameModal();

  if (typeof renderGames === "function") renderGames();
});
