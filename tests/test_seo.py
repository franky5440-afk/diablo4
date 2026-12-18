import sys
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import build_site


def test_prerender_escapes_and_limits():
    builds = [
        {
            "title": '<script>alert("x")</script> BD',
            "url": 'https://example.com/?a="b"',
            "class_zh": "術士",
            "class_name": "Warlock",
            "source": "d2core",
        }
    ] * 35
    out = build_site.prerender_builds_html(builds)
    assert out.count("<li>") == 30
    assert "<script>alert" not in out
    assert "&lt;script&gt;" in out
    assert "職業：術士（Warlock）｜來源：暗黑核 d2core" in out
    assert "<noscript>" in out


def test_prerender_skips_non_http_url():
    out = build_site.prerender_builds_html(
        [{"title": "BD", "url": "javascript:alert(1)", "source": "maxroll"}]
    )
    assert "javascript:" not in out
    assert "來源：Maxroll" in out


def test_write_seo_files(tmp_path, monkeypatch):
    monkeypatch.setattr(build_site, "SITE", tmp_path)
    build_site.write_seo_files(build_date=date(2026, 12, 18))
    robots = (tmp_path / "robots.txt").read_text(encoding="utf-8")
    assert "User-agent: *" in robots
    assert "Allow: /" in robots
    assert "Sitemap: https://franky5440-afk.github.io/diablo4/sitemap.xml" in robots
    root = ET.parse(tmp_path / "sitemap.xml").getroot()
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    assert root.findtext(".//sm:loc", namespaces=ns) == build_site.SITE_URL
    assert root.findtext(".//sm:lastmod", namespaces=ns) == "2026-12-18"
    llms = (tmp_path / "llms.txt").read_text(encoding="utf-8")
    for kw in ("暗黑破壞神4", "Maxroll", "Mobalytics", "d2core", "每日"):
        assert kw in llms
