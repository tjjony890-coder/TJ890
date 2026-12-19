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
  try {
    return JSON.parse(localStorage.getItem("tj890_users") || "{}");
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem("tj890_users", JSON.stringify(users));
}

function getWalletData(phone) {
  try {
    const all = JSON.parse(localStorage.getItem("tj890_wallets") || "{}");
    if (!all[phone]) {
      all[phone] = { balance: 0.26, history: [] };
    }
    return all[phone];
  } catch {
    return { balance: 0.26, history: [] };
  }
}

function saveWalletData(phone, data) {
  try {
    const all = JSON.parse(localStorage.getItem("tj890_wallets") || "{}");
    all[phone] = data;
    localStorage.setItem("tj890_wallets", JSON.stringify(all));
  } catch {
    // স্টোরেজ ব্লক থাকলে ইগনোর
  }
}

function updateBalanceUI(phone) {
  const el = document.getElementById("acc-balance");
  if (!el) return;
  const data = getWalletData(phone);
  el.textContent = `৳ ${Number(data.balance || 0).toFixed(2)}`;
}

function renderGames(cat = "popular") {
  const heading = document.getElementById("cat-heading");
  const box = document.getElementById("games-list");
  if (!box) return;

  const names = {
    popular: "🔥 জনপ্রিয়",
    slots: "🎰 স্লটস",
    fish: "🐟 মাছ ধরা",
    live: "🃏 লাইভ"
  };

  if (heading) {
    heading.textContent = names[cat] || "🔥 জনপ্রিয়";
  }

  box.innerHTML = (GAMES[cat] || []).map((name) => `
    <div class="game-card" onclick="demoAction('${name.replace(/'/g, "\\'")}')">
      <div class="game-thumb">${name.slice(0, 2).toUpperCase()}</div>
      <div style="font-size:12px;">${name}</div>
    </div>
  `).join("");
}

function switchTab(nextMode) {
  mode = nextMode;
  const isLogin = mode === "login";
  if (tabLogin) tabLogin.classList.toggle("active", isLogin);
  if (tabRegister) tabRegister.classList.toggle("active", !isLogin);
  if (submitBtn) submitBtn.textContent = isLogin ? "লগিন করুন" : "একাউন্ট তৈরি করুন";
  if (authMsg) authMsg.textContent = "";
}

function openMain(phone) {
  localStorage.setItem("tj890_session", phone);
  const accPhone = document.getElementById("acc-phone");
  if (accPhone) accPhone.textContent = phone;
  updateBalanceUI(phone);
  if (authScreen) authScreen.classList.add("hidden");
  if (mainApp) mainApp.classList.remove("hidden");
  renderGames("popular");
}

window.demoAction = function (label) {
  alert(`${label} — এটি TJ890.COM ডেমো UI।`);
};

if (tabLogin) tabLogin.addEventListener("click", () => switchTab("login"));
if (tabRegister) tabRegister.addEventListener("click", () => switchTab("register"));

const topLogin = document.getElementById("top-login");
const topRegister = document.getElementById("top-register");

if (topLogin) {
  topLogin.addEventListener("click", () => {
    switchTab("login");
    if (mainApp) mainApp.classList.add("hidden");
    if (authScreen) authScreen.classList.remove("hidden");
  });
}

if (topRegister) {
  topRegister.addEventListener("click", () => {
    switchTab("register");
    if (mainApp) mainApp.classList.add("hidden");
    if (authScreen) authScreen.classList.remove("hidden");
  });
}

if (authForm) {
  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const phoneInput = document.getElementById("phone");
    const passInput = document.getElementById("password");
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const pass = passInput ? passInput.value : "";

    if (!/^01\d{9}$/.test(phone)) {
      if (authMsg) authMsg.textContent = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
      return;
    }
    if (pass.length < 6) {
      if (authMsg) authMsg.textContent = "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।";
      return;
    }

    const users = getUsers();
    if (mode === "register") {
      if (users[phone]) {
        if (authMsg) authMsg.textContent = "এই নম্বর দিয়ে আগেই একাউন্ট আছে। লগিন করুন।";
        return;
      }
      users[phone] = { password: pass };
      saveUsers(users);
      openMain(phone);
    } else {
      if (!users[phone] || users[phone].password !== pass) {
        if (authMsg) authMsg.textContent = "নম্বর বা পাসওয়ার্ড ভুল।";
        return;
      }
      openMain(phone);
    }
  });
}

// Forget Password মডাল
const resetModal = document.getElementById("reset-modal");
const forgotBtn = document.getElementById("forgot-btn");
const resetClose = document.getElementById("reset-close");
const resetSave = document.getElementById("reset-save");

if (forgotBtn && resetModal) {
  forgotBtn.addEventListener("click", () => {
    const msg = document.getElementById("reset-msg");
    if (msg) msg.textContent = "";
    resetModal.classList.remove("hidden");
  });
}

if (resetClose && resetModal) {
  resetClose.addEventListener("click", () => resetModal.classList.add("hidden"));
}

