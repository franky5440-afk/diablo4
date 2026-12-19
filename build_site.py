#!/usr/bin/env python3
"""Build static Pages artifact: merge JSON data + convert story MD → HTML JSON.

BD 正規化（比照 poe2 決策層重構）只發生在產出的 site.json，不回寫 data/ 快照：
- builds_all：三來源合併，每筆加 class_name / class_zh / stage /
  updated_days_ago / is_current_patch / season / popularity
- class_stats：職業跨來源出現次數 + d2core 觀看/按讚加總
- 影片加 labels（標題關鍵字標籤）
app.py 本機版 import enrich() 共用同一套邏輯。
"""
import html
import json
import re
import shutil
from collections import Counter, defaultdict
from datetime import date, datetime, timezone
from pathlib import Path

try:
    import markdown as md_lib
    MD = md_lib.Markdown(extensions=["tables", "fenced_code", "nl2br", "sane_lists"])
    HAS_MD = True
except ImportError:
    MD = None
    HAS_MD = False

BASE = Path(__file__).resolve().parent
DATA = BASE / "data"
SITE = BASE / "site"
STORY_SRC = BASE / "content" / "story"
DLC01_SRC = STORY_SRC / "dlc01"
DLC02_SRC = STORY_SRC / "dlc02"

SECTIONS = [
    "builds_d2core", "builds_mobalytics", "builds_maxroll",
    "videos_hot_zh", "videos_hot_en", "videos_hot_ja",
    "videos_new_zh", "videos_new_en", "videos_new_ja",
    "bahamut",
    "tweets_zh", "tweets_en", "tweets_ja",
    "faq",
    "seasons",
    "meta",
]


def chapter_id(filename: str, prefix: str = "ch") -> str:
    stem = Path(filename).stem
    m = re.match(r"^(\d+)", stem)
    return f"{prefix}-{m.group(1)}" if m else f"{prefix}-{stem}"


def chapter_title(text: str, fallback: str) -> str:
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].strip()
    return fallback


# Reader-facing chapter order（對齊 nioh3 STORY_PUBLISH）.
# 全稿_上站用.md / README.md stay in content/story for maintenance only.
STORY_PUBLISH = [
    "00_導讀.md",
    "01_序章_漂泊.md",
    "02_第一幕_冰冷如鐵的信仰.md",
    "03_第二幕_利刃再度翻絞.md",
    "04_第三幕_惡魔在人間.md",
    "05_第四幕_風暴將至.md",
    "06_第五幕_高昂的代價.md",
    "07_第六幕_與造物主共舞.md",
    "08_終章_無法癒合的傷.md",
]

# DLC01《憎恨之軀》reader chapters. Skip 全稿.
DLC01_PUBLISH = [
    "00_導讀.md",
    "01_追石入林.md",
    "02_靈界之心.md",
    "03_陵墓與背叛.md",
    "04_憎恨先驅.md",
]

# DLC02《憎恨之王》reader chapters. Skip README + 全稿.
DLC02_PUBLISH = [
    "00_導讀.md",
    "01_焚檔與偽先知.md",
    "02_骨刃與天使.md",
    "03_犧牲與斷頭.md",
    "04_創生之池.md",
]


def _strip_editor_notes(raw: str) -> str:
    """Drop any leaked 「本節依據」 editor blocks from chapter bodies."""
    # Split on markdown heading / bold markers that start 本節依據
    parts = re.split(r"(?m)^(?:#{1,6}\s*|\*\*|__)本節依據.*$", raw)
    if len(parts) == 1:
        return raw
    # Keep only the body before the first 本節依據 marker
    return parts[0].rstrip() + "\n"


def _load_chapters(src: Path, filenames: list, id_prefix: str = "ch") -> list:
    chapters = []
    for fname in filenames:
        path = src / fname
        if not path.exists():
            continue
        raw = _strip_editor_notes(path.read_text(encoding="utf-8"))
        title = chapter_title(raw, Path(fname).stem)
        MD.reset()
        html = MD.convert(raw)
        # 英文版鏡像在 content/story/en/（同相對路徑同檔名），缺檔 fallback 中文
        en_path = STORY_SRC / "en" / path.relative_to(STORY_SRC)
        title_en, html_en = title, html
        if en_path.exists():
            raw_en = _strip_editor_notes(en_path.read_text(encoding="utf-8"))
            title_en = chapter_title(raw_en, title)
            MD.reset()
            html_en = MD.convert(raw_en)
        chapters.append({
            "id": chapter_id(fname, prefix=id_prefix),
            "file": fname,
            "title": title,
            "html": html,
            "title_zh": title,
            "html_zh": html,
            "title_en": title_en,
            "html_en": html_en,
        })
    return chapters


