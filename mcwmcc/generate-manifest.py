"""
Tự động quét thư mục `mcwmcc/docs/` và tạo tệp `mcwmcc/manifest.json`.
Chạy độc lập: `python mcwmcc/generate-manifest.py`
Hoặc tự động chạy kèm `python generate-wiki-manifest.py` khi deploy Cloudflare Pages.
"""

from datetime import date
import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR / "docs"
MANIFEST_FILE = BASE_DIR / "manifest.json"

CATEGORY_TITLES = {
    "01-tong-quan": "Tổng quan",
    "02-pvp": "PvP",
    "03-team": "Team",
    "04-movement": "Movement",
    "05-finale": "Finale",
}

CATEGORY_GROUPS = {
    "01-tong-quan": "overview",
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


def build_manifest():
    categories = []
    if not DOCS_DIR.exists():
        return

    subdirs = sorted([d for d in DOCS_DIR.iterdir() if d.is_dir() and not d.name.startswith(".")])

    for d in subdirs:
        dir_name = d.name
        pretty_name = CATEGORY_TITLES.get(dir_name)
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
            group_key = meta.get("group", group_key)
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

        items.sort(key=lambda x: (x["order"], x["title"]))
        categories.append({
            "id": dir_name,
            "name": pretty_name,
            "group": group_key,
            "items": items,
        })

    manifest = {
        "name": "The MCW '26 Wiki",
        "basePath": "./docs",
        "generatedAt": date.today().isoformat(),
        "categories": categories,
    }

    MANIFEST_FILE.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    total_docs = sum(len(c["items"]) for c in categories)
    print(f"MCWMCC manifest created successfully: {len(categories)} categories, {total_docs} documents.")


if __name__ == "__main__":
    build_manifest()
