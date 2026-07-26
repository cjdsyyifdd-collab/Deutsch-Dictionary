/* =========================================================
   Deutsch → Deutsch Dictionary — app.js
   منطق التطبيق: بحث، مستويات شرح، محفوظات، سجل بحث،
   إعدادات (مفتاح API اختياري)، نطق صوتي عبر Web Speech API.
   ========================================================= */

const STORAGE_KEYS = {
  favorites: "ddd_favorites",
  history: "ddd_history",
  defaultLevel: "ddd_default_level",
  apiConfig: "ddd_api_config"
};

let state = {
  currentLevel: localStorage.getItem(STORAGE_KEYS.defaultLevel) || "a1",
  currentEntry: null,
  favorites: JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]"),
  history: JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]")
};

/* ---------------- عناصر DOM ---------------- */
const $ = (sel) => document.querySelector(sel);
const levelTabsEl = $("#levelTabs");
const defaultLevelPickerEl = $("#defaultLevelPicker");
const entryWrap = $("#entryWrap");
const emptyState = $("#emptyState");
const searchForm = $("#searchForm");
const searchInput = $("#searchInput");
const favCount = $("#favCount");

/* ================= بناء فواصل المستويات ================= */
function renderLevelTabs(container, { withActive = true } = {}) {
  container.innerHTML = "";
  LEVELS.forEach(lvl => {
    const btn = document.createElement("button");
    btn.className = "level-tab" + (withActive && lvl.id === state.currentLevel ? " is-active" : "");
    btn.innerHTML = `<strong>${lvl.label}</strong><span>${lvl.sub}</span>`;
    btn.addEventListener("click", () => {
      state.currentLevel = lvl.id;
      localStorage.setItem(STORAGE_KEYS.defaultLevel, lvl.id);
      renderLevelTabs(levelTabsEl);
      renderLevelTabs(defaultLevelPickerEl, { withActive: true });
      if (state.currentEntry) renderEntry(state.currentEntry);
    });
    container.appendChild(btn);
  });
}
renderLevelTabs(levelTabsEl);
renderLevelTabs(defaultLevelPickerEl);

/* ================= التنقل بين الواجهات ================= */
document.querySelectorAll(".topnav__btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".topnav__btn").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    document.querySelectorAll(".view").forEach(v => v.classList.remove("is-active"));
    $("#view-" + btn.dataset.view).classList.add("is-active");
    if (btn.dataset.view === "favorites") renderFavorites();
    if (btn.dataset.view === "history") renderHistory();
    if (btn.dataset.view === "translate") refreshTranslateView();
  });
});

/* ================= البحث ================= */
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  doSearch(searchInput.value);
});

document.querySelectorAll("[data-try]").forEach(btn => {
  btn.addEventListener("click", () => {
    searchInput.value = btn.dataset.try;
    doSearch(btn.dataset.try);
  });
});

async function doSearch(raw) {
  const query = raw.trim();
  if (!query) return;
  const key = query.toLowerCase();

  addToHistory(query);

  let data = DEMO_DICTIONARY[key];

  if (!data) {
    const apiConfig = getApiConfig();
    if (apiConfig) {
      entryWrap.innerHTML = `<div class="entry"><div class="entry__notfound">جارٍ توليد الشرح عبر الذكاء الاصطناعي…</div></div>`;
      emptyState.style.display = "none";
      try {
        data = await fetchDefinitionFromApi(query, apiConfig);
      } catch (err) {
        renderApiError(query, err);
        return;
      }
    }
  }

  if (!data) {
    renderNotFound(query);
    return;
  }

  state.currentEntry = data;
  renderEntry(data);
}

/* ================= استدعاء API اختياري (متوافق مع OpenAI Chat Completions) ================= */
function getApiConfig() {
  const raw = localStorage.getItem(STORAGE_KEYS.apiConfig);
  return raw ? JSON.parse(raw) : null;
}