def build_story() -> dict:
    """Convert published chapter markdown → HTML payload for 劇情小說 tab.

    Schema (volumes): one JSON for a single loadStory() call.
      {
        title, subtitle,
        volumes: [ { id, title, short_title, blurb, chapters, chapter_count }, … ],
        chapters,          # backward-compat alias = 本篇 chapters
        chapter_count      # 本篇章數
      }

    Picks reader lists only; skips 全稿 / README / 目錄大綱／99／本節依據.
    """
    empty = {
        "title": "暗黑破壞神4｜章回小說",
        "subtitle": "原創敘事改寫 · 非官方劇本",
        "volumes": [{
            "id": "main",
            "title": "本篇",
            "short_title": "本篇",
            "blurb": "",
            "chapters": [],
            "chapter_count": 0,
        }],
        "chapters": [],
        "chapter_count": 0,
    }
    if not STORY_SRC.is_dir():
        empty["error"] = "content/story 目錄不存在"
        return empty
    if not HAS_MD:
        empty["error"] = "缺少 markdown 套件，無法建置劇情"
        return empty

    main_chapters = _load_chapters(STORY_SRC, STORY_PUBLISH, id_prefix="ch")
    dlc01_chapters = _load_chapters(DLC01_SRC, DLC01_PUBLISH, id_prefix="dlc01")
    dlc02_chapters = _load_chapters(DLC02_SRC, DLC02_PUBLISH, id_prefix="dlc02")

    if not main_chapters and not dlc01_chapters and not dlc02_chapters:
        return empty

    volumes = [
        {
            "id": "main",
            "title": "本篇",
            "short_title": "本篇",
            "title_en": "Main Campaign",
            "short_title_en": "Main",
            "blurb": "涅維斯克漂泊 → 憎恨王座與終章餘燼",
            "blurb_en": "From drifting into Nevesk to the Throne of Hatred and the embers of the finale",
            "chapters": main_chapters,
            "chapter_count": len(main_chapters),
        },
        {
            "id": "dlc01",
            "title": "DLC01 憎恨之軀",
            "short_title": "憎恨之軀",
            "title_en": "DLC01 Vessel of Hatred",
            "short_title_en": "Vessel of Hatred",
            "blurb": "奈芮爾攜石入納罕圖 → 憎恨先驅與崔凡克終幕",
            "blurb_en": "Neyrelle carries the stone into Nahantu, toward the Harbinger of Hatred and the finale at Travincal",
            "chapters": dlc01_chapters,
            "chapter_count": len(dlc01_chapters),
        },
        {
            "id": "dlc02",
            "title": "DLC02 憎恨之王",
            "short_title": "憎恨之王",
            "title_en": "DLC02 Lord of Hatred",
            "short_title_en": "Lord of Hatred",
            "blurb": "納罕圖餘燼 → 斯科沃斯創生之池與墨菲斯托真身",
            "blurb_en": "From the embers of Nahantu to the Pool of Creation on Skovos and Mephisto unveiled",
            "chapters": dlc02_chapters,
            "chapter_count": len(dlc02_chapters),
        },
    ]

    return {
        "title": "暗黑破壞神4｜章回小說",
        "subtitle": "原創敘事改寫 · 非官方劇本 · 含本篇與 DLC",
        "volumes": volumes,
        # Backward compatible: flat chapters = 本篇 only
        "chapters": main_chapters,
        "chapter_count": len(main_chapters),
    }


# ---------------------------------------------------------------- BD 正規化
# 職業中英對照（d2core classes/tags 是中文，Maxroll/Mobalytics 是英文）
CLASS_ZH_EN = {
    "野蠻人": "Barbarian", "德魯伊": "Druid", "死靈法師": "Necromancer",
    "遊俠": "Rogue", "法師": "Sorcerer", "魂靈師": "Spiritborn",
    "術士": "Warlock", "聖騎士": "Paladin",
}
CLASS_EN_ZH = {en: zh for zh, en in CLASS_ZH_EN.items()}

