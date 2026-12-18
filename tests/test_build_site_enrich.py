import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import build_site

TODAY = date(2026, 12, 18)


def _merged():
    return {
        "builds_d2core": [{
            "id": "d1", "rank": 1, "title": "S15術士構築",
            "url": "https://www.d2core.com/d4/planner?bd=x",
            "author": "", "updated": 1791008559886, "patch": "Season 15",
            "classes": ["術士"], "tags": ["術士", "終局", "開荒"], "source": "d2core",
            "found_date": "2026-12-18", "like_count": 100, "view_count": 50000,
            "description": "摘要",
        }],
        "builds_mobalytics": [{
            "id": "m1", "rank": 1, "title": "S16 Warlock",
            "url": "https://mobalytics.gg/diablo-4/builds/x",
            "author": "p4wnyhof", "updated": "Dec 05, 2026", "patch": "Season 16",
            "classes": ["Warlock"], "tags": ["End Game"], "source": "mobalytics",
            "found_date": "2026-12-18",
        }],
        "builds_maxroll": [{
            "id": "x1", "rank": 1, "title": "Rogue Endgame",
            "url": "https://maxroll.gg/d4/build-guides/x",
            "author": "Ava", "updated": "November 7, 2026",
            "patch": "Season 15   Hell's Legacy",
            "classes": ["Endgame"], "tags": ["Endgame", "Rogue"], "source": "maxroll",
            "found_date": "2026-11-13",
        }],
        "videos_hot_zh": [{"video_id": "v1", "title": "【暗黑4】S16 開荒實測教學"}],
        "meta": {},
    }


def test_enrich_builds_all_and_current_season():
    merged = build_site.enrich(_merged(), today=TODAY)
    assert merged["current_season"] == 16
    assert len(merged["builds_all"]) == 3
    by_id = {b["id"]: b for b in merged["builds_all"]}
    assert by_id["m1"]["is_current_patch"] is True
    assert by_id["d1"]["is_current_patch"] is False
    assert by_id["x1"]["is_current_patch"] is False


def test_enrich_class_zh_en_and_stage():
    merged = build_site.enrich(_merged(), today=TODAY)
    by_id = {b["id"]: b for b in merged["builds_all"]}
    assert by_id["d1"]["class_name"] == "Warlock" and by_id["d1"]["class_zh"] == "術士"
    assert by_id["d1"]["stage"] == ["endgame", "starter"]
    assert by_id["x1"]["class_name"] == "Rogue" and by_id["x1"]["class_zh"] == "遊俠"
    assert by_id["x1"]["stage"] == ["endgame"]
    assert by_id["m1"]["class_zh"] == "術士"


def test_enrich_updated_days_ago_and_popularity():
    merged = build_site.enrich(_merged(), today=TODAY)
    by_id = {b["id"]: b for b in merged["builds_all"]}
    assert by_id["m1"]["updated_days_ago"] == 13
    assert by_id["x1"]["updated_days_ago"] == 41
    assert by_id["d1"]["updated_date"] == "2026-10-03"
    assert by_id["d1"]["popularity"] == 50000 + 100 * 100
    assert by_id["m1"]["popularity"] is None


def test_enrich_class_stats_and_video_labels():
    merged = build_site.enrich(_merged(), today=TODAY)
    stats = {s["class_name"]: s for s in merged["class_stats"]}
    assert stats["Warlock"]["count"] == 2
    assert stats["Warlock"]["d2core_views"] == 50000
    assert stats["Rogue"]["d2core_views"] is None
    assert merged["videos_hot_zh"][0]["labels"] == ["實測", "開荒", "教學"]
