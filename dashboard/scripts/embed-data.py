#!/usr/bin/env python3
"""Bettet history.json in das Dashboard ein.

Ersetzt alles zwischen den Markern `// @data-start` und `// @data-end`
in originalquellen-dashboard.tsx durch `const H = <Inhalt von history.json>;`.

Aufruf (aus dem Ordner dashboard/):
    python3 scripts/embed-data.py
"""
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
data_path = root / "history.json"
tsx_path = root / "originalquellen-dashboard.tsx"

data = json.loads(data_path.read_text(encoding="utf-8"))
tsx = tsx_path.read_text(encoding="utf-8")

pattern = re.compile(r"(// @data-start[^\n]*\n).*?(// @data-end)", re.S)
if not pattern.search(tsx):
    sys.exit("Marker // @data-start ... // @data-end nicht gefunden")

block = "const H = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
tsx = pattern.sub(lambda m: m.group(1) + block + m.group(2), tsx, count=1)
tsx_path.write_text(tsx, encoding="utf-8")
print(f"{data_path.name} -> {tsx_path.name} eingebettet (Stand {data['updated_at']})")