async function fetchDefinitionFromApi(word, config) {
  const levelName = LEVELS.find(l => l.id === state.currentLevel)?.label || "متوسط";
  const prompt = `Erkläre das deutsche Wort oder den Satz "${word}" auf Deutsch, angepasst an das Niveau "${levelName}".
Antworte NUR als kompaktes JSON-Objekt mit genau diesen Feldern (keine Markdown-Codeblöcke, kein Zusatztext):
{
 "word": "...", "article": "der/die/das oder leer", "plural": "... oder leer",
 "type": "Wortart", "ipa": "Lautschrift",
 "definition": "Erklärung auf Deutsch passend zum Niveau",
 "synonyms": ["..."], "antonyms": ["..."],
 "examples": [{"de": "Beispielsatz auf Deutsch", "ar": "ترجمته للعربية"}]
}`;

  const res = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${config.apiKey}`
    },
    body: JSON.stringify({
      model: config.model || "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4
    })
  });

  if (!res.ok) throw new Error(`API-Fehler (${res.status})`);
  const json = await res.json();
  const text = json.choices?.[0]?.message?.content || json.content?.[0]?.text || "";
  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);

  return {
    word: parsed.word || word,
    article: parsed.article || "",
    plural: parsed.plural || "",
    type: parsed.type || "",
    ipa: parsed.ipa || "",
    levels: { [state.currentLevel]: parsed.definition || "" },
    synonyms: parsed.synonyms || [],
    antonyms: parsed.antonyms || [],
    examples: parsed.examples || []
  };
}

function renderApiError(word, err) {
  entryWrap.innerHTML = `
    <div class="entry">
      <div class="entry__notfound">
        <strong>تعذّر الاتصال بخدمة الشرح الذكي</strong>
        ${err.message || ""}<br>
        تحقّق من بيانات الـ API في الإعدادات، أو جرّب إحدى الكلمات التجريبية.
      </div>
    </div>`;
}

function renderNotFound(word) {
  state.currentEntry = null;
  emptyState.style.display = "none";
  entryWrap.innerHTML = `
    <div class="entry">
      <div class="entry__notfound">
        <strong>"${escapeHtml(word)}" غير موجودة في القاموس التجريبي المحلي</strong>
        فعّل مصدر تعريفات بالذكاء الاصطناعي من الإعدادات لشرح أي كلمة تلقائياً،
        أو جرّب إحدى الكلمات التجريبية: Arbeit, Schule, gehen, Freund, Buch.
      </div>
    </div>`;
}

/* ================= عرض بطاقة الكلمة ================= */
function renderEntry(data) {
  emptyState.style.display = "none";
  const levelInfo = LEVELS.find(l => l.id === state.currentLevel);
  const definition = data.levels[state.currentLevel] || data.levels.b1 || Object.values(data.levels)[0] || "";
  const isFav = state.favorites.some(f => f.word.toLowerCase() === data.word.toLowerCase());

  entryWrap.innerHTML = `
    <article class="entry">
      <div class="entry__head">
        <div>
          <div class="entry__word-row">
            ${data.article ? `<span class="entry__article">${data.article}</span>` : ""}
            <span class="entry__word">${escapeHtml(data.word)}</span>
            ${data.plural ? `<span class="entry__plural">[pl. ${escapeHtml(data.plural)}]</span>` : ""}
            <button class="speak-btn" data-speak="${escapeAttr(data.word)}" title="نطق">🔊</button>
          </div>
          <div class="entry__meta">
            ${data.type ? `<span class="entry__type">${escapeHtml(data.type)}</span>` : ""}
            ${data.ipa ? `<span class="entry__ipa">${escapeHtml(data.ipa)}</span>` : ""}
          </div>
        </div>
        <div class="entry__actions">
          <button class="iconbtn ${isFav ? "is-on" : ""}" id="favToggle" title="حفظ في المفضلة">★</button>
        </div>
      </div>

      <div class="entry__level-flag">المستوى: ${levelInfo.label} (${levelInfo.sub})</div>

      <div class="entry__body">
        <p class="entry__definition" dir="ltr">${escapeHtml(definition)}</p>
      </div>

      ${data.examples && data.examples.length ? `
      <div class="entry__section">
        <h4>أمثلة — Beispiele</h4>
        ${data.examples.map(ex => `
          <div class="example">
            <span class="example__de">${escapeHtml(ex.de)} <button class="speak-btn" data-speak="${escapeAttr(ex.de)}" title="نطق">🔊</button></span>
            <span class="example__ar">${escapeHtml(ex.ar)}</span>
          </div>`).join("")}
      </div>` : ""}

      ${data.synonyms && data.synonyms.length ? `
      <div class="entry__section">
        <h4>مرادفات — Synonyme</h4>
        <div class="pill-list">${data.synonyms.map(s => `<span class="pill pill--syn">${escapeHtml(s)}</span>`).join("")}</div>
      </div>` : ""}

      ${data.antonyms && data.antonyms.length ? `
      <div class="entry__section">
        <h4>أضداد — Antonyme</h4>
        <div class="pill-list">${data.antonyms.map(s => `<span class="pill pill--ant">${escapeHtml(s)}</span>`).join("")}</div>
      </div>` : ""}
    </article>
  `;

  entryWrap.querySelectorAll("[data-speak]").forEach(btn => {
    btn.addEventListener("click", () => speak(btn.dataset.speak));
  });

  $("#favToggle").addEventListener("click", () => toggleFavorite(data));
}

/* ================= النطق الصوتي (Web Speech API) ================= */
function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("النطق الصوتي غير مدعوم في هذا المتصفح.");
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "de-DE";
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

/* ================= المفضلة ================= */
function toggleFavorite(data) {
  const idx = state.favorites.findIndex(f => f.word.toLowerCase() === data.word.toLowerCase());
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
  } else {
    state.favorites.unshift({ word: data.word, type: data.type, level: state.currentLevel });
  }
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
  updateFavCount();
  if (state.currentEntry) renderEntry(state.currentEntry);
}

function updateFavCount() {
  favCount.textContent = state.favorites.length;
}
updateFavCount();

function renderFavorites() {
  const favList = $("#favList");
  const favEmpty = $("#favEmpty");
  favList.innerHTML = "";
  favEmpty.style.display = state.favorites.length ? "none" : "block";

  state.favorites.forEach(f => {
    const card = document.createElement("div");
    card.className = "list-card";
    card.innerHTML = `
      <span class="list-card__word">${escapeHtml(f.word)} <small>${escapeHtml(f.type || "")}</small></span>
      <button class="list-card__remove" title="إزالة">✕</button>
    `;
    card.addEventListener("click", (e) => {
      if (e.target.closest(".list-card__remove")) return;
      document.querySelector('[data-view="search"]').click();
      searchInput.value = f.word;
      doSearch(f.word);
    });
    card.querySelector(".list-card__remove").addEventListener("click", () => {
      state.favorites = state.favorites.filter(x => x.word !== f.word);
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
      updateFavCount();
      renderFavorites();
    });
    favList.appendChild(card);
  });
}

/* ================= السجل ================= */
function addToHistory(word) {
  state.history = state.history.filter(h => h.toLowerCase() !== word.toLowerCase());
  state.history.unshift(word);
  state.history = state.history.slice(0, 50);
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
}

function renderHistory() {
  const histList = $("#histList");
  const histEmpty = $("#histEmpty");
  histList.innerHTML = "";
  histEmpty.style.display = state.history.length ? "none" : "block";

  state.history.forEach(word => {
    const card = document.createElement("div");
    card.className = "list-card";
    card.innerHTML = `<span class="list-card__word">${escapeHtml(word)}</span>`;
    card.addEventListener("click", () => {
      document.querySelector('[data-view="search"]').click();
      searchInput.value = word;
      doSearch(word);
    });
    histList.appendChild(card);
  });
}

$("#clearHistory").addEventListener("click", () => {
  state.history = [];
  localStorage.setItem(STORAGE_KEYS.history, "[]");
  renderHistory();
});

/* ================= الإعدادات: مصدر API ================= */
(function initSettings() {
  const config = getApiConfig();
  if (config) {
    $("#apiEndpoint").value = config.endpoint || "";
    $("#apiKey").value = config.apiKey || "";
    $("#apiModel").value = config.model || "";
    $("#apiStatus").textContent = "مصدر الذكاء الاصطناعي مفعّل حالياً.";
  }
})();

$("#saveApi").addEventListener("click", () => {
  const endpoint = $("#apiEndpoint").value.trim();
  const apiKey = $("#apiKey").value.trim();
  const model = $("#apiModel").value.trim();
  if (!endpoint || !apiKey) {
    $("#apiStatus").textContent = "الرجاء إدخال رابط الـ API والمفتاح على الأقل.";
    return;
  }
  localStorage.setItem(STORAGE_KEYS.apiConfig, JSON.stringify({ endpoint, apiKey, model }));
  $("#apiStatus").textContent = "تم الحفظ. سيُستخدم هذا المصدر لأي كلمة غير موجودة في القاموس المحلي.";
});

$("#clearApi").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.apiConfig);
  $("#apiEndpoint").value = "";
  $("#apiKey").value = "";
  $("#apiModel").value = "";
  $("#apiStatus").textContent = "تمت إزالة إعدادات الـ API.";
});

/* ================= ترجمة الجمل ================= */
function refreshTranslateView() {
  const config = getApiConfig();
  $("#translateNoApi").style.display = config ? "none" : "block";
  $("#translateBox").style.display = config ? "block" : "none";
}

$("#goToSettingsFromTranslate")?.addEventListener("click", () => {
  document.querySelector('[data-view="settings"]').click();
});

$("#translateBtn")?.addEventListener("click", async () => {
  const config = getApiConfig();
  if (!config) { refreshTranslateView(); return; }

  const text = $("#translateInput").value.trim();
  if (!text) return;

  const direction = $("#translateDirection").value; // "de-ar" | "ar-de"
  const resultEl = $("#translateResult");
  const resultWrap = $("#translateResultWrap");
  const speakBtn = $("#translateSpeak");

  resultWrap.style.display = "block";
  speakBtn.style.display = "none";
  resultEl.textContent = "جارٍ الترجمة…";
  resultEl.setAttribute("dir", "auto");

  try {
    const translated = await callTranslateApi(text, direction, config);
    resultEl.textContent = translated;
    resultEl.setAttribute("dir", direction === "de-ar" ? "rtl" : "ltr");
    if (direction === "ar-de") {
      speakBtn.style.display = "inline-block";
      speakBtn.onclick = () => speak(translated);
    }
  } catch (err) {
    resultEl.textContent = "تعذّرت الترجمة: " + (err.message || "خطأ غير معروف. تحقّق من إعدادات الـ API.");
  }
});

async function callTranslateApi(text, direction, config) {
  const instruction = direction === "de-ar"
    ? "Übersetze den folgenden deutschen Text ins Arabische. Antworte NUR mit der arabischen Übersetzung, ohne Erklärungen."
    : "ترجم النص العربي التالي إلى الألمانية. أجب فقط بالترجمة الألمانية، بدون أي شرح إضافي.";

  const res = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${config.apiKey}`
    },
    body: JSON.stringify({
      model: config.model || "gpt-4o-mini",
      messages: [
        { role: "system", content: instruction },
        { role: "user", content: text }
      ],
      temperature: 0.2
    })
  });

  if (!res.ok) throw new Error(`API-Fehler (${res.status})`);
  const json = await res.json();
  const out = json.choices?.[0]?.message?.content || json.content?.[0]?.text || "";
  return out.trim();
}

/* ================= أدوات مساعدة ================= */
function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function escapeAttr(str = "") { return escapeHtml(str).replace(/'/g, "&#39;"); }