STAGE_TAGS = {
    "endgame": "endgame", "end game": "endgame", "終局": "endgame",
    "leveling": "leveling", "練等": "leveling",
    "starter": "starter", "league starter": "starter", "開荒": "starter",
}

# 影片標題關鍵字標籤（中英日）；順序即顯示順序
VIDEO_LABELS = [
    ("實測", ["實測", "實戰", "tested", "実測", "検証"]),
    ("開荒", ["開荒", "開服", "league start", "season start", "starter", "シーズン開始"]),
    ("懶人包", ["懶人包", "新手", "入坑", "beginner", "初心者", "入門"]),
    ("終局", ["終局", "endgame", "end game", "エンドゲーム", "pit", "boss"]),
    ("教學", ["教學", "解析", "怎麼", "how to", "tutorial", "guide", "解説", "やり方"]),
]

BUILD_SECTIONS = ("builds_d2core", "builds_mobalytics", "builds_maxroll")


def parse_date(raw):
    """updated 可能是 'Dec 05, 2026' / 'November 7, 2026' / ISO / d2core 毫秒 timestamp。"""
    if raw is None or raw == "":
        return None
    if isinstance(raw, (int, float)):
        ts = raw / 1000 if raw > 10_000_000_000 else raw
        try:
            return datetime.fromtimestamp(ts, tz=timezone.utc).date()
        except (OverflowError, OSError, ValueError):
            return None
    s = str(raw).strip()
    for fmt in ("%b %d, %Y", "%B %d, %Y", "%Y-%m-%d"):
        try:
            return datetime.strptime(s, fmt).date()
        except ValueError:
            continue
    m = re.match(r"(\d{4}-\d{2}-\d{2})", s)
    if m:
        try:
            return date.fromisoformat(m.group(1))
        except ValueError:
            return None
    return None


def season_num(patch):
    m = re.search(r"[Ss]eason\s*(\d+)", patch or "")
    return int(m.group(1)) if m else None


def normalize_build(b, current_season, today):
    out = dict(b)
    tags = b.get("tags") or []
    classes = b.get("classes") or []
    # 職業：classes 優先（Maxroll classes 放的是 Endgame，職業在 tags）
    class_name = next((c for c in classes if c in CLASS_EN_ZH), None)
    if not class_name:
        class_name = next((CLASS_ZH_EN[c] for c in classes if c in CLASS_ZH_EN), None)
    if not class_name:
        class_name = next((t for t in tags if t in CLASS_EN_ZH), None)
    if not class_name:
        class_name = next((CLASS_ZH_EN[t] for t in tags if t in CLASS_ZH_EN), None)
    out["class_name"] = class_name
    out["class_zh"] = CLASS_EN_ZH.get(class_name or "")
    out["stage"] = sorted({STAGE_TAGS[t.lower()] for t in tags if t.lower() in STAGE_TAGS}
                          | {STAGE_TAGS[c.lower()] for c in classes if c.lower() in STAGE_TAGS})
    updated = parse_date(b.get("updated")) or parse_date(b.get("found_date"))
    out["updated_date"] = updated.isoformat() if updated else None
    out["updated_days_ago"] = max((today - updated).days, 0) if updated else None
    season = season_num(b.get("patch"))
    out["season"] = season
    out["is_current_patch"] = bool(season and current_season and season >= current_season)
    # 熱度：d2core 觀看+按讚，其餘來源無此數據以 rank 反推不了，留 None 排序時墊底
    views, likes = b.get("view_count"), b.get("like_count")
    out["popularity"] = (views or 0) + (likes or 0) * 100 if (views or likes) else None
    return out


def video_labels(title):
    t = (title or "").lower()
    return [label for label, kws in VIDEO_LABELS if any(k in t for k in kws)]