if (resetSave) {
  resetSave.addEventListener("click", () => {
    const p = document.getElementById("reset-phone")?.value.trim() || "";
    const np = document.getElementById("reset-pass")?.value || "";
    const msg = document.getElementById("reset-msg");
    const users = getUsers();

    if (!users[p]) {
      if (msg) msg.textContent = "এই নম্বরে কোনো একাউন্ট নেই।";
      return;
    }
    if (np.length < 6) {
      if (msg) msg.textContent = "নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।";
      return;
    }

    users[p].password = np;
    saveUsers(users);
    if (msg) msg.textContent = "পাসওয়ার্ড আপডেট হয়েছে!";
  });
}

// Wallet মডাল (Deposit / Withdraw)
const walletModal = document.getElementById("wallet-modal");
const historyModal = document.getElementById("history-modal");

window.openWallet = function (type) {
  walletType = type;
  const title = document.getElementById("wallet-title");
  const submit = document.getElementById("wallet-submit");
  const trxBox = document.getElementById("trx-box");
  const msg = document.getElementById("wallet-msg");

  if (title) title.textContent = type === "deposit" ? "জমা দিন (Deposit)" : "উত্তোলন (Withdraw)";
  if (submit) submit.textContent = type === "deposit" ? "ডিপোজিট কনফার্ম" : "উত্তোলন কনফার্ম";
  if (trxBox) trxBox.style.display = type === "deposit" ? "block" : "none";
  if (msg) msg.textContent = "";

  const amtEl = document.getElementById("wallet-amount");
  const numEl = document.getElementById("wallet-number");
  const trxEl = document.getElementById("wallet-trx");
  if (amtEl) amtEl.value = "";
  if (numEl) numEl.value = "";
  if (trxEl) trxEl.value = "";

  if (walletModal) walletModal.classList.remove("hidden");
};

window.setAmount = function (val) {
  const amtEl = document.getElementById("wallet-amount");
  if (amtEl) amtEl.value = val;
};

const walletClose = document.getElementById("wallet-close");
if (walletClose && walletModal) {
  walletClose.addEventListener("click", () => walletModal.classList.add("hidden"));
}

const walletSubmit = document.getElementById("wallet-submit");
if (walletSubmit) {
  walletSubmit.addEventListener("click", () => {
    const phone = localStorage.getItem("tj890_session");
    if (!phone) return;

    const method = document.getElementById("wallet-method")?.value || "bKash";
    const number = document.getElementById("wallet-number")?.value.trim() || "";
    const amount = parseFloat(document.getElementById("wallet-amount")?.value || "0");
    const trx = document.getElementById("wallet-trx")?.value.trim() || "";
    const msg = document.getElementById("wallet-msg");

    if (!/^01\d{9}$/.test(number)) {
      if (msg) msg.textContent = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
      return;
    }
    if (Number.isNaN(amount) || amount <= 0) {
      if (msg) msg.textContent = "সঠিক পরিমাণ (৳) লিখুন।";
      return;
    }

    const wallet = getWalletData(phone);

    if (walletType === "deposit") {
      if (!trx) {
        if (msg) msg.textContent = "ডেমো Transaction ID লিখুন।";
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
      if (msg) msg.textContent = `৳${amount} ডিপোজিট সফল হয়েছে!`;
    } else {
      if (amount > wallet.balance) {
        if (msg) msg.textContent = "অপর্যাপ্ত ব্যালেন্স!";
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
      if (msg) msg.textContent = `৳${amount} উত্তোলন রিকোয়েস্ট সম্পন্ন হয়েছে!`;
    }
  });
}

window.openHistory = function () {
  const phone = localStorage.getItem("tj890_session");
  if (!phone) return;
  const wallet = getWalletData(phone);
  const list = document.getElementById("history-list");
  if (!list) return;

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
          ${item.type === "deposit" ? "+" : "-"}৳${Number(item.amount).toFixed(2)}
        </div>
      </div>
    `).join("");
  }
  if (historyModal) historyModal.classList.remove("hidden");
};

const historyClose = document.getElementById("history-close");
if (historyClose && historyModal) {
  historyClose.addEventListener("click", () => historyModal.classList.add("hidden"));
}

// ট্যাব ও ক্যাটাগরি
document.querySelectorAll(".nav-btn[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const view = btn.dataset.view;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add("active");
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
    const accNav = document.querySelector('.nav-btn[data-view="account"]');
    if (accNav) accNav.click();
  });
});

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("tj890_session");
    if (mainApp) mainApp.classList.add("hidden");
    if (authScreen) authScreen.classList.remove("hidden");
  });
}

const shareBtn = document.getElementById("share-btn");
if (shareBtn) {
  shareBtn.addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({ title: "TJ890.COM", url: location.href });
    } else {
      alert("লিংক: " + location.href);
    }
  });
}

// স্প্ল্যাশ শেষে নিরাপদ সেশন চেক
setTimeout(() => {
  try {
    if (splash) splash.classList.add("hidden");
    const session = localStorage.getItem("tj890_session");
    const users = getUsers();
    if (session && users[session]) {
      openMain(session);
    } else {
      localStorage.removeItem("tj890_session");
      if (mainApp) mainApp.classList.add("hidden");
      if (authScreen) authScreen.classList.remove("hidden");
    }
  } catch {
    localStorage.removeItem("tj890_session");
    if (mainApp) mainApp.classList.add("hidden");
    if (authScreen) authScreen.classList.remove("hidden");
  }
}, 1200);
