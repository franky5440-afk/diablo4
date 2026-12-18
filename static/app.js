const SOURCE_LABELS = {
  d2core: "暗黑核 d2core",
  mobalytics: "Mobalytics",
  maxroll: "Maxroll",
};
const STAGE_LABELS = { starter: "開荒", leveling: "練等", endgame: "終局" };

const state = {
  data: null,
  hotLang: "zh", newLang: "zh", tweetsLang: "zh",
  activeTab: "builds",
  buildFilter: { text: "", cls: "", stage: "", source: "", currentOnly: true, sort: "updated" },
  hotQualityOnly: false, newQualityOnly: false,
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s == null ? "" : String(s);
  return d.innerHTML.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function fmtViews(n) {
  if (typeof n !== "number") return "";
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, "") + " 萬觀看";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K 觀看";
  return n + " 觀看";
}

function fmtDaysAgo(n) {
  if (typeof n !== "number") return "";
  if (n <= 0) return "今天更新";
  if (n === 1) return "昨天更新";
  return `${n} 天前更新`;
}

const EXT_ICON = '<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>';

function buildCard(b) {
  const badges = [
    `<span class="badge badge-source badge-${esc(b.source)}">${esc(SOURCE_LABELS[b.source] || b.source)}</span>`,
    b.patch ? `<span class="badge ${b.is_current_patch ? "badge-patch" : "badge-stale"}">${esc(b.patch)}${b.is_current_patch ? "" : "（舊版）"}</span>` : "",
    ...(b.stage || []).map((st) => `<span class="badge badge-stage">${esc(STAGE_LABELS[st] || st)}</span>`),
  ].join("");
  const sub = [
    b.class_name ? `<span>${esc(b.class_zh ? `${b.class_zh} ${b.class_name}` : b.class_name)}</span>` : "",
    b.author ? `<span>👤 ${esc(b.author)}</span>` : "",
    typeof b.updated_days_ago === "number" ? `<span>🕒 ${fmtDaysAgo(b.updated_days_ago)}</span>` : "",
    typeof b.view_count === "number" ? `<span>👁 ${fmtViews(b.view_count)}</span>` : "",
    typeof b.like_count === "number" ? `<span>❤️ ${b.like_count.toLocaleString()}</span>` : "",
  ].filter(Boolean).join("");
  const stale = b.is_current_patch === false ? " is-stale" : "";
  return `<article class="build-card${stale}" data-build-id="${esc(b.id)}" tabindex="0" role="button" aria-label="查看 BD 詳情：${esc(b.title)}">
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
  el.innerHTML = `<h3 class="asc-stats-title">主流職業（跨三來源出現次數）</h3>` + stats.map((x) => `
    <div class="asc-row">
      <span class="asc-name">${esc(x.class_zh ? `${x.class_zh} ${x.class_name}` : x.class_name)}</span>
      <span class="asc-bar"><span style="width:${Math.round((x.count / maxCount) * 100)}%"></span></span>
      <span class="asc-num">${x.count} 次${x.d2core_views ? ` · d2core 觀看 ${fmtViews(x.d2core_views)}` : ""}</span>
    </div>`).join("");
}

function initBuildFilters() {
  const sel = $("#buildFilterClass");
  const names = [...new Set((state.data.builds_all || []).map((b) => b.class_name).filter(Boolean))].sort();
  const zhOf = (n) => ((state.data.builds_all || []).find((b) => b.class_name === n) || {}).class_zh;
  sel.innerHTML = '<option value="">全部職業</option>'
    + names.map((n) => `<option value="${esc(n)}">${esc(zhOf(n) ? `${zhOf(n)} ${n}` : n)}</option>`).join("");
  const bind = (id, key) => {
    $(id).addEventListener("input", (e) => {
      state.buildFilter[key] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
      renderBuilds();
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
  const rows = [
    ["來源", SOURCE_LABELS[b.source] || b.source],
    ["職業", b.class_name ? (b.class_zh ? `${b.class_zh} ${b.class_name}` : b.class_name) : ""],
    ["階段", (b.stage || []).map((st) => STAGE_LABELS[st] || st).join("、")],
    ["作者", b.author],
    ["Season", b.patch ? `${b.patch}${b.is_current_patch ? "（當季）" : "（舊版）"}` : ""],
    ["更新", [b.updated_date, fmtDaysAgo(b.updated_days_ago)].filter(Boolean).join(" · ")],
    ["觀看／按讚", (typeof b.view_count === "number" || typeof b.like_count === "number")
      ? `${typeof b.view_count === "number" ? fmtViews(b.view_count) : ""}${typeof b.like_count === "number" ? ` · ❤️ ${b.like_count.toLocaleString()}` : ""}` : ""],
    ["標籤", (b.tags || []).join("、")],
  ].filter(([, v]) => v);
  const desc = String(b.description || "").trim();
  const vids = relatedVideos(b);
  $("#drawerBody").innerHTML = `
    <h3 class="drawer-title">${esc(b.title)}</h3>
    <dl class="drawer-rows">
      ${rows.map(([k, v]) => `<div class="drawer-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    ${desc ? `<h4 class="drawer-subtitle">構築摘要（來源站簡介）</h4><p class="drawer-desc">${esc(desc.slice(0, 600))}${desc.length > 600 ? "…" : ""}</p>` : ""}
    ${vids.length ? `<h4 class="drawer-subtitle">相關影片</h4>
      <ul class="drawer-videos">${vids.map((v) => `
        <li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a>
        <span class="drawer-video-meta">${esc(v.channel)}${v.views != null ? ` · ${fmtViews(v.views)}` : ""}</span></li>`).join("")}
      </ul>` : ""}
    <a class="drawer-cta" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">
      去 ${esc(SOURCE_LABELS[b.source] || "原站")} 看完整攻略 ↗</a>`;
  $("#buildDrawer").classList.remove("hidden");
  $("#drawerBackdrop").classList.remove("hidden");
  $("#drawerClose").focus();
}

function closeDrawer() {
  $("#buildDrawer").classList.add("hidden");
  $("#drawerBackdrop").classList.add("hidden");
}

function videoCard(v, rank) {
  const vid = esc(v.video_id);
  const labels = (v.labels || []).map((l) =>
    `<span class="badge badge-video">${esc(l)}</span>`).join("");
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
        <span class="lang-flag">${v.lang === "zh" ? "中文" : v.lang === "ja" ? "日文" : "EN"}</span>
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
  $("#buildHint").textContent =
    `三來源合併 ${total} 筆，篩選後 ${list.length} 筆${season ? `；當季為 Season ${season}，舊季資料預設隱藏` : ""}。點卡片看摘要，再決定要不要去原站抄作業。`;
  $("#buildList").innerHTML = list.length
    ? list.map(buildCard).join("")
    : '<p class="empty-msg">沒有符合篩選的 BD，試著放寬條件（例如取消「只看當季」）。</p>';
}

function qualityFilter(list, only) {
  if (!only) return list;
  return list.filter((v) => (v.labels || []).some((l) => l === "實測" || l === "教學"));
}

function renderVideos() {
  const hot = qualityFilter(state.data[`videos_hot_${state.hotLang}`] || [], state.hotQualityOnly);
  const fresh = qualityFilter(state.data[`videos_new_${state.newLang}`] || [], state.newQualityOnly);
  $("#hotGrid").innerHTML = hot.length ? hot.map((v, i) => videoCard(v, i + 1)).join("")
    : '<p class="empty-msg">此區沒有實測／教學標籤的影片，取消勾選看全部。</p>';
  $("#newGrid").innerHTML = fresh.length ? fresh.map((v) => videoCard(v)).join("")
    : '<p class="empty-msg">此區沒有實測／教學標籤的影片，取消勾選看全部。</p>';
}

function renderBahamut() {
  const items = state.data.bahamut || [];
  $("#bahaList").innerHTML = items.length ? items.map((b, i) => `
    <div class="thread-item">
      <span class="thread-num">${i + 1}</span>
      <div class="thread-body">
        <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
        <div class="thread-sub"><span>👤 ${esc(b.author) || "匿名"}</span><span>🕒 ${esc(b.time)}</span></div>
      </div>
      ${b.replies ? `<span class="reply-badge">回應 ${esc(b.replies)}</span>` : ""}
    </div>`).join("") : '<p class="empty-msg">尚無資料。</p>';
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
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="在 X 開啟">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("") : '<p class="empty-msg">尚無資料。</p>';
}

const STORY_SPOILER = {
  main: "本章回小說體長稿含主線關鍵劇情。未通關或不欲知曉劇情者請勿閱讀。繼續瀏覽即視為接受劇透。原創敘事改寫，非官方劇本。",
  dlc01: "本卷為擴充《憎恨之軀》（Vessel of Hatred）。含本篇終章之後奈芮爾、納罕圖與憎恨先驅關鍵走向。未通關本篇或 DLC、或不欲劇透者請勿閱讀。原創敘事改寫，非官方劇本。",
  dlc02: "本卷為擴充《憎恨之王》（Lord of Hatred）。含納罕圖餘燼至斯科沃斯創生之池與墨菲斯托真身。未通關前卷或 DLC、或不欲劇透者請勿閱讀。原創敘事改寫，非官方劇本。",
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
  if (blurb) {
    if (vol.blurb) {
      blurb.hidden = false;
      blurb.textContent = vol.blurb;
    } else {
      blurb.hidden = true;
      blurb.textContent = "";
    }
  }
  if (spoilerText) {
    spoilerText.textContent = STORY_SPOILER[vol.id] || STORY_SPOILER.main;
  }

  if (!chapters.length) {
    toc.innerHTML = "";
    body.innerHTML = '<p class="empty-msg">劇情小說尚無章節。</p>';
    if (meta) meta.textContent = "尚未建置";
    return;
  }

  const totalCh = volumes.reduce((n, v) => n + (v.chapter_count || (v.chapters || []).length), 0);
  if (meta) {
    meta.textContent = volumes.length > 1
      ? `${vol.short_title || vol.title}｜${chapters.length} 章（全站 ${totalCh} 章）`
      : `${story.chapter_count || chapters.length} 章`;
  }

  const tocLabel = vol.id === "main" ? "章回目錄" : `${vol.short_title || vol.title}｜章回目錄（請先讀導讀）`;
  toc.innerHTML = `<h3 class="story-toc-title">${tocLabel}</h3><ol class="story-toc-list">${
    chapters.map((c) => `<li><a href="#${esc(c.id)}">${esc(c.title)}</a></li>`).join("")
  }</ol>`;
  body.innerHTML = chapters.map((c) =>
    `<section class="story-chapter" id="${esc(c.id)}">
      <div class="story-chapter-inner">${c.html}</div>
      <a class="story-back-toc" href="#storyToc">↑ 回目錄</a>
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
    body.innerHTML = '<p class="empty-msg">劇情小說載入失敗，請重新整理頁面後再試。</p>';
    if (meta) meta.textContent = "載入失敗";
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
    el.textContent = times.length ? `最後更新：${times.sort().reverse()[0]}` : "尚未更新";
  });
  if (meta._last_run) $("#lastRun").textContent = `上次完整掃描：${meta._last_run}`;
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
  $("#searchTitle").textContent = `「${q}」搜尋結果：共 ${r.total} 筆`;
  let html = "";
  if (r.builds.length) html += `<h3 class="group-title">Build（${r.builds.length}）</h3><div class="build-list">${r.builds.map(buildCard).join("")}</div>`;
  if (r.hot.length) html += `<h3 class="group-title">熱門影片（${r.hot.length}）</h3><div class="video-grid">${r.hot.map((v) => videoCard(v)).join("")}</div>`;
  if (r.new.length) html += `<h3 class="group-title">最新影片（${r.new.length}）</h3><div class="video-grid">${r.new.map((v) => videoCard(v)).join("")}</div>`;
  if (r.bahamut.length) html += `<h3 class="group-title">巴哈討論（${r.bahamut.length}）</h3><div class="thread-list">${r.bahamut.map((b) => `
    <div class="thread-item"><div class="thread-body">
      <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
      <div class="thread-sub"><span>👤 ${esc(b.author) || "匿名"}</span><span>🕒 ${esc(b.time)}</span></div>
    </div></div>`).join("")}</div>`;
  if (r.tweets.length) html += `<h3 class="group-title">X 推文（${r.tweets.length}）</h3><div class="tweet-list">${r.tweets.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="在 X 開啟">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("")}</div>`;
  $("#searchResults").innerHTML = html || `<p class="no-result">找不到符合「${esc(q)}」的內容。</p>`;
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
  state.data = await (await fetch("data/site.json")).json();
  initBuildFilters();
  renderClassStats(); renderBuilds();
  renderVideos(); renderBahamut(); renderTweets(); renderMeta();
  await loadStory();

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
    if (!pill) return;
    const group = pill.closest(".pill-group");
    if (!group) return;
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