def enrich(merged, today=None):
    today = today or date.today()
    seasons = [season_num(b.get("patch")) for s in BUILD_SECTIONS for b in (merged.get(s) or [])]
    seasons = [n for n in seasons if n]
    current_season = max(seasons) if seasons else None
    merged["current_season"] = current_season

    builds_all = [normalize_build(b, current_season, today)
                  for s in BUILD_SECTIONS for b in (merged.get(s) or [])]
    merged["builds_all"] = builds_all

    counts = Counter(b["class_name"] for b in builds_all if b.get("class_name"))
    views = defaultdict(int)
    likes = defaultdict(int)
    for b in builds_all:
        if b.get("class_name") and b.get("source") == "d2core":
            views[b["class_name"]] += b.get("view_count") or 0
            likes[b["class_name"]] += b.get("like_count") or 0
    merged["class_stats"] = [
        {"class_name": cls, "class_zh": CLASS_EN_ZH.get(cls), "count": n,
         "d2core_views": views.get(cls) or None, "d2core_likes": likes.get(cls) or None}
        for cls, n in counts.most_common()
    ]

    for s in SECTIONS:
        if s.startswith("videos_"):
            for v in merged.get(s) or []:
                v["labels"] = video_labels(v.get("title"))
    return merged


# ---------------------------------------------------------------- SEO 基礎包
# GitHub Pages 部署的是 site/ 內容（.github/workflows/deploy.yml upload-pages-artifact
# path: site），所以 robots.txt / sitemap.xml / llms.txt 與預渲染 HTML 都寫進 site/。
SITE_URL = "https://franky5440-afk.github.io/diablo4/"
SOURCE_LABELS = {"d2core": "暗黑核 d2core", "mobalytics": "Mobalytics", "maxroll": "Maxroll"}
PRERENDER_PLACEHOLDER = "<!--PRERENDER-->"
PRERENDER_LIMIT = 30

LLMS_TXT = """# 暗黑破壞神4 攻略武庫 | Diablo 4 Guide Hub

> 暗黑破壞神4（Diablo 4）攻略彙整站，每日自動更新。彙整三來源 BD 構築並可依職業、開荒／練等／終局階段與賽季篩選，另收錄攻略影片、巴哈姆特討論、X 推文與劇情小說。

- 網站：https://franky5440-afk.github.io/diablo4/
- 語言：繁體中文（zh-Hant）
- 更新頻率：每日自動更新（GitHub Actions 每日抓取並重新建站部署）

## 主要內容

- BD 構築彙整：合併 Maxroll、Mobalytics、暗黑核 d2core 三來源的 Diablo 4 build，含職業、階段（開荒／練等／終局）、賽季與來源外連；本站只做彙整與篩選，攻略內文請至各來源原站閱讀。
- 熱門／最新攻略影片：近 30 天熱門 TOP10 與最新發布的 YouTube 攻略影片，分中文／English／日本語。
- 巴哈討論：巴哈姆特暗黑破壞神4哈啦板最新討論彙整。
- X 推文：Diablo 相關 X（Twitter）推文彙整。
- 攻略錦集：每日熱門問答純文字彙整，依新手入門／BD配裝／終局玩法／裝備詞綴／Boss機制／系統機制分類，中英雙版，附來源連結。
- 賽季介紹：歷代賽季（Season 1 起）主題機制與重點中英介紹，附官方來源連結。
- 劇情小說：暗黑破壞神4主線與 DLC 的原創敘事改寫章回小說（非官方劇本，含劇透）。

## BD 來源

- Maxroll：https://maxroll.gg/d4/build-guides
- Mobalytics：https://mobalytics.gg/diablo-4/builds
- 暗黑核 d2core：https://www.d2core.com/d4/builds
"""


