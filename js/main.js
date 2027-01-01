// 讀取上次選擇的語言，預設為 "both"（中英並列）
let currentLang = localStorage.getItem("fklmstss_lang") || "both";
let currentTopic = "all";
let currentSimId = null;

// 介面固定文字字典
const UI_TEXT = {
  subtitle: {
    zh: "HKDSE 物理科互動模擬實驗平台",
    en: "HKDSE Physics Interactive Simulation Platform",
    both: "HKDSE 物理科互動模擬實驗平台 · Interactive Simulation Platform"
  },
  homeBtn: {
    zh: "← 返回首頁總覽",
    en: "← Back to Home",
    both: "← 返回首頁 Home"
  },
  heroTitle: {
    zh: "探索物理世界 · 掌握 DSE 概念",
    en: "Explore Physics · Master DSE Concepts",
    both: "探索物理世界 · Master DSE Concepts"
  },
  heroDesc: {
    zh: "選擇下方課題分類，點擊卡片即可進入互動模擬實驗或題目分析。",
    en: "Select a topic below and click any card to launch the interactive simulation or analysis.",
    both: "選擇下方課題分類，點擊卡片即可進入互動模擬實驗。 Select a topic below to launch a simulation."
  },
  cardAction: {
    zh: "進入模擬實驗 →",
    en: "Launch Simulation →",
    both: "進入模擬實驗 Launch →"
  },
  emptyTitle: {
    zh: "此課題暫未有模擬實驗",
    en: "No simulations available for this topic yet",
    both: "此課題暫未有模擬實驗 / No simulations yet"
  },
  emptyDesc: {
    zh: "你可以隨時將新的 .html 檔案放進 sims/ 並在 js/data.js 登記即可顯示。",
    en: "Add a new .html file into sims/ and register it in js/data.js to display it here.",
    both: "將新的 .html 檔案放進 sims/ 並在 js/data.js 登記即可顯示。"
  },
  footer: {
    zh: "© 2027 FKLMSTSS 物理科 · 專為 HKDSE 學習打造",
    en: "© 2027 FKLMSTSS Physics Department · Built for HKDSE Learning",
    both: "© 2027 FKLMSTSS 物理科 Physics Department · Built for HKDSE Learning"
  }
};

const filterContainer = document.getElementById("filter-buttons");
const simGrid = document.getElementById("sim-grid");
const homeView = document.getElementById("home-view");
const simView = document.getElementById("sim-view");
const homeBtn = document.getElementById("home-btn");
const simFrame = document.getElementById("sim-frame");
const simTitle = document.getElementById("sim-title");
const simTag = document.getElementById("sim-tag");

// 根據當前語言格式化文字
function formatText(zh, en) {
  if (currentLang === "zh") return zh;
  if (currentLang === "en") return en;
  return `${zh} ${en}`;
}

function getTopicLabel(topicId) {
  const found = TOPICS.find(t => t.id === topicId);
  if (!found) return topicId;
  return formatText(found.zh, found.en);
}

// 更新靜態介面文字
function renderUI() {
  document.getElementById("site-subtitle").textContent = UI_TEXT.subtitle[currentLang];
  homeBtn.textContent = UI_TEXT.homeBtn[currentLang];
  document.getElementById("hero-title").textContent = UI_TEXT.heroTitle[currentLang];
  document.getElementById("hero-desc").textContent = UI_TEXT.heroDesc[currentLang];
  document.getElementById("footer-text").textContent = UI_TEXT.footer[currentLang];

  // 更新語言按鈕 active 狀態
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  // 如果正在觀看某個模擬實驗，同步更新標題語言
  if (currentSimId) {
    const sim = SIMULATIONS.find(s => s.id === currentSimId);
    if (sim) {
      simTitle.textContent = formatText(sim.titleZh, sim.titleEn);
      simTag.textContent = getTopicLabel(sim.category);
    }
  }
}

function renderFilters() {
  filterContainer.innerHTML = TOPICS.map(topic => `
    <button 
      class="filter-btn ${topic.id === currentTopic ? "active" : ""}" 
      onclick="selectTopic('${topic.id}')">
      ${formatText(topic.zh, topic.en)}
    </button>
  `).join("");
}

function renderGrid() {
  const filtered = currentTopic === "all"
    ? SIMULATIONS
    : SIMULATIONS.filter(sim => sim.category === currentTopic);

  if (filtered.length === 0) {
    simGrid.innerHTML = `
      <div class="empty-state">
        <h3>${UI_TEXT.emptyTitle[currentLang]}</h3>
        <p>${UI_TEXT.emptyDesc[currentLang]}</p>
      </div>
    `;
    return;
  }

  simGrid.innerHTML = filtered.map(sim => {
    let titleHtml = "";
    let descHtml = "";

    if (currentLang === "zh") {
      titleHtml = `<h3>${sim.titleZh}</h3>`;
      descHtml = `<p>${sim.descZh}</p>`;
    } else if (currentLang === "en") {
      titleHtml = `<h3>${sim.titleEn}</h3>`;
      descHtml = `<p>${sim.descEn}</p>`;
    } else {
      titleHtml = `<h3>${sim.titleZh}</h3><div class="title-en">${sim.titleEn}</div>`;
      descHtml = `<p>${sim.descZh}</p><p class="desc-en">${sim.descEn}</p>`;
    }

    return `
      <div class="card" onclick="openSim('${sim.id}')">
        <div>
          <span class="tag">${getTopicLabel(sim.category)}</span>
          ${titleHtml}
          ${descHtml}
        </div>
        <div class="card-action">${UI_TEXT.cardAction[currentLang]}</div>
      </div>
    `;
  }).join("");
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("fklmstss_lang", lang);
  renderUI();
  renderFilters();
  renderGrid();
}

function selectTopic(topicId) {
  currentTopic = topicId;
  renderFilters();
  renderGrid();
}

function openSim(simId) {
  const sim = SIMULATIONS.find(s => s.id === simId);
  if (!sim) return;

  currentSimId = simId;
  simTitle.textContent = formatText(sim.titleZh, sim.titleEn);
  simTag.textContent = getTopicLabel(sim.category);
  simFrame.src = sim.file;

  homeView.classList.add("hidden");
  simView.classList.remove("hidden");
  homeBtn.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  currentSimId = null;
  simFrame.src = "";
  simView.classList.add("hidden");
  homeBtn.classList.add("hidden");
  homeView.classList.remove("hidden");
}

// 初始化頁面
renderUI();
renderFilters();
renderGrid();
