"""Parse 'The Lotus Roots 23 nov changes.pdf' into structured JSON, one file per page.

Output: data/bmx/pdf/<slug>.json with
  { n, title, spec{...}, quick, sections:[{h2, items:[{t:'p'|'h3'|'ul'|'ol'|'table'|'faq', ...}]}] }
Heading levels come from font size/weight (14 bold = H2, 12 bold = H3, 11 = body).
"""
import json, re, sys, pathlib
import pymupdf

ROOT = pathlib.Path(__file__).resolve().parents[2]
PDF = ROOT / "The Lotus Roots 23 nov changes.pdf"
OUT = ROOT / "data" / "bmx" / "pdf"
OUT.mkdir(parents=True, exist_ok=True)

BULLET = ("�", "•", "", "●")


def clean(s):
    s = s.replace("​", "").replace("�", "").replace(" ", " ")
    return re.sub(r"\s+", " ", s).strip()


doc = pymupdf.open(str(PDF))
stream = []  # flat list of items across the document
for pno, page in enumerate(doc):
    h = page.rect.height
    tabs = page.find_tables().tables
    tbb = [pymupdf.Rect(t.bbox) for t in tabs]
    items = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            spans = [s for s in l["spans"] if s["text"].strip()]
            if not spans:
                continue
            x0, y0, x1, y1 = l["bbox"]
            if y0 < 50 or y1 > h - 40:
                continue
            r = pymupdf.Rect(l["bbox"])
            if any(r.intersects(tb) and (r & tb).get_area() > 0.5 * r.get_area() for tb in tbb):
                continue
            text = "".join(s["text"] for s in spans)
            size = round(max(s["size"] for s in spans), 1)
            bold = all(s["flags"] & 16 or "Bold" in s["font"] for s in spans)
            items.append({"k": "line", "y": y0, "x": x0, "size": size, "bold": bold, "text": text, "page": pno})
    for t, bb in zip(tabs, tbb):
        rows = [[clean(c or "") for c in row] for row in t.extract()]
        items.append({"k": "table", "y": bb.y0, "x": bb.x0, "rows": rows, "page": pno})
    items.sort(key=lambda i: (i["y"], i["x"]))
    stream.extend(items)

# ---- split into pages by the 18pt "Page N: Title" lines ---------------------
pages = []
cur = None
for it in stream:
    if it["k"] == "line" and it["size"] >= 17 and it["bold"]:
        m = re.match(r"Page (\d+): (.+)", clean(it["text"]))
        if m:
            cur = {"n": int(m.group(1)), "title": m.group(2), "items": []}
            pages.append(cur)
            continue
    if cur:
        cur["items"].append(it)

# first occurrence may be in the keyword map; keep only those that have a spec table
pages = [p for p in pages if any(i["k"] == "table" and i["rows"] and clean(i["rows"][0][0]) == "URL" for i in p["items"])]

LABELS = {
    "URL": "url", "Slug": "slug", "Primary keyword": "primary", "Secondary keywords": "secondary",
    "Meta title": "metaTitle", "Meta description": "metaDescription", "H1": "h1",
    "Schema markup": "schema", "Internal links": "internalLinks", "Approx. word count": "words",
}


def build_paragraphs(lines):
    """Group consecutive body lines into paragraphs / bullets / numbered items."""
    out = []
    prev = None
    for ln in lines:
        txt = clean(ln["text"])
        if not txt:
            continue
        raw = ln["text"].lstrip()
        is_bullet = raw.startswith(BULLET) or (ln["x"] > 70 and prev and prev.get("bullet_x") is not None and False)
        is_num = bool(re.match(r"^\d+\.\s*[A-Z]", txt)) and ln["x"] < 80
        if is_bullet:
            txt = txt.lstrip("•● ").strip()
        new = True
        if prev is not None and not is_bullet and not is_num:
            gap = ln["y"] - prev["y"]
            if ln["page"] != prev["page"]:
                # page break: only a lowercase start means the sentence continues
                same_block = txt[:1].islower() and ln["size"] == prev["size"] and ln["bold"] == prev["bold"]
            else:
                same_block = gap <= 17.6 and ln["size"] == prev["size"] and ln["bold"] == prev["bold"]
            if same_block and prev["kind"] in ("p", "ul", "ol"):
                out[-1]["text"] += " " + txt
                prev = {"y": ln["y"], "kind": prev["kind"], "size": ln["size"], "bold": ln["bold"], "page": ln["page"]}
                new = False
        if new:
            kind = "ul" if is_bullet else "ol" if is_num else "p"
            out.append({"kind": kind, "text": txt, "size": ln["size"], "bold": ln["bold"]})
            prev = {"y": ln["y"], "kind": kind, "size": ln["size"], "bold": ln["bold"], "page": ln["page"]}
    return out


