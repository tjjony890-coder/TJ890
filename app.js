const splash = document.getElementById("splash-screen");
const authScreen = document.getElementById("auth-screen");
const mainApp = document.getElementById("main-app");
const authForm = document.getElementById("auth-form");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const submitBtn = document.getElementById("submit-btn");
const authMsg = document.getElementById("auth-msg");

let mode = "login";

const GAMES = {
  popular: ["Super Ace", "Fortune Gems", "Queen of Inca 2", "Aviator", "Money Coming", "Boxing King"],
  slots: ["Golden Spin", "Royal 777", "Wild Tiger", "Mega Coins"],
  fish: ["Ocean King", "Shark Hunter", "Deep Gold"],
  live: ["VIP Table", "Dragon Tiger", "Roulette Pro"]
};

function getUsers() {
  return JSON.parse(localStorage.getItem("tj890_users") || "{}");
}
function saveUsers(u) {
  localStorage.setItem("tj890_users", JSON.stringify(u));
}

function renderGames(cat = "popular") {
  const names = { popular: "🔥 জনপ্রিয়", slots: "🎰 স্লটস", fish: "🐟 মাছ ধরা", live: "🃏 লাইভ" };
  document.getElementById("cat-heading").textContent = names[cat] || "🔥 জনপ্রিয়";
  const box = document.getElementById("games-list");
  box.innerHTML = (GAMES[cat] || []).map(name => `
    <div class="game-card" onclick="demoAction('${name}')">
      <div class="game-thumb">${name.slice(0, 2).toUpperCase()}</div>
      <div style="font-size:12px;">${name}</div>
    </div>
  `).join("");
}

function openMain(phone) {
  localStorage.setItem("tj890_session", phone);
  document.getElementById("acc-phone").textContent = phone;
  authScreen.classList.add("hidden");
  mainApp.classList.remove("hidden");
  renderGames("popular");
}

window.demoAction = function(label) {
  alert(`${label} — এটি TJ890.COM ডেমো UI।`);
};

tabLogin.addEventListener("click", () => {
  mode = "login";
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  submitBtn.textContent = "লগিন করুন";
  authMsg.textContent = "";
});

tabRegister.addEventListener("click", () => {
  mode = "register";
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  submitBtn.textContent = "একাউন্ট তৈরি করুন";
  authMsg.textContent = "";
});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("phone").value.trim();
  const pass = document.getElementById("password").value;

  if (!/^01\d{9}$/.test(phone)) {
    authMsg.textContent = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
    return;
  }
  if (pass.length < 6) {
    authMsg.textContent = "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।";
    return;
  }

  const users = getUsers();
  if (mode === "register") {
    if (users[phone]) {
      authMsg.textContent = "এই নম্বর দিয়ে আগেই একাউন্ট আছে। লগিন করুন।";
      return;
    }
    users[phone] = { password: pass };
    saveUsers(users);
    openMain(phone);
  } else {
    if (!users[phone] || users[phone].password !== pass) {
      authMsg.textContent = "নম্বর বা পাসওয়ার্ড ভুল।";
      return;
    }
    openMain(phone);
  }
});

// Forget Password
const modal = document.getElementById("reset-modal");
document.getElementById("forgot-btn").addEventListener("click", () => modal.classList.remove("hidden"));
document.getElementById("reset-close").addEventListener("click", () => modal.classList.add("hidden"));
document.getElementById("reset-save").addEventListener("click", () => {
  const p = document.getElementById("reset-phone").value.trim();
  const np = document.getElementById("reset-pass").value;
  const msg = document.getElementById("reset-msg");
  const users = getUsers();
  if (!users[p]) {
    msg.textContent = "এই নম্বরে কোনো একাউন্ট নেই।";
    return;
  }
  if (np.length < 6) {
    msg.textContent = "নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।";
    return;
  }
  users[p].password = np;
  saveUsers(users);
  msg.textContent = "পাসওয়ার্ড আপডেট হয়েছে!";
});

// ট্যাব ও ক্যাটাগরি
document.querySelectorAll(".nav-btn[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn[data-view]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const view = btn.dataset.view;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${view}`).classList.add("active");
  });
});

document.querySelectorAll(".cat").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGames(btn.dataset.cat);
  });
});

document.querySelectorAll(".q-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector('.nav-btn[data-view="account"]').click();
  });
});

document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("tj890_session");
  mainApp.classList.add("hidden");
  authScreen.classList.remove("hidden");
});

document.getElementById("share-btn").addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({ title: "TJ890.COM", url: location.href });
  } else {
    alert("লিংক: " + location.href);
  }
});

// স্প্ল্যাশ শেষে চেক
setTimeout(() => {
  splash.classList.add("hidden");
  const session = localStorage.getItem("tj890_session");
  if (session) {
    openMain(session);
  } else {
    authScreen.classList.remove("hidden");
  }
}, 1200);
