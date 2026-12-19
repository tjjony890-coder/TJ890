const splash = document.getElementById("splash-screen");
const authScreen = document.getElementById("auth-screen");
const mainApp = document.getElementById("main-app");
const authForm = document.getElementById("auth-form");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const submitBtn = document.getElementById("submit-btn");
const authMsg = document.getElementById("auth-msg");

let mode = "login";
let walletType = "deposit";

const GAMES = {
  popular: ["Super Ace", "Fortune Gems", "Queen of Inca 2", "Aviator", "Money Coming", "Boxing King"],
  slots: ["Golden Spin", "Royal 777", "Wild Tiger", "Mega Coins"],
  fish: ["Ocean King", "Shark Hunter", "Deep Gold"],
  live: ["VIP Table", "Dragon Tiger", "Roulette Pro"]
};

function getUsers() {
  return JSON.parse(localStorage.getItem("tj890_users") || "{}");
}

function saveUsers(users) {
  localStorage.setItem("tj890_users", JSON.stringify(users));
}

function getWalletData(phone) {
  const all = JSON.parse(localStorage.getItem("tj890_wallets") || "{}");
  if (!all[phone]) {
    all[phone] = { balance: 0.26, history: [] };
  }
  return all[phone];
}

function saveWalletData(phone, data) {
  const all = JSON.parse(localStorage.getItem("tj890_wallets") || "{}");
  all[phone] = data;
  localStorage.setItem("tj890_wallets", JSON.stringify(all));
}

function updateBalanceUI(phone) {
  const data = getWalletData(phone);
  document.getElementById("acc-balance").textContent = `৳ ${data.balance.toFixed(2)}`;
}

function renderGames(cat = "popular") {
  const names = {
    popular: "🔥 জনপ্রিয়",
    slots: "🎰 স্লটস",
    fish: "🐟 মাছ ধরা",
    live: "🃏 লাইভ"
  };
  document.getElementById("cat-heading").textContent = names[cat] || "🔥 জনপ্রিয়";
  const box = document.getElementById("games-list");
  box.innerHTML = (GAMES[cat] || []).map((name) => `
    <div class="game-card" onclick="demoAction('${name}')">
      <div class="game-thumb">${name.slice(0, 2).toUpperCase()}</div>
      <div style="font-size:12px;">${name}</div>
    </div>
  `).join("");
}

function switchTab(nextMode) {
  mode = nextMode;
  const isLogin = mode === "login";
  tabLogin.classList.toggle("active", isLogin);
  tabRegister.classList.toggle("active", !isLogin);
  submitBtn.textContent = isLogin ? "লগিন করুন" : "একাউন্ট তৈরি করুন";
  authMsg.textContent = "";
}

function openMain(phone) {
  localStorage.setItem("tj890_session", phone);
  document.getElementById("acc-phone").textContent = phone;
  updateBalanceUI(phone);
  authScreen.classList.add("hidden");
  mainApp.classList.remove("hidden");
  renderGames("popular");
}

window.demoAction = function (label) {
  alert(`${label} — এটি TJ890.COM ডেমো UI।`);
};

tabLogin.addEventListener("click", () => switchTab("login"));
tabRegister.addEventListener("click", () => switchTab("register"));

document.getElementById("top-login").addEventListener("click", () => {
  switchTab("login");
  mainApp.classList.add("hidden");
  authScreen.classList.remove("hidden");
});

