const products = [
  {
    title: "PRO SENSITIVITY PACK",
    game: "gaming",
    device: "android",
    tag1: "ANDROID",
    tag2: "GAMING",
    price: "₹99",
    features: ["DEVICE WISE DPI GUIDE", "CUSTOM HUD LAYOUT", "LOW LAG OPTIMIZER"]
  },
  {
    title: "NEON EDITING BUNDLE",
    game: "editing",
    device: "ios",
    tag1: "ANDROID + iOS + PC",
    tag2: "EDITING",
    price: "₹149",
    features: ["4K SHAKE PRESETS", "3D TEXT TEMPLATES", "SOUND EFFECTS PACK"]
  },
  {
    title: "TELEGRAM STORE BOT",
    game: "bots",
    device: "ios",
    tag1: "ANDROID + iOS + PC",
    tag2: "PYTHON",
    price: "₹299",
    features: ["AUTO KEY DELIVERY", "ADMIN PANEL INCLUDED", "SQLITE DATABASE"]
  },
  {
    title: "DARK STORE UI KIT",
    game: "presets",
    device: "ios",
    tag1: "ANDROID + iOS + PC",
    tag2: "HTML/CSS",
    price: "₹199",
    features: ["MOBILE FIRST DESIGN", "LIVE SEARCH & FILTER", "CLEAN SOURCE CODE"]
  }
];

let currentGame = "all";
let currentDevice = "all";

function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  const filtered = products.filter(p => {
    const matchGame = currentGame === "all" || p.game === currentGame;
    const matchDevice = currentDevice === "all" || p.device === currentDevice;
    const matchText = p.title.toLowerCase().includes(search);
    return matchGame && matchDevice && matchText;
  });

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-thumb">
          <div class="card-tags">
            <span class="mini-tag">${item.tag1}</span>
            <span class="mini-tag">${item.tag2}</span>
          </div>
          <div class="play-circle">▶</div>
        </div>
        <div class="card-body">
          <div class="card-title">${item.title}</div>
          ${item.features.map(f => `<div class="feature-item">⚡ ✅ ${f}</div>`).join("")}
        </div>
      </div>
      <div class="card-body" style="padding-top:0;">
        <div class="sub-btns">
          <div class="sub-btn" onclick="openModal('Update File', '${item.title} का लेटेस्ट अपडेट उपलब्ध है।')">⬇ CHECK UPDATE</div>
          <div class="sub-btn" onclick="openModal('Demo Preview', '${item.title} का डेमो वीडियो प्रीव्यू यहाँ दिखेगा।')">▶ CHECK VIDEO</div>
        </div>
        <button class="buy-btn" onclick="openModal('Purchase (${item.price})', '${item.title} खरीदने के लिए पहले वॉलेट में ${item.price} बैलेंस जोड़ें।')">PURCHASE (${item.price})</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function selectGame(el) {
  document.querySelectorAll("#gameFilters .chip").forEach(c => c.classList.remove("active-game"));
  el.classList.add("active-game");
  currentGame = el.getAttribute("data-game");
  renderProducts();
}

function selectDevice(el) {
  document.querySelectorAll("#deviceFilters .chip").forEach(c => c.classList.remove("active-device"));
  el.classList.add("active-device");
  currentDevice = el.getAttribute("data-device");
  renderProducts();
}

function filterProducts() {
  renderProducts();
}

function openModal(title, text) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalText").innerText = text;
  document.getElementById("infoModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("infoModal").style.display = "none";
}

renderProducts();
