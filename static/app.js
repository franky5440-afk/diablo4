const SOURCE_LABELS = {
  d2core: "暗黑核 d2core",
  mobalytics: "Mobalytics",
  maxroll: "Maxroll",
};

/* ---------- 全站中英介面（內容資料不翻，只翻 UI；BD 標題維持原文） ---------- */
const I18N = {
  zh: {
    brandTitle: "暗黑<span>破壞神</span>4 武庫",
    heroLede: "十大 BD・熱門影片・巴哈討論・攻略錦集・劇情小說，每日自動彙整。",
    searchPlaceholder: "搜尋 BD、影片、討論、推文…", searchBtn: "搜尋",
    ctaBuilds: "十大 BD", ctaHot: "熱門影片", ctaNew: "最新影片",
    ctaBahamut: "巴哈討論", ctaTweets: "X 推文", ctaFaq: "攻略錦集", ctaSeasons: "賽季介紹", ctaStory: "劇情小說",
    tabBuilds: "十大 BD", tabHot: "熱門影片 TOP10（30 天內）", tabNew: "最新影片",
    tabBahamut: "巴哈討論區", tabTweets: "X 推文", tabFaq: "攻略錦集", tabSeasons: "賽季介紹", tabStory: "劇情小說",
    clearSearch: "✕ 清除搜尋",
    buildsTitle: "十大 BD", classStatsAria: "職業跨來源對照",
    buildFilterPlaceholder: "即時篩選 BD 關鍵字…",
    filterClassAria: "職業", filterAllClasses: "全部職業",
    filterStageAria: "階段", filterAllStages: "全部階段",
    stageStarterOpt: "開荒 Starter", stageLevelingOpt: "練等 Leveling", stageEndgameOpt: "終局 Endgame",
    filterSourceAria: "來源", filterAllSources: "全部來源",
    sortAria: "排序", sortUpdated: "依更新日", sortPopularity: "依熱度（d2core 觀看）", sortRank: "依來源排名",
    currentOnly: "只看當季",
    hotTitle: "近 30 天熱門攻略影片 TOP 10", newTitle: "最新發布攻略影片",
    qualityOnly: "只看實測／教學",
    bahamutTitle: "巴哈姆特 暗黑破壞神4 哈啦板 — 最新討論",
    tweetsTitle: "X（Twitter）Diablo 相關推文",
    faqTitle: "攻略錦集 — 每日熱門問答", faqFilterPlaceholder: "篩選問題關鍵字…",
    storyTitle: "劇情小說", storySpoilerLabel: "劇透警告",
    storyVolumeAria: "卷冊切換", storyToc: "章回目錄", storyBackToc: "↑ 回目錄",
    storyLoading: "載入章回中…", storyEmpty: "劇情小說尚無章節。",
    storyNotBuilt: "尚未建置", storyLoadFailed: "劇情小說載入失敗，請重新整理頁面後再試。", storyFailedMeta: "載入失敗",
    storyMetaVol: (vol, n, total) => `${vol}｜${n} 章（全站 ${total} 章）`,
    storyMeta: (n) => `${n} 章`,
    storyTocVol: (vol) => `${vol}｜章回目錄（請先讀導讀）`,
    drawerAria: "BD 詳情", closeAria: "關閉",
    footerNote: "資料每日自動更新 · BD 來源：暗黑核 d2core（CloudBase Hot Top10）／Maxroll／Mobalytics 備援",
    stage_starter: "開荒", stage_leveling: "練等", stage_endgame: "終局",
    oldPatch: "（舊版）", currentPatch: "（當季）",
    buildCardAria: (title) => `查看 BD 詳情：${title}`,
    classStatsTitle: "主流職業（跨三來源出現次數）",
    classCount: (n) => `${n} 次`, d2coreViews: (v) => `d2core 觀看 ${v}`,
    buildHint: (total, shown, season) => `三來源合併 ${total} 筆，篩選後 ${shown} 筆${season ? `；當季為 Season ${season}，舊季資料預設隱藏` : ""}。點卡片看摘要，再決定要不要去原站抄作業。`,
    noBuilds: "沒有符合篩選的 BD，試著放寬條件（例如取消「只看當季」）。",
    viewsWan: (n) => `${n} 萬觀看`, viewsK: (n) => `${n}K 觀看`, viewsN: (n) => `${n} 觀看`,
    updatedToday: "今天更新", updatedYesterday: "昨天更新", updatedDaysAgo: (d) => `${d} 天前更新`,
    dSource: "來源", dClass: "職業", dStage: "階段", dAuthor: "作者", dSeason: "Season",
    dUpdated: "更新", dViewsLikes: "觀看／按讚", dTags: "標籤", joiner: "、",
    drawerDescTitle: "構築摘要（來源站簡介）", relatedVideos: "相關影片",
    drawerCta: (src) => `去 ${src} 看完整攻略 ↗`, originSite: "原站",
    langFlagZh: "中文", langFlagJa: "日文",
    noQualityVideos: "此區沒有實測／教學標籤的影片，取消勾選看全部。",
    anonymous: "匿名", replies: (n) => `回應 ${n}`, noData: "尚無資料。",
    openOnX: "在 X 開啟",
    lastUpdated: (time) => `最後更新：${time}`, notUpdated: "尚未更新",
    lastRun: (time) => `上次完整掃描：${time}`,
    searchTitle: (q, total) => `「${q}」搜尋結果：共 ${total} 筆`,
    groupBuilds: "Build", groupHot: "熱門影片", groupNew: "最新影片", groupBahamut: "巴哈討論", groupTweets: "X 推文",
    noResults: (q) => `找不到符合「${q}」的內容。`,
    faqMeta: (n, date) => `共 ${n} 題 · 最新 ${date}`,
    faqAll: "全部", faqEmpty: "尚無符合的問答。", faqSource: "來源",
    seasonsTitle: "賽季介紹 — 歷代賽季", seasonsMeta: (n) => `共 ${n} 個賽季`,
    seasonCurrent: "進行中", seasonEmpty: "尚無賽季資料。",
    faqCat_新手入門: "新手入門", faqCat_BD配裝: "BD配裝", faqCat_終局玩法: "終局玩法",
    faqCat_裝備詞綴: "裝備詞綴", faqCat_Boss機制: "Boss機制", faqCat_系統機制: "系統機制",
  },
  en: {
    brandTitle: "Diablo <span>4</span> Hub",
    heroLede: "Top builds, videos, forum threads, guide Q&A and story — updated daily.",
    searchPlaceholder: "Search builds, videos, threads, posts…", searchBtn: "Search",
    ctaBuilds: "Top Builds", ctaHot: "Top Videos", ctaNew: "Latest",
    ctaBahamut: "Bahamut", ctaTweets: "X Posts", ctaFaq: "Guide Q&A", ctaSeasons: "Seasons", ctaStory: "Story",
    tabBuilds: "Top Builds", tabHot: "Top Videos (30 Days)", tabNew: "Latest Videos",
    tabBahamut: "Bahamut Forum", tabTweets: "X Posts", tabFaq: "Guide Digest", tabSeasons: "Seasons", tabStory: "Story",
    clearSearch: "✕ Clear search",
    buildsTitle: "Top Builds", classStatsAria: "Class comparison across sources",
    buildFilterPlaceholder: "Filter builds by keyword…",
    filterClassAria: "Class", filterAllClasses: "All classes",
    filterStageAria: "Stage", filterAllStages: "All stages",
    stageStarterOpt: "Starter", stageLevelingOpt: "Leveling", stageEndgameOpt: "Endgame",
    filterSourceAria: "Source", filterAllSources: "All sources",
    sortAria: "Sort", sortUpdated: "By last updated", sortPopularity: "By popularity (d2core views)", sortRank: "By source rank",
    currentOnly: "Current season only",
    hotTitle: "Top 10 Guide Videos (Last 30 Days)", newTitle: "Latest Guide Videos",
    qualityOnly: "Tested / tutorials only",
    bahamutTitle: "Bahamut Diablo 4 Forum — Latest Threads",
    tweetsTitle: "Diablo Posts on X (Twitter)",
    faqTitle: "Guide Digest — Daily Top Questions", faqFilterPlaceholder: "Filter questions…",
    storyTitle: "Story", storySpoilerLabel: "Spoiler warning",
    storyVolumeAria: "Volume switcher", storyToc: "Contents", storyBackToc: "↑ Back to contents",
    storyLoading: "Loading chapters…", storyEmpty: "No story chapters yet.",
    storyNotBuilt: "Not built yet", storyLoadFailed: "Story failed to load — please refresh and try again.", storyFailedMeta: "Load failed",
    storyMetaVol: (vol, n, total) => `${vol} | ${n} chapters (${total} total)`,
    storyMeta: (n) => `${n} chapters`,
    storyTocVol: (vol) => `${vol} | Contents (read the prologue first)`,
    drawerAria: "Build details", closeAria: "Close",
    footerNote: "Updated daily · Build sources: d2core (CloudBase Hot Top10) / Maxroll / Mobalytics",
    stage_starter: "Starter", stage_leveling: "Leveling", stage_endgame: "Endgame",
    oldPatch: " (old)", currentPatch: " (current)",
    buildCardAria: (title) => `View build details: ${title}`,
    classStatsTitle: "Meta classes (appearances across 3 sources)",
    classCount: (n) => `${n}×`, d2coreViews: (v) => `d2core ${v}`,
    buildHint: (total, shown, season) => `${total} builds merged from 3 sources, ${shown} after filtering${season ? `; current season is Season ${season}, older seasons hidden by default` : ""}. Click a card for a summary before heading to the source.`,
    noBuilds: "No builds match the filters — try loosening them (e.g. uncheck “Current season only”).",
    viewsWan: (n) => `${n}0K views`, viewsK: (n) => `${n}K views`, viewsN: (n) => `${n} views`,
    updatedToday: "Updated today", updatedYesterday: "Updated yesterday", updatedDaysAgo: (d) => `Updated ${d} days ago`,
    dSource: "Source", dClass: "Class", dStage: "Stage", dAuthor: "Author", dSeason: "Season",
    dUpdated: "Updated", dViewsLikes: "Views / likes", dTags: "Tags", joiner: ", ",
    drawerDescTitle: "Build summary (from source site)", relatedVideos: "Related videos",
    drawerCta: (src) => `Read the full guide on ${src} ↗`, originSite: "the source site",
    langFlagZh: "ZH", langFlagJa: "JA",
    noQualityVideos: "No tested/tutorial videos in this section — uncheck to see all.",
    anonymous: "Anonymous", replies: (n) => `${n} replies`, noData: "No data yet.",
    openOnX: "Open on X",
    lastUpdated: (time) => `Last updated: ${time}`, notUpdated: "Not updated yet",
    lastRun: (time) => `Last full scan: ${time}`,
    searchTitle: (q, total) => `Results for “${q}”: ${total}`,
    groupBuilds: "Builds", groupHot: "Top videos", groupNew: "Latest videos", groupBahamut: "Bahamut threads", groupTweets: "X posts",
    noResults: (q) => `Nothing matches “${q}”.`,
    faqMeta: (n, date) => `${n} questions · latest ${date}`,
    faqAll: "All", faqEmpty: "No matching Q&A yet.", faqSource: "Source",
    seasonsTitle: "Seasons — Season History", seasonsMeta: (n) => `${n} seasons`,
    seasonCurrent: "Current", seasonEmpty: "No season data yet.",
    faqCat_新手入門: "Getting Started", faqCat_BD配裝: "Builds & Gear", faqCat_終局玩法: "Endgame",
    faqCat_裝備詞綴: "Gear & Affixes", faqCat_Boss機制: "Boss Mechanics", faqCat_系統機制: "Game Systems",
  },
};
// 影片標籤在資料裡是中文，英文介面顯示對照（內容標籤本身不改資料）
const VIDEO_LABEL_EN = { "實測": "Tested", "開荒": "Season Start", "懶人包": "Beginner", "終局": "Endgame", "教學": "Tutorial" };
const FAQ_CATEGORIES = ["新手入門", "BD配裝", "終局玩法", "裝備詞綴", "Boss機制", "系統機制"];