def prerender_builds_html(builds, limit=PRERENDER_LIMIT):
    """builds_all 前 N 筆靜態 HTML，注入 site/index.html 的 BD 列表容器。

    讓搜尋引擎不跑 JS 也讀得到 BD 標題／職業／來源／外連；前端 JS 載入後
    renderBuilds() 會以 innerHTML 重渲染覆蓋。所有外部文字一律 HTML escape。
    Flask 本機版 template 只有佔位註解，不受影響。
    """
    items = []
    for b in (builds or [])[:limit]:
        title = html.escape(str(b.get("title") or "未命名 BD"))
        class_zh, class_name = b.get("class_zh"), b.get("class_name")
        if class_zh and class_name:
            class_label = f"{class_zh}（{class_name}）"
        else:
            class_label = class_zh or class_name or "職業未標示"
        source_label = SOURCE_LABELS.get(b.get("source"), b.get("source") or "來源未標示")
        meta = html.escape(f"職業：{class_label}｜來源：{source_label}")
        url = str(b.get("url") or "")
        if url.startswith(("https://", "http://")):
            link = (f'<a href="{html.escape(url, quote=True)}" '
                    f'target="_blank" rel="noopener noreferrer">{title}</a>')
        else:
            link = f"<span>{title}</span>"
        items.append(f"      <li>{link} <span>{meta}</span></li>")
    if not items:
        return ""
    return (
        "<noscript><p>本站互動篩選需啟用 JavaScript；未啟用時可直接點開下方 BD 連結前往各來源攻略。</p></noscript>\n"
        '    <ul class="prerender-builds">\n'
        + "\n".join(items)
        + "\n    </ul>"
    )


def write_seo_files(build_date=None):
    """產出 site/robots.txt、site/sitemap.xml、site/llms.txt。"""
    build_date = build_date or date.today()
    (SITE / "robots.txt").write_text(
        "User-agent: *\n"
        "Allow: /\n"
        f"Sitemap: {SITE_URL}sitemap.xml\n",
        encoding="utf-8",
    )
    (SITE / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        "  <url>\n"
        f"    <loc>{SITE_URL}</loc>\n"
        f"    <lastmod>{build_date.isoformat()}</lastmod>\n"
        "  </url>\n"
        "</urlset>\n",
        encoding="utf-8",
    )
    (SITE / "llms.txt").write_text(LLMS_TXT, encoding="utf-8")
    # Google Search Console 驗證檔（勿刪，刪了驗證會失效）
    (SITE / "google7de6304cb8cc2ca7.html").write_text(
        "google-site-verification: google7de6304cb8cc2ca7.html", encoding="utf-8")


def main():
    merged = {}
    for name in SECTIONS:
        p = DATA / f"{name}.json"
        merged[name] = json.loads(p.read_text(encoding="utf-8")) if p.exists() else ({} if name in ("meta", "faq") else [])

    enrich(merged)
    story = build_story()

    if SITE.exists():
        shutil.rmtree(SITE)
    (SITE / "data").mkdir(parents=True)
    payload = json.dumps(merged, ensure_ascii=False)
    (DATA / "site.json").write_text(payload, encoding="utf-8")
    (SITE / "data" / "site.json").write_text(payload, encoding="utf-8")

    story_payload = json.dumps(story, ensure_ascii=False)
    (DATA / "story.json").write_text(story_payload, encoding="utf-8")
    (SITE / "data" / "story.json").write_text(story_payload, encoding="utf-8")

    # 預渲染：把 builds_all 前 30 筆靜態 HTML 注入 BD 列表容器佔位，
    # JS 載入後照常重渲染覆蓋；Flask 本機版 template 佔位為空註解、不破版。
    template = (BASE / "templates" / "index.html").read_text(encoding="utf-8")
    prerender = prerender_builds_html(merged.get("builds_all"))
    if PRERENDER_PLACEHOLDER in template:
        index_html = template.replace(PRERENDER_PLACEHOLDER, prerender, 1)
    else:
        index_html = template.replace("</body>", f"{prerender}\n</body>", 1)
    (SITE / "index.html").write_text(index_html, encoding="utf-8")
    write_seo_files()
    shutil.copytree(BASE / "static", SITE / "static")
    vol_summary = ", ".join(
        f"{v['id']}={v['chapter_count']}" for v in story.get("volumes", [])
    )
    print(
        f"site built: "
        f"{sum(len(merged[k]) for k in ('builds_d2core', 'builds_mobalytics', 'builds_maxroll'))} builds, "
        f"{sum(len(merged[k]) for k in ('videos_hot_zh', 'videos_hot_en', 'videos_hot_ja', 'videos_new_zh', 'videos_new_en', 'videos_new_ja'))} videos, "
        f"story volumes=[{vol_summary}] main_chapters={story.get('chapter_count', 0)}"
    )


if __name__ == "__main__":
    main()
