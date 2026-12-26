"""
Automatically scans `mcwmcc/docs/en/` and `mcwmcc/docs/vi/` and writes `mcwmcc/manifest.json`.
Standalone: `python mcwmcc/generate-manifest.py`
Also invoked automatically by `generate-wiki-manifest.py` during Cloudflare Pages builds.
"""

from datetime import date
import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR / "docs"
MANIFEST_FILE = BASE_DIR / "manifest.json"
DEFAULT_LANG = "en"

LANGUAGE_LABELS = {
    "en": "English",
    "vi": "Tiếng Việt",
}

CATEGORY_TITLES = {
    "en": {
        "01-overview": "Overview",
        "02-pvp": "PvP",
        "03-team": "Team",
        "04-movement": "Movement",
        "05-finale": "Finale",
    },
    "vi": {
        "01-overview": "Tổng quan",
        "02-pvp": "PvP",
        "03-team": "Team",
        "04-movement": "Movement",
        "05-finale": "Finale",
    },
}

CATEGORY_GROUPS = {
    "01-overview": "overview",
    "02-pvp": "pvp",
    "03-team": "team",
    "04-movement": "movement",
    "05-finale": "finale",
}


def parse_frontmatter(file_path: Path) -> dict:
    content = file_path.read_text(encoding="utf-8", errors="ignore")
    meta = {}

    fm_match = re.match(r"^---\r?\n([\s\S]*?)\r?\n---\r?\n?", content)
    body = content
    if fm_match:
        yaml_text = fm_match.group(1)
        body = content[fm_match.end():]
        for line in yaml_text.splitlines():
            line = line.strip()
            if not line or line.startswith("#") or ":" not in line:
                continue
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip().strip("'\"")

    if "title" not in meta:
        h1_match = re.search(r"^#\s+(.+)$", body, re.MULTILINE)
        if h1_match:
            meta["title"] = re.sub(r"[*_~`]", "", h1_match.group(1)).strip()
        else:
            meta["title"] = file_path.stem.replace("-", " ").replace("_", " ").capitalize()

    clean_body = re.sub(r"```[\s\S]*?```", "", body)
    clean_body = re.sub(r"<[^>]+>", " ", clean_body)
    clean_body = re.sub(r"[#*`~>|\-\[\]()]", " ", clean_body)
    words = len(clean_body.split())
    meta["readTime"] = max(1, (words + 199) // 200)
    meta["wordCount"] = words
    return meta


def scan_language(lang: str) -> list:
    lang_dir = DOCS_DIR / lang
    categories = []
    if not lang_dir.exists():
        return categories

    title_map = CATEGORY_TITLES.get(lang, {})
    subdirs = sorted([d for d in lang_dir.iterdir() if d.is_dir() and not d.name.startswith(".")])

    for d in subdirs:
        dir_name = d.name
        pretty_name = title_map.get(dir_name)
        if not pretty_name:
            stripped = re.sub(r"^\d+[-_\s]+", "", dir_name)
            pretty_name = (stripped or dir_name).replace("-", " ").replace("_", " ").strip().capitalize()

        md_files = [f for f in d.glob("*.md") if f.is_file()]
        if not md_files:
            continue

        items = []
        group_key = CATEGORY_GROUPS.get(dir_name, "overview")
        for f in md_files:
            meta = parse_frontmatter(f)
            rel_path = f"{dir_name}/{f.name}".replace("\\", "/")
            item_group = meta.get("group", group_key)
            try:
                order = int(meta.get("order", 99))
            except ValueError:
                order = 99
            items.append({
                "id": rel_path,
                "title": meta.get("title", f.stem),
                "path": rel_path,
                "order": order,
                "readTime": meta.get("readTime", 2),
                "wordCount": meta.get("wordCount", 250),
                "description": meta.get("description", ""),
            })
            group_key = item_group

        items.sort(key=lambda x: (x["order"], x["title"]))
        categories.append({
            "id": dir_name,
            "name": pretty_name,
            "group": group_key,
            "items": items,
        })

    return categories


def build_manifest():
    languages = {}
    for lang in ("en", "vi"):
        cats = scan_language(lang)
        if cats:
            languages[lang] = {
                "label": LANGUAGE_LABELS.get(lang, lang),
                "basePath": f"./docs/{lang}",
                "categories": cats,
            }

    manifest = {
        "name": "The MCW '27 Wiki",
        "defaultLang": DEFAULT_LANG,
        "generatedAt": date.today().isoformat(),
        "languages": languages,
    }

    MANIFEST_FILE.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    summary = ", ".join(
        f"{lang}: {len(info['categories'])} categories/{sum(len(c['items']) for c in info['categories'])} docs"
        for lang, info in languages.items()
    )
    print(f"MCWMCC manifest created successfully ({summary}).")


if __name__ == "__main__":
    build_manifest()