document.getElementById("top-register").addEventListener("click", () => {
  switchTab("register");
  mainApp.classList.add("hidden");
  authScreen.classList.remove("hidden");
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

// Forget Password মডাল
const resetModal = document.getElementById("reset-modal");
document.getElementById("forgot-btn").addEventListener("click", () => {
  document.getElementById("reset-msg").textContent = "";
  resetModal.classList.remove("hidden");
});
document.getElementById("reset-close").addEventListener("click", () => resetModal.classList.add("hidden"));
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

// Wallet মডাল (Deposit / Withdraw)
const walletModal = document.getElementById("wallet-modal");
const historyModal = document.getElementById("history-modal");

window.openWallet = function (type) {
  walletType = type;
  document.getElementById("wallet-title").textContent =
    type === "deposit" ? "জমা দিন (Deposit)" : "উত্তোলন (Withdraw)";
  document.getElementById("wallet-submit").textContent =
    type === "deposit" ? "ডিপোজিট কনফার্ম" : "উত্তোলন কনফার্ম";
  document.getElementById("trx-box").style.display =
    type === "deposit" ? "block" : "none";
  document.getElementById("wallet-msg").textContent = "";
  document.getElementById("wallet-amount").value = "";
  document.getElementById("wallet-number").value = "";
  document.getElementById("wallet-trx").value = "";
  walletModal.classList.remove("hidden");
};

window.setAmount = function (val) {
  document.getElementById("wallet-amount").value = val;
};

document.getElementById("wallet-close").addEventListener("click", () => {
  walletModal.classList.add("hidden");
});

document.getElementById("wallet-submit").addEventListener("click", () => {
  const phone = localStorage.getItem("tj890_session");
  if (!phone) return;

  const method = document.getElementById("wallet-method").value;
  const number = document.getElementById("wallet-number").value.trim();
  const amount = parseFloat(document.getElementById("wallet-amount").value);
  const trx = document.getElementById("wallet-trx").value.trim();
  const msg = document.getElementById("wallet-msg");

  if (!/^01\d{9}$/.test(number)) {
    msg.textContent = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
    return;
  }
  if (Number.isNaN(amount) || amount <= 0) {
    msg.textContent = "সঠিক পরিমাণ (৳) লিখুন।";
    return;
  }

  const wallet = getWalletData(phone);

  if (walletType === "deposit") {
    if (!trx) {
      msg.textContent = "ডেমো Transaction ID লিখুন।";
      return;
    }
    wallet.balance += amount;
    wallet.history.unshift({
      type: "deposit",
      method,
      number,
      amount,
      trx,
      date: new Date().toLocaleString("bn-BD")
    });
    saveWalletData(phone, wallet);
    updateBalanceUI(phone);
    msg.textContent = `৳${amount} ডিপোজিট সফল হয়েছে!`;
  } else {
    if (amount > wallet.balance) {
      msg.textContent = "অপর্যাপ্ত ব্যালেন্স!";
      return;
    }
    wallet.balance -= amount;
    wallet.history.unshift({
      type: "withdraw",
      method,
      number,
      amount,
      trx: "WD-" + Date.now().toString().slice(-6),
      date: new Date().toLocaleString("bn-BD")
    });
    saveWalletData(phone, wallet);
    updateBalanceUI(phone);
    msg.textContent = `৳${amount} উত্তোলন রিকোয়েস্ট সম্পন্ন হয়েছে!`;
  }
});

window.openHistory = function () {
  const phone = localStorage.getItem("tj890_session");
  if (!phone) return;
  const wallet = getWalletData(phone);
  const list = document.getElementById("history-list");

  if (!wallet.history.length) {
    list.innerHTML = `<p style="text-align:center;color:#aaa;">কোনো লেনদেন নেই।</p>`;
  } else {
    list.innerHTML = wallet.history.map((item) => `
      <div class="h-item ${item.type}">
        <div>
          <strong>${item.type === "deposit" ? "ডিপোজিট" : "উত্তোলন"} (${item.method})</strong><br/>
          <small>${item.number} • ${item.trx} • ${item.date}</small>
        </div>
        <div class="h-amount ${item.type}">
          ${item.type === "deposit" ? "+" : "-"}৳${item.amount.toFixed(2)}
        </div>
      </div>
    `).join("");
  }
  historyModal.classList.remove("hidden");
};

document.getElementById("history-close").addEventListener("click", () => {
  historyModal.classList.add("hidden");
});

// ট্যাব ও ক্যাটাগরি
document.querySelectorAll(".nav-btn[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const view = btn.dataset.view;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${view}`).classList.add("active");
  });
});

document.querySelectorAll(".cat").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGames(btn.dataset.cat);
  });
});

document.querySelectorAll(".q-item[data-jump]").forEach((btn) => {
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

// স্প্ল্যাশ শেষে সেশন চেক
setTimeout(() => {
  splash.classList.add("hidden");
  const session = localStorage.getItem("tj890_session");
  if (session) {
    openMain(session);
  } else {
    authScreen.classList.remove("hidden");
  }
}, 1200);
