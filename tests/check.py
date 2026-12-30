from pathlib import Path
from html.parser import HTMLParser
from xml.etree import ElementTree
import subprocess

root = Path(__file__).resolve().parents[1]
refs, ids = [], {}

class Reader(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            assert a["id"] not in ids[path], (path, a)
            ids[path].add(a["id"])
        for attr in ("src", "href"):
            ref = a.get(attr)
            if ref and not ref.startswith("https://"):
                refs.append((path, ref))

for path in root.glob("*.html"):
    ids[path] = set()
    Reader().feed(path.read_text(encoding="utf8"))
for source, ref in refs:
    name, _, fragment = ref.partition("#")
    dest = source.parent / name if name else source
    assert dest.is_file(), (source, ref)
    assert not fragment or fragment in ids[dest], (source, ref)
for asset in (root / "assets").glob("*.svg"):
    ElementTree.parse(asset)
for script in (root / "assets").glob("*.js"):
    subprocess.run(["node", "--check", script], check=True)
print(len(ids), "pages,", len(refs), "internal references OK")