const state = {
  data: null,
  lang: localStorage.getItem("diablo4-lang") === "en" ? "en" : "zh",
  faqCat: "", faqText: "", drawerBuild: null,
  hotLang: "zh", newLang: "zh", tweetsLang: "zh",
  activeTab: "builds",
  buildFilter: { text: "", cls: "", stage: "", source: "", currentOnly: true, sort: "updated" },
  hotQualityOnly: false, newQualityOnly: false,
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function t(key, ...args) {
  const v = I18N[state.lang][key] ?? I18N.zh[key] ?? key;
  return typeof v === "function" ? v(...args) : v;
}
const stageLabel = (s) => t(`stage_${s}`) === `stage_${s}` ? s : t(`stage_${s}`);
const videoLabel = (l) => state.lang === "en" ? (VIDEO_LABEL_EN[l] || l) : l;
const faqCatLabel = (c) => t(`faqCat_${c}`) === `faqCat_${c}` ? c : t(`faqCat_${c}`);
// 職業顯示名跟著介面語言（資料同時有英文原名與 class_zh）
const classLabel = (b) => state.lang === "en" ? (b.class_name || b.class_zh || "")
  : (b.class_zh && b.class_name ? `${b.class_zh} ${b.class_name}` : (b.class_zh || b.class_name || ""));

function applyStaticI18n() {
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant";
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $$("[data-site-lang]").forEach((btn) =>
    btn.classList.toggle("is-active", btn.dataset.siteLang === state.lang));
}

// 下拉寬度貼合目前選項文字（原生 select 會以最長選項定寬，留大片空白）
const _fitCanvas = document.createElement("canvas").getContext("2d");
function fitSelects() {
  $$(".filter-select").forEach((sel) => {
    const opt = sel.options[sel.selectedIndex];
    if (!opt) return;
    const cs = getComputedStyle(sel);
    _fitCanvas.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const w = Math.ceil(_fitCanvas.measureText(opt.textContent.trim()).width);
    sel.style.width = `${Math.max(w + 96, 140)}px`;
  });
}

function renderAll() {
  renderClassOptions();
  renderClassStats(); renderBuilds(); renderVideos(); renderBahamut();
  renderTweets(); renderFaq(); renderSeasons(); renderMeta();
  if (storyState.data) renderStoryVolume(storyState.volumeId || "main");
  fitSelects();
  if (state.drawerBuild && !$("#buildDrawer").classList.contains("hidden")) {
    openDrawer(state.drawerBuild);
  }
  if (!$("#view-search").classList.contains("hidden") && $("#searchInput").value.trim()) {
    doSearch($("#searchInput").value);
  }
}

function setLang(lang) {
  state.lang = lang === "en" ? "en" : "zh";
  localStorage.setItem("diablo4-lang", state.lang);
  applyStaticI18n();
  if (state.data) renderAll();
}

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s == null ? "" : String(s);
  return d.innerHTML.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function fmtViews(n) {
  if (typeof n !== "number") return "";
  if (state.lang === "en") {
    if (n >= 1000) return t("viewsK", (n / 1000).toFixed(1).replace(/\.0$/, ""));
    return t("viewsN", n);
  }
  if (n >= 10000) return t("viewsWan", (n / 10000).toFixed(1).replace(/\.0$/, ""));
  if (n >= 1000) return t("viewsK", (n / 1000).toFixed(1).replace(/\.0$/, ""));
  return t("viewsN", n);
}

function fmtDaysAgo(n) {
  if (typeof n !== "number") return "";
  if (n <= 0) return t("updatedToday");
  if (n === 1) return t("updatedYesterday");
  return t("updatedDaysAgo", n);
}

const EXT_ICON = '<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>';

function buildCard(b) {
  const badges = [
    `<span class="badge badge-source badge-${esc(b.source)}">${esc(SOURCE_LABELS[b.source] || b.source)}</span>`,
    b.patch ? `<span class="badge ${b.is_current_patch ? "badge-patch" : "badge-stale"}">${esc(b.patch)}${b.is_current_patch ? "" : esc(t("oldPatch"))}</span>` : "",
    ...(b.stage || []).map((st) => `<span class="badge badge-stage">${esc(stageLabel(st))}</span>`),
  ].join("");
  const sub = [
    b.class_name ? `<span>${esc(classLabel(b))}</span>` : "",
    b.author ? `<span>👤 ${esc(b.author)}</span>` : "",
    typeof b.updated_days_ago === "number" ? `<span>🕒 ${fmtDaysAgo(b.updated_days_ago)}</span>` : "",
    typeof b.view_count === "number" ? `<span>👁 ${fmtViews(b.view_count)}</span>` : "",
    typeof b.like_count === "number" ? `<span>❤️ ${b.like_count.toLocaleString()}</span>` : "",
  ].filter(Boolean).join("");
  const stale = b.is_current_patch === false ? " is-stale" : "";
  return `<article class="build-card${stale}" data-build-id="${esc(b.id)}" tabindex="0" role="button" aria-label="${esc(t("buildCardAria", b.title))}">
    <span class="rank-badge">${b.rank ?? ""}</span>
    <div class="build-main">
      <h4>${esc(b.title)}</h4>
      <div class="card-foot">${badges}</div>
      ${sub ? `<div class="thread-sub">${sub}</div>` : ""}
    </div>
  </article>`;
}

function filteredBuilds() {
  const f = state.buildFilter;
  const list = (state.data.builds_all || []).filter((b) => {
    if (f.currentOnly && !b.is_current_patch) return false;
    if (f.source && b.source !== f.source) return false;
    if (f.stage && !(b.stage || []).includes(f.stage)) return false;
    if (f.cls && b.class_name !== f.cls) return false;
    if (f.text) {
      const hay = [b.title, b.author, b.class_name, b.class_zh, b.patch,
        SOURCE_LABELS[b.source], ...(b.tags || [])].join(" ").toLowerCase();
      if (!f.text.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  if (f.sort === "popularity") {
    list.sort((a, b) => (b.popularity ?? -1) - (a.popularity ?? -1));
  } else if (f.sort === "rank") {
    list.sort((a, b) => String(a.source).localeCompare(String(b.source)) || (a.rank ?? 99) - (b.rank ?? 99));
  } else {
    list.sort((a, b) => (a.updated_days_ago ?? 9999) - (b.updated_days_ago ?? 9999)
      || (b.popularity ?? -1) - (a.popularity ?? -1));
  }
  return list;
}

function renderClassStats() {
  const stats = (state.data.class_stats || []).slice(0, 8);
  const el = $("#classStats");
  if (!el) return;
  if (!stats.length) { el.innerHTML = ""; return; }
  const maxCount = Math.max(...stats.map((x) => x.count));
  el.innerHTML = `<h3 class="asc-stats-title">${esc(t("classStatsTitle"))}</h3>` + stats.map((x) => `
    <div class="asc-row">
      <span class="asc-name">${esc(classLabel(x))}</span>
      <span class="asc-bar"><span style="width:${Math.round((x.count / maxCount) * 100)}%"></span></span>
      <span class="asc-num">${esc(t("classCount", x.count))}${x.d2core_views ? ` · ${esc(t("d2coreViews", fmtViews(x.d2core_views)))}` : ""}</span>
    </div>`).join("");
}

function renderClassOptions() {
  const sel = $("#buildFilterClass");
  if (!sel || !state.data) return;
  const names = [...new Set((state.data.builds_all || []).map((b) => b.class_name).filter(Boolean))].sort();
  const zhOf = (n) => ((state.data.builds_all || []).find((b) => b.class_name === n) || {}).class_zh;
  sel.innerHTML = `<option value="">${esc(t("filterAllClasses"))}</option>`
    + names.map((n) => `<option value="${esc(n)}">${esc(state.lang === "en" || !zhOf(n) ? n : `${zhOf(n)} ${n}`)}</option>`).join("");
  sel.value = state.buildFilter.cls || "";
}

function initBuildFilters() {
  renderClassOptions();
  const bind = (id, key) => {
    $(id).addEventListener("input", (e) => {
      state.buildFilter[key] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
      renderBuilds(); fitSelects();
    });
  };
  bind("#buildFilterText", "text");
  bind("#buildFilterClass", "cls");
  bind("#buildFilterStage", "stage");
  bind("#buildFilterSource", "source");
  bind("#buildSort", "sort");
  bind("#buildFilterCurrent", "currentOnly");
}

/* ---------- BD 詳情抽屜 ---------- */
function relatedVideos(b) {
  const keys = [b.class_name, b.class_zh,
    ...String(b.title || "").split(/[\s/[\]()\-–—:：]+/).filter((w) => w.length >= 4)]
    .filter(Boolean).map((k) => k.toLowerCase());
  const all = ["zh", "en", "ja"].flatMap((l) => [
    ...(state.data[`videos_hot_${l}`] || []),
    ...(state.data[`videos_new_${l}`] || []),
  ]);
  const seen = new Set();
  return all.filter((v) => {
    if (seen.has(v.video_id)) return false;
    const t = String(v.title || "").toLowerCase();
    if (!keys.some((k) => t.includes(k))) return false;
    seen.add(v.video_id);
    return true;
  }).slice(0, 4);
}

function openDrawer(b) {
  state.drawerBuild = b;
  const rows = [
    [t("dSource"), SOURCE_LABELS[b.source] || b.source],
    [t("dClass"), classLabel(b)],
    [t("dStage"), (b.stage || []).map((st) => stageLabel(st)).join(t("joiner"))],
    [t("dAuthor"), b.author],
    [t("dSeason"), b.patch ? `${b.patch}${b.is_current_patch ? t("currentPatch") : t("oldPatch")}` : ""],
    [t("dUpdated"), [b.updated_date, fmtDaysAgo(b.updated_days_ago)].filter(Boolean).join(" · ")],
    [t("dViewsLikes"), (typeof b.view_count === "number" || typeof b.like_count === "number")
      ? `${typeof b.view_count === "number" ? fmtViews(b.view_count) : ""}${typeof b.like_count === "number" ? ` · ❤️ ${b.like_count.toLocaleString()}` : ""}` : ""],
    [t("dTags"), (b.tags || []).join(t("joiner"))],
  ].filter(([, v]) => v);
  const desc = String(b.description || "").trim();
  const vids = relatedVideos(b);
  $("#drawerBody").innerHTML = `
    <h3 class="drawer-title">${esc(b.title)}</h3>
    <dl class="drawer-rows">
      ${rows.map(([k, v]) => `<div class="drawer-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    ${desc ? `<h4 class="drawer-subtitle">${esc(t("drawerDescTitle"))}</h4><p class="drawer-desc">${esc(desc.slice(0, 600))}${desc.length > 600 ? "…" : ""}</p>` : ""}
    ${vids.length ? `<h4 class="drawer-subtitle">${esc(t("relatedVideos"))}</h4>
      <ul class="drawer-videos">${vids.map((v) => `
        <li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a>
        <span class="drawer-video-meta">${esc(v.channel)}${v.views != null ? ` · ${fmtViews(v.views)}` : ""}</span></li>`).join("")}
      </ul>` : ""}
    <a class="drawer-cta" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">
      ${esc(t("drawerCta", SOURCE_LABELS[b.source] || t("originSite")))}</a>`;
  $("#buildDrawer").classList.remove("hidden");
  $("#drawerBackdrop").classList.remove("hidden");
  $("#drawerClose").focus();
}

function closeDrawer() {
  state.drawerBuild = null;
  $("#buildDrawer").classList.add("hidden");
  $("#drawerBackdrop").classList.add("hidden");
}

function videoCard(v, rank) {
  const vid = esc(v.video_id);
  const labels = (v.labels || []).map((l) =>
    `<span class="badge badge-video">${esc(videoLabel(l))}</span>`).join("");
  return `<article class="video-card">
    <a class="thumb-link" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
      <img class="thumb" src="https://i.ytimg.com/vi/${vid}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">
      <span class="play-badge"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
      ${rank != null ? `<span class="rank-badge corner">${rank}</span>` : ""}
    </a>
    <div class="video-info">
      <h4><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a></h4>
      ${labels ? `<div class="card-foot">${labels}</div>` : ""}
      <div class="video-meta">
        <span class="lang-flag">${v.lang === "zh" ? esc(t("langFlagZh")) : v.lang === "ja" ? esc(t("langFlagJa")) : "EN"}</span>
        <span>${esc(v.channel)}</span>
        ${v.views != null ? `<span>👁 ${fmtViews(v.views)}</span>` : ""}
        ${v.date ? `<span>📅 ${esc(v.date)}</span>` : ""}
      </div>
    </div>
  </article>`;
}

document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && img.classList.contains("thumb")) img.style.visibility = "hidden";
}, true);

function renderBuilds() {
  const list = filteredBuilds();
  const total = (state.data.builds_all || []).length;
  const season = state.data.current_season;
  $("#buildHint").textContent = t("buildHint", total, list.length, season);
  $("#buildList").innerHTML = list.length
    ? list.map(buildCard).join("")
    : `<p class="empty-msg">${esc(t("noBuilds"))}</p>`;
}

function qualityFilter(list, only) {
  if (!only) return list;
  return list.filter((v) => (v.labels || []).some((l) => l === "實測" || l === "教學"));
}

function renderVideos() {
  const hot = qualityFilter(state.data[`videos_hot_${state.hotLang}`] || [], state.hotQualityOnly);
  const fresh = qualityFilter(state.data[`videos_new_${state.newLang}`] || [], state.newQualityOnly);
  $("#hotGrid").innerHTML = hot.length ? hot.map((v, i) => videoCard(v, i + 1)).join("")
    : `<p class="empty-msg">${esc(t("noQualityVideos"))}</p>`;
  $("#newGrid").innerHTML = fresh.length ? fresh.map((v) => videoCard(v)).join("")
    : `<p class="empty-msg">${esc(t("noQualityVideos"))}</p>`;
}

function renderBahamut() {
  const items = state.data.bahamut || [];
  $("#bahaList").innerHTML = items.length ? items.map((b, i) => `
    <div class="thread-item">
      <span class="thread-num">${i + 1}</span>
      <div class="thread-body">
        <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
        <div class="thread-sub"><span>👤 ${esc(b.author) || esc(t("anonymous"))}</span><span>🕒 ${esc(b.time)}</span></div>
      </div>
      ${b.replies ? `<span class="reply-badge">${esc(t("replies", b.replies))}</span>` : ""}
    </div>`).join("") : `<p class="empty-msg">${esc(t("noData"))}</p>`;
}

function renderTweets() {
  const items = state.data[`tweets_${state.tweetsLang}`] || [];
  $("#tweetList").innerHTML = items.length ? items.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openOnX"))}">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("") : `<p class="empty-msg">${esc(t("noData"))}</p>`;
}


/* ---------- 攻略錦集（每日熱門問答，中英雙版） ---------- */
function renderFaq() {
  const listEl = $("#faqList");
  if (!listEl || !state.data) return;
  const items = ((state.data.faq || {}).items || [])
    .slice().sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.id).localeCompare(String(a.id)));
  $("#faqMeta").textContent = items.length ? t("faqMeta", items.length, items[0].date) : "";
  const cats = ["", ...FAQ_CATEGORIES.filter((c) => items.some((i) => i.category === c))];
  $("#faqCats").innerHTML = cats.map((c) =>
    `<button class="pill${state.faqCat === c ? " active" : ""}" data-faq-cat="${esc(c)}">${esc(c ? faqCatLabel(c) : t("faqAll"))}</button>`).join("");
  const q = state.faqText.trim().toLowerCase();
  const list = items.filter((i) =>
    (!state.faqCat || i.category === state.faqCat) &&
    (!q || `${i.question} ${i.answer} ${i.question_en || ""} ${i.answer_en || ""}`.toLowerCase().includes(q)));
  if (!list.length) {
    listEl.innerHTML = `<p class="empty-msg">${esc(t("faqEmpty"))}</p>`;
    return;
  }
  let html = "";
  for (const cat of FAQ_CATEGORIES) {
    const group = list.filter((i) => i.category === cat);
    if (!group.length) continue;
    html += `<h3 class="group-title">${esc(faqCatLabel(cat))}（${group.length}）</h3>` + group.map((i) => `
      <article class="faq-item">
        <h4 class="faq-q">${esc(state.lang === "en" && i.question_en ? i.question_en : i.question)}</h4>
        <p class="faq-a">${esc(state.lang === "en" && i.answer_en ? i.answer_en : i.answer)}</p>
        <div class="faq-foot"><span>${esc(i.date)}</span>${(i.sources || []).map((src) =>
          `<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title || t("faqSource"))}</a>`).join("")}</div>
      </article>`).join("");
  }
  listEl.innerHTML = html;
}


/* ---------- 賽季介紹（歷代賽季，中英雙版） ---------- */
function seasonIntroHtml(text) {
  const lines = String(text || "").split(/\n+/).map((l) => l.trim()).filter(Boolean);
  let html = "", inList = false;
  for (const line of lines) {
    if (line.startsWith("- ") || line.startsWith("・")) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${esc(line.replace(/^(- |・)/, ""))}</li>`;
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<p>${esc(line)}</p>`;
    }
  }
  if (inList) html += "</ul>";
  return html;
}

function renderSeasons() {
  const box = $("#seasonsList");
  if (!box || !state.data) return;
  const list = ((state.data.seasons || {}).seasons || [])
    .slice().sort((a, b) => String(b.start_date || "").localeCompare(String(a.start_date || "")));
  const meta = $("#seasonsMeta");
  if (meta) meta.textContent = list.length ? t("seasonsMeta", list.length) : "";
  if (!list.length) { box.innerHTML = `<p class="empty-msg">${esc(t("seasonEmpty"))}</p>`; return; }
  box.innerHTML = list.map((it) => {
    const name = state.lang === "en" ? (it.name_en || it.name_zh) : (it.name_zh || it.name_en);
    const alt = state.lang === "en" ? it.name_zh : it.name_en;
    const intro = state.lang === "en" ? (it.intro_en || it.intro_zh) : (it.intro_zh || it.intro_en);
    const dates = `${it.start_date || ""} – ${it.end_date || ""}`;
    return `<article class="season-card">
      <div class="season-head">
        <h3>${esc(name || "")}${alt && alt !== name ? ` <span class="season-alt">${esc(alt)}</span>` : ""}</h3>
        ${it.end_date ? "" : `<span class="season-badge">${esc(t("seasonCurrent"))}</span>`}
      </div>
      <div class="season-meta">${it.version ? `${esc(it.version)} · ` : ""}${esc(dates)}</div>
      <div class="season-intro">${seasonIntroHtml(intro)}</div>
      <div class="faq-foot">${(it.sources || []).map((src) =>
        `<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title || t("faqSource"))}</a>`).join("")}</div>
    </article>`;
  }).join("");
}

function initFaq() {
  $("#faqCats").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-faq-cat]");
    if (!btn) return;
    state.faqCat = btn.dataset.faqCat;
    renderFaq();
  });
  $("#faqFilterText").addEventListener("input", (e) => {
    state.faqText = e.target.value;
    renderFaq();
  });
}

const STORY_SPOILER = {
  zh: {
    main: "本章回小說體長稿含主線關鍵劇情。未通關或不欲知曉劇情者請勿閱讀。繼續瀏覽即視為接受劇透。原創敘事改寫，非官方劇本。",
    dlc01: "本卷為擴充《憎恨之軀》（Vessel of Hatred）。含本篇終章之後奈芮爾、納罕圖與憎恨先驅關鍵走向。未通關本篇或 DLC、或不欲劇透者請勿閱讀。原創敘事改寫，非官方劇本。",
    dlc02: "本卷為擴充《憎恨之王》（Lord of Hatred）。含納罕圖餘燼至斯科沃斯創生之池與墨菲斯托真身。未通關前卷或 DLC、或不欲劇透者請勿閱讀。原創敘事改寫，非官方劇本。",
  },
  en: {
    main: "This serialized retelling contains key main-campaign plot points. Do not read if you have not finished the campaign or wish to avoid spoilers. Continuing means you accept spoilers. An original narrative retelling, not an official script.",
    dlc01: "This volume covers the Vessel of Hatred expansion: Neyrelle, Nahantu, and the Harbinger of Hatred after the main finale. Do not read if you have not finished the campaign or the DLC. An original narrative retelling, not an official script.",
    dlc02: "This volume covers the Lord of Hatred expansion, from the embers of Nahantu to the Pool of Creation on Skovos and Mephisto unveiled. Do not read if you have not finished the previous volumes. An original narrative retelling, not an official script.",
  },
};

let storyState = { data: null, volumeId: "main" };

function renderStoryVolume(volumeId) {
  const body = $("#storyBody");
  const toc = $("#storyToc");
  const meta = $("#storyMeta");
  const bar = $("#storyVolumeBar");
  const blurb = $("#storyVolumeBlurb");
  const spoilerText = $("#storySpoilerText");
  if (!body || !storyState.data) return;

  const story = storyState.data;
  const volumes = Array.isArray(story.volumes) && story.volumes.length
    ? story.volumes
    : [{
        id: "main",
        title: "本篇",
        short_title: "本篇",
        blurb: "",
        chapters: story.chapters || [],
        chapter_count: (story.chapters || []).length,
      }];

  const vol = volumes.find((v) => v.id === volumeId) || volumes[0];
  storyState.volumeId = vol.id;
  const chapters = vol.chapters || [];

  if (bar) {
    bar.innerHTML = volumes.map((v) =>
      `<button type="button" class="story-volume-btn${v.id === vol.id ? " active" : ""}" data-volume="${esc(v.id)}" role="tab" aria-selected="${v.id === vol.id ? "true" : "false"}">${esc(v.short_title || v.title)}</button>`
    ).join("");
  }
  const volShort = (state.lang === "en" && (vol.short_title_en || vol.title_en)) || vol.short_title || vol.title;
  const volBlurb = (state.lang === "en" && vol.blurb_en) || vol.blurb;
  if (blurb) {
    if (volBlurb) {
      blurb.hidden = false;
      blurb.textContent = volBlurb;
    } else {
      blurb.hidden = true;
      blurb.textContent = "";
    }
  }
  if (spoilerText) {
    spoilerText.textContent = (STORY_SPOILER[state.lang] || STORY_SPOILER.zh)[vol.id] || STORY_SPOILER.zh.main;
  }

  if (!chapters.length) {
    toc.innerHTML = "";
    body.innerHTML = `<p class="empty-msg">${esc(t("storyEmpty"))}</p>`;
    if (meta) meta.textContent = t("storyNotBuilt");
    return;
  }

  const totalCh = volumes.reduce((n, v) => n + (v.chapter_count || (v.chapters || []).length), 0);
  if (meta) {
    meta.textContent = volumes.length > 1
      ? t("storyMetaVol", volShort, chapters.length, totalCh)
      : t("storyMeta", story.chapter_count || chapters.length);
  }

  const tocLabel = vol.id === "main" ? t("storyToc") : t("storyTocVol", volShort);
  toc.innerHTML = `<h3 class="story-toc-title">${tocLabel}</h3><ol class="story-toc-list">${
    chapters.map((c) => `<li><a href="#${esc(c.id)}">${esc((state.lang === "en" && c.title_en) || c.title_zh || c.title)}</a></li>`).join("")
  }</ol>`;
  body.innerHTML = chapters.map((c) =>
    `<section class="story-chapter" id="${esc(c.id)}">
      <div class="story-chapter-inner">${(state.lang === "en" && c.html_en) || c.html_zh || c.html}</div>
      <a class="story-back-toc" href="#storyToc">${esc(t("storyBackToc"))}</a>
    </section>`
  ).join("");
}

async function loadStory() {
  const body = $("#storyBody");
  const toc = $("#storyToc");
  const meta = $("#storyMeta");
  if (!body) return;
  try {
    const res = await fetch("data/story.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    storyState.data = await res.json();
    renderStoryVolume(storyState.volumeId || "main");
  } catch (err) {
    if (toc) toc.innerHTML = "";
    body.innerHTML = `<p class="empty-msg">${esc(t("storyLoadFailed"))}</p>`;
    if (meta) meta.textContent = t("storyFailedMeta");
    console.warn("story load failed", err);
  }
}

function renderMeta() {
  const meta = state.data.meta || {};
  const map = {
    builds: ["builds_maxroll", "builds_mobalytics", "builds_d2core"],
    videos_hot: ["videos_hot_zh", "videos_hot_en", "videos_hot_ja"],
    videos_new: ["videos_new_zh", "videos_new_en", "videos_new_ja"],
    bahamut: ["bahamut"],
    tweets: ["tweets_zh", "tweets_en", "tweets_ja"],
  };
  $$("[data-meta]").forEach((el) => {
    const times = (map[el.dataset.meta] || []).map((k) => meta[k]).filter(Boolean);
    el.textContent = times.length ? t("lastUpdated", times.sort().reverse()[0]) : t("notUpdated");
  });
  if (meta._last_run) $("#lastRun").textContent = t("lastRun", meta._last_run);
}

function localSearch(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return null;
  const words = q.split(/\s+/);
  const m = (item, keys) => {
    const hay = keys.map((k) => Array.isArray(item[k]) ? item[k].join(" ") : String(item[k] || "")).join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  };
  const builds = (state.data.builds_all || [])
    .filter((b) => m(b, ["title", "author", "source", "class_name", "class_zh", "classes", "tags", "patch"])).slice(0, 30);
  const hot = [...(state.data.videos_hot_zh || []), ...(state.data.videos_hot_en || []), ...(state.data.videos_hot_ja || [])]
    .filter((v) => m(v, ["title", "channel", "lang", "labels"])).slice(0, 20);
  const fresh = [...(state.data.videos_new_zh || []), ...(state.data.videos_new_en || []), ...(state.data.videos_new_ja || [])]
    .filter((v) => m(v, ["title", "channel", "lang", "labels"])).slice(0, 20);
  const baha = (state.data.bahamut || [])
    .filter((b) => m(b, ["title", "snippet", "author", "source"])).slice(0, 20);
  const tweets = [...(state.data.tweets_zh || []), ...(state.data.tweets_en || []), ...(state.data.tweets_ja || [])]
    .filter((t) => m(t, ["text", "author", "author_name"]))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 20);
  return { builds, hot, new: fresh, bahamut: baha, tweets, total: builds.length + hot.length + fresh.length + baha.length + tweets.length };
}

async function doSearch(q) {
  q = q.trim();
  if (!q) return;
  const r = localSearch(q);
  $("#searchTitle").textContent = t("searchTitle", q, r.total);
  let html = "";
  if (r.builds.length) html += `<h3 class="group-title">${esc(t("groupBuilds"))}（${r.builds.length}）</h3><div class="build-list">${r.builds.map(buildCard).join("")}</div>`;
  if (r.hot.length) html += `<h3 class="group-title">${esc(t("groupHot"))}（${r.hot.length}）</h3><div class="video-grid">${r.hot.map((v) => videoCard(v)).join("")}</div>`;
  if (r.new.length) html += `<h3 class="group-title">${esc(t("groupNew"))}（${r.new.length}）</h3><div class="video-grid">${r.new.map((v) => videoCard(v)).join("")}</div>`;
  if (r.bahamut.length) html += `<h3 class="group-title">${esc(t("groupBahamut"))}（${r.bahamut.length}）</h3><div class="thread-list">${r.bahamut.map((b) => `
    <div class="thread-item"><div class="thread-body">
      <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
      <div class="thread-sub"><span>👤 ${esc(b.author) || esc(t("anonymous"))}</span><span>🕒 ${esc(b.time)}</span></div>
    </div></div>`).join("")}</div>`;
  if (r.tweets.length) html += `<h3 class="group-title">${esc(t("groupTweets"))}（${r.tweets.length}）</h3><div class="tweet-list">${r.tweets.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openOnX"))}">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("")}</div>`;
  $("#searchResults").innerHTML = html || `<p class="no-result">${esc(t("noResults", q))}</p>`;
  switchView("search");
}

function switchView(name) {
  if (name !== "search") state.activeTab = name;
  $$(".view").forEach((el) => el.classList.add("hidden"));
  const view = $(`#view-${name}`);
  if (view) view.classList.remove("hidden");
  $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
}
window.switchView = switchView;

document.addEventListener("DOMContentLoaded", async () => {
  applyStaticI18n();
  $$("[data-site-lang]").forEach((btn) =>
    btn.addEventListener("click", () => setLang(btn.dataset.siteLang)));
  state.data = await (await fetch("data/site.json")).json();
  initBuildFilters();
  initFaq();
  renderAll();
  await loadStory();
  fitSelects();

  $$(".tab").forEach((t) => t.addEventListener("click", () => switchView(t.dataset.tab)));

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".build-card[data-build-id]");
    if (card) {
      const b = (state.data.builds_all || []).find((x) => x.id === card.dataset.buildId);
      if (b) openDrawer(b);
      return;
    }
    const volBtn = e.target.closest(".story-volume-btn");
    if (volBtn) {
      renderStoryVolume(volBtn.dataset.volume);
      const tocEl = $("#storyToc");
      if (tocEl) tocEl.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const pill = e.target.closest(".pill");
    if (!pill || !pill.closest(".pill-group")?.dataset.langFor) return;
    const group = pill.closest(".pill-group");
    group.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state[`${group.dataset.langFor}Lang`] = pill.dataset.lang;
    renderVideos(); renderTweets();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
    if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("build-card")) {
      e.preventDefault();
      const b = (state.data.builds_all || []).find((x) => x.id === e.target.dataset.buildId);
      if (b) openDrawer(b);
    }
  });
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  $("#hotQualityOnly").addEventListener("change", (e) => { state.hotQualityOnly = e.target.checked; renderVideos(); });
  $("#newQualityOnly").addEventListener("change", (e) => { state.newQualityOnly = e.target.checked; renderVideos(); });

  $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); doSearch($("#searchInput").value); });
  $("#clearSearch").addEventListener("click", () => { $("#searchInput").value = ""; switchView(state.activeTab); });

  switchView(state.activeTab);
});
