const STORAGE_KEYS = {
  points: "hub_points_v1",
  customGames: "hub_custom_games_v1",
};

const DEFAULT_GAMES = [
  { id: "speed-tap", title: "স্পিড ট্যাপ", category: "tap", badge: "১০ সেকেন্ড", status: "ready", type: "internal" },
  { id: "emoji-spin", title: "ইমোজি স্পিন", category: "arcade", badge: "আসছে", status: "coming_soon", type: "internal" },
  { id: "memory-match", title: "মেমরি ম্যাচ", category: "arcade", badge: "আসছে", status: "coming_soon", type: "internal" },
];

function getAllGames() {
  const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.customGames) || "[]");
  return [...DEFAULT_GAMES, ...custom];
}

function addCustomGame(title, category, url) {
  const cleanTitle = (title || "").trim();
  const cleanUrl = (url || "").trim();
  if (!cleanTitle || !/^https:\/\//i.test(cleanUrl)) {
    return { ok: false, message: "নাম ও বৈধ HTTPS লিংক দিন" };
  }

  const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.customGames) || "[]");
  const item = {
    id: "custom-" + Date.now(),
    title: cleanTitle,
    category: category === "tap" ? "tap" : "arcade",
    badge: "কাস্টম",
    status: "ready",
    type: "webview",
    url: cleanUrl,
    isCustom: true,
  };

  localStorage.setItem(STORAGE_KEYS.customGames, JSON.stringify([item, ...custom]));
  return { ok: true, item };
}

function resetPointsOnly() {
  localStorage.setItem(STORAGE_KEYS.points, JSON.stringify({ score: 0, best: 0 }));
}
