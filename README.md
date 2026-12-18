# 暗黑破壞神4 攻略武庫 · Diablo 4 Guide Hub

彙整 Diablo 4 Top 10 BD、熱門／最新 YouTube 攻略影片、巴哈姆特討論、X 推文，並預留劇情小說掛載。

- **線上**：https://franky5440-afk.github.io/diablo4/
- **本機埠**：`8768`
- **對標**：`franky5440-afk/poe2`（架構）／劇情掛載參考 `nioh3`

## Tabs（v1）

| Tab | 說明 |
|-----|------|
| 十大 BD | 三來源（暗黑核 d2core／Mobalytics／Maxroll）統一列表＋篩選（職業／階段／來源／只看當季）、詳情抽屜、職業跨來源對照 |
| 熱門影片 TOP10 | 近 30 天，zh / en / ja |
| 最新影片 | 依上傳日，每語系 20 部，zh / en / ja |
| 巴哈討論 | `bsn=75105` 暗黑破壞神 4 哈啦板，每日 20 則 |
| X 推文 | `@Diablo` + 搜尋詞 |
| 劇情小說 | stub；`content/story/` → `data/story.json`（Ruth 第二輪） |

**不含**遊戲資料／item／skill DB tab。

## 本機啟動

```bash
python3 -m venv venv
./venv/bin/pip install -r requirements.txt
./start.sh          # http://127.0.0.1:8768
./stop.sh
./update.sh         # 手動跑 scraper + build
```

## 更新流程

```
scraper.py → data/*.json → build_site.py → site/（Pages artifact）
```

GitHub Actions：每日 UTC 00:00（`deploy.yml`）跑 scraper、建站、部署 Pages。

首次啟用 Pages：Repo → Settings → Pages → Source = **GitHub Actions**。

## BD 決策層（2026-12-18 重構，比照 poe2）

- `build_site.py enrich()` 在 build 階段正規化：`builds_all` 三來源合併（職業中英對照、stage、updated_days_ago、Season 當季判定、d2core 熱度）、`class_stats` 職業出現次數＋d2core 觀看/按讚、影片 `labels` 標籤。只寫產出 `site.json`，不回寫 `data/` 快照；`app.py` import 同一支 `enrich()`。
- 前端點卡開詳情抽屜（摘要先看、外連在抽屜底部），不搬攻略內文。舊季資料（如 Season 15）標灰且預設隱藏。
- hero：桌機 100vh／手機 60vh，CTA 首屏可見；已預留 `<video>` 介面（`static/hero.mp4`＋`static/hero-poster.webp`，poster 暫用 lilith 靜圖，影片版待換）。

## SEO 基礎包（2026-12-18）

> `AGENTS.md` 被 `.gitignore` 排除、不推上 PUBLIC repo，故 SEO 約定只記在 README。

- `templates/index.html` head：meta description（繁中）、meta robots `index,follow`、canonical、Open Graph（`og:image` 用 `static/hero-poster.webp`）、`twitter:card summary_large_image`、JSON-LD `WebSite`（`inLanguage: zh-Hant`）。Flask 本機版與 Pages 版共用同一份 head。
- 預渲染：`build_site.py` 把 `builds_all` 前 30 筆（標題＋職業＋來源＋外連，全部 HTML escape）注入產出 `site/index.html` 的 BD 列表容器 `<!--PRERENDER-->` 佔位，附 `<noscript>` 說明；JS 載入後照常重渲染覆蓋。Flask 本機版佔位為空註解，不破版。改 template 時不要刪掉該佔位。
- `build_site.py write_seo_files()` 產出 `site/robots.txt`、`site/sitemap.xml`（首頁 URL，`lastmod` 為 build 日期）、`site/llms.txt`（站名／簡介／主要內容／每日更新，供 AI 爬蟲讀）。`site/` 是 Pages artifact（`deploy.yml` 部署 `site/` 內容），不 commit。

## BD 來源說明

- **主來源（live）**：暗黑核 https://www.d2core.com/d4/builds
  - **不要**打 `api.d2core.com`（會回 `ACCESS_TOKEN_EMPTY`，錯誤路徑）
  - 正確：騰訊雲 CloudBase `POST tcb-api.tencentcloudapi.com/web?env=diablocore-…`
  - 雲函數 `function-planner-queryplanlist`，Hot 排序 `rawScore`，S15，寫入 `builds_d2core.json`
  - 計畫 URL：`https://www.d2core.com/d4/planner?bd=<_id>`
- **備援**：Maxroll `d4/build-guides`、Mobalytics GraphQL `diablo-4`

## License

Apache-2.0