result = {}
for pg in pages:
    spec = {}
    content_lines = []
    in_content = False
    entries = []  # ordered content entries (lines or tables)
    for it in pg["items"]:
        if it["k"] == "table":
            rows = it["rows"]
            if clean(rows[0][0]) == "URL":
                for r in rows:
                    key = LABELS.get(clean(r[0]))
                    if key:
                        spec[key] = clean(r[1]) if len(r) > 1 else ""
            elif in_content:
                entries.append(it)
            continue
        t = clean(it["text"])
        if t == "PAGE CONTENT":
            in_content = True
            continue
        if t == "PAGE SPECIFICATION (FOR DEVELOPER)":
            continue
        if in_content:
            entries.append(it)

    # clean spec
    for k in ("metaTitle", "metaDescription"):
        if k in spec:
            spec[k] = re.sub(r"\s*\(\d+\s+characters\)\s*$", "", spec[k]).strip()
    spec["secondary"] = [s.strip() for s in spec.get("secondary", "").split(";") if s.strip()]
    spec["words"] = spec.get("words", "")

    # walk entries -> sections
    sections = []
    sec = {"h2": None, "items": []}
    quick = None
    buf = []

    def flush():
        global buf
        for p in build_paragraphs(buf):
            if p["kind"] == "p":
                sec["items"].append({"t": "p", "text": p["text"]})
            elif p["kind"] == "ul":
                if sec["items"] and sec["items"][-1]["t"] == "ul":
                    sec["items"][-1]["items"].append(p["text"])
                else:
                    sec["items"].append({"t": "ul", "items": [p["text"]]})
            else:
                m = re.match(r"^(\d+)\.\s*(.*)$", p["text"])
                body = m.group(2)
                sec["items"].append({"t": "ol", "n": int(m.group(1)), "text": body})
        buf = []

    for e in entries:
        if e["k"] == "table":
            flush()
            sec["items"].append({"t": "table", "rows": e["rows"]})
            continue
        t = clean(e["text"])
        if e["size"] >= 14 and e["bold"] and e["size"] < 17 and not t.startswith("H1:"):
            flush()
            if sec["h2"] is not None or sec["items"]:
                sections.append(sec)
            sec = {"h2": t, "items": []}
            continue
        if t.startswith("H1:"):
            continue
        if 11.5 <= e["size"] < 14 and e["bold"]:
            flush()
            sec["items"].append({"t": "h3", "text": t})
            continue
        buf.append(e)
    flush()
    sections.append(sec)

    # merge the numbered-list items into one ol, pull quick answer, build FAQ
    for s in sections:
        merged = []
        for it in s["items"]:
            if it["t"] == "ol" and merged and merged[-1]["t"] == "ol-list":
                merged[-1]["items"].append({"n": it["n"], "text": it["text"]})
            elif it["t"] == "ol":
                merged.append({"t": "ol-list", "items": [{"n": it["n"], "text": it["text"]}]})
            else:
                merged.append(it)
        s["items"] = merged

    for s_ in sections:
        out_items = []
        for it in s_["items"]:
            if it["t"] == "table" and out_items and out_items[-1]["t"] == "table" and len(out_items[-1]["rows"][0]) == len(it["rows"][0]):
                rows = it["rows"]
                if rows and rows[0] == out_items[-1]["rows"][0]:
                    rows = rows[1:]
                out_items[-1]["rows"] = out_items[-1]["rows"] + rows
            else:
                out_items.append(it)
        s_["items"] = out_items
    cta = [i for i, s_ in enumerate(sections) if s_["h2"] and re.match(r"^(Request|Get an?|Speak to|Talk to|Start Your)", s_["h2"])]
    if cta:
        sections = sections[: cta[-1] + 1]

    # H1 + quick answer live in the first (headless) section
    first = sections[0]
    if first["h2"] is None:
        rest = []
        for it in first["items"]:
            if it["t"] == "p" and it["text"].startswith("Quick answer:") and quick is None:
                quick = it["text"][len("Quick answer:"):].strip()
            elif it["t"] == "p" and it["text"].startswith("H1:"):
                continue
            else:
                rest.append(it)
        first["items"] = rest
    sections = [s for s in sections if s["h2"] or s["items"]]

    # FAQ section -> faqs
    faqs = []
    for s in list(sections):
        if s["h2"] and s["h2"].lower().startswith("frequently asked"):
            qs = [it for it in s["items"]]
            cur_q = None
            for it in qs:
                if it["t"] == "h3":
                    cur_q = {"q": it["text"], "a": ""}
                    faqs.append(cur_q)
                elif it["t"] == "p" and cur_q is not None:
                    cur_q["a"] = (cur_q["a"] + " " + it["text"]).strip()
            sections.remove(s)

    slug = spec.get("slug", "").strip("/")
    result[slug] = {"n": pg["n"], "title": pg["title"], "spec": spec, "quick": quick, "sections": sections, "faqs": faqs}
    (OUT / f"{slug}.json").write_text(json.dumps(result[slug], indent=2, ensure_ascii=False), encoding="utf-8")

print("pages parsed:", len(result))
for slug, r in result.items():
    print(f"\n#{r['n']} {slug}  faqs={len(r['faqs'])}  quick={'Y' if r['quick'] else 'N'}")
    print("  meta:", r["spec"].get("metaTitle"), "|", len(r["spec"].get("metaDescription", "")), "chars")
    for s in r["sections"]:
        kinds = ",".join(i["t"] for i in s["items"])
        print("  -", (s["h2"] or "(intro)")[:60], "->", kinds)
