function addCustomGame({ title, category, url }) {
  const cleanTitle = title.trim();
  const isValidUrl = /^https:\/\//i.test(url.trim());

  if (!cleanTitle || !isValidUrl) {
    return { ok: false, error: "সঠিক নাম ও HTTPS লিংক দিন" };
  }

  const newGame = {
    id: `custom-${Date.now()}`,
    title: cleanTitle,
    category: category === "tap" ? "tap" : "arcade",
    badge: "কাস্টম",
    status: "ready",
    type: "webview",
    target: url.trim(),
    isCustom: true,
  };

  const existing = JSON.parse(localStorage.getItem("hub_custom_games_v1") || "[]");
  const updated = [newGame, ...existing];
  localStorage.setItem("hub_custom_games_v1", JSON.stringify(updated));
  return { ok: true, game: newGame };
}
