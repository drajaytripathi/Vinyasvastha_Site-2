"""Builds the Vinyasvastha Site 2 pages.

Run:  python build.py

Reads  src/layout.html, src/strings.json and src/pages/<lang>/<page>.html
Writes <lang>/<page>.html (plain static HTML, all links relative).
Only the Python standard library is used.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
LANGS = ["en", "hi"]
# Menu order: (page, strings key). Trustees and Support are linked elsewhere.
MENU = [("index", "nav_home"), ("about", "nav_about"), ("programmes", "nav_programmes"),
        ("trainings", "nav_trainings"), ("gallery", "nav_gallery"), ("apps", "nav_apps"), ("news", "nav_news"),
        ("contact", "nav_contact")]
SUB = [("programmes", "sub_all"), ("program-legal", "prog_legal"),
       ("program-migrant-education", "prog_migrant"), ("program-career", "prog_career"),
       ("program-drug", "prog_drug"), ("program-nutrition", "prog_nutrition"),
       ("program-schemes", "prog_schemes")]
TRAIN = [("program-posh", "prog_posh"), ("program-pocso", "prog_pocso")]
DROPS = {"programmes": ("programmes", SUB), "trainings": ("program-posh", TRAIN)}
META = re.compile(r"<!--\s*(\w+):\s*(.*?)\s*-->")


def build():
    layout = (SRC / "layout.html").read_text(encoding="utf-8")
    strings = json.loads((SRC / "strings.json").read_text(encoding="utf-8"))
    count = 0
    for lang in LANGS:
        s = strings[lang]
        other = "hi" if lang == "en" else "en"
        out_dir = ROOT / lang
        out_dir.mkdir(exist_ok=True)
        for src in sorted((SRC / "pages" / lang).glob("*.html")):
            page = src.stem
            text = src.read_text(encoding="utf-8")
            meta = dict(META.findall(text[:600]))
            body = META.sub("", text, count=len(meta)).strip()
            current = ' aria-current="page"'
            items = []
            for p, k in MENU:
                if p in DROPS:
                    top, group = DROPS[p]
                    sub = "".join(f'<li><a href="{q}.html"{current if q == page else ""}>{s[j]}</a></li>' for q, j in group)
                    on = current if page in dict(group) else ""
                    items.append(f'<li class="has-sub"><a href="{top}.html"{on}>{s[k]}</a>'
                                 f'<button class="sub-toggle" type="button" aria-expanded="false" aria-label="{s["sub_label"]}">▾</button>'
                                 f'<ul class="sub">{sub}</ul></li>')
                else:
                    items.append(f'<li><a href="{p}.html"{current if p == page else ""}>{s[k]}</a></li>')
            nav = "\n".join(items)
            values = dict(s)
            values.update(
                lang=lang, page=page, title=meta.get("title", s["site_name"]),
                description=meta.get("description", s["site_tagline"]),
                nav=nav, content=body,
                other_href=f"../{other}/{page}.html",
                support_current=' aria-current="page"' if page == "support" else "",
            )
            html = re.sub(r"\{\{(\w+)\}\}", lambda m: values[m.group(1)], layout)
            html = re.sub(r"\{\{(\w+)\}\}", lambda m: values[m.group(1)], html)  # strings inside page bodies
            (out_dir / f"{page}.html").write_text(html, encoding="utf-8", newline="\n")
            count += 1
    print(f"Built {count} pages.")


if __name__ == "__main__":
    build()
