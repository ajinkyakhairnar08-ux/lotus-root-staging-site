"""Convert extracted TSX content (data/bmx/src/*.json) and parsed PDF pages
(data/bmx/pdf/*.json) into the shared block model: data/bmx/content/<slug>.json

Block model (see lib/bmx/types.ts):
  p | list | chips | steps | cards | table | facts | h3
"""
import json, re, html, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "data" / "bmx" / "src"
PDF = ROOT / "data" / "bmx" / "pdf"
OUT = ROOT / "data" / "bmx" / "content"
OUT.mkdir(parents=True, exist_ok=True)


def tx(s):
    s = html.unescape(s or "")
    s = s.replace("​", "")
    return re.sub(r"\s+", " ", s).strip()


def first(d, *keys):
    for k in keys:
        if k in d and d[k]:
            return d[k]
    return ""


def split_title(text):
    """'Briefing and BIM execution plan. We review ...' -> (title, rest)"""
    m = re.match(r"^(.{3,90}?[a-z0-9\)])\.\s+(.*)$", text)
    if m:
        return m.group(1), m.group(2)
    return text.split(":")[0][:60], text


def blocks_from_items(items, heading, name=""):
    """Turn an evaluated array into one block."""
    if not items:
        return None
    sample = items[0]
    h = (heading or "").lower()
    if isinstance(sample, str):
        items = [tx(i) for i in items]
        short = max(len(i) for i in items) < 42
        if short and re.search(r"industr|software|tool|sector|who we|serve", h):
            return {"t": "chips", "items": items}
        return {"t": "list", "items": items}
    if isinstance(sample, dict):
        keys = set(sample.keys())
        if {"q", "a"} <= keys or {"question", "answer"} <= keys:
            return {"t": "faqs", "items": [{"q": tx(first(i, "q", "question")), "a": tx(first(i, "a", "answer"))} for i in items]}
        if "step" in keys:
            return {"t": "steps", "items": [{"title": tx(i.get("title")), "text": tx(first(i, "body", "desc", "description"))} for i in items]}
        title_key = "title" if "title" in keys else "name" if "name" in keys else "label" if "label" in keys else None
        body_key = next((k for k in ("body", "desc", "description") if k in keys), None)
        if title_key and not body_key:
            return {"t": "chips", "items": [tx(i[title_key]) for i in items]}
        if title_key and body_key:
            if re.search(r"process|workflow|how we|how our", h) and name not in ("services",):
                return {"t": "steps", "items": [{"title": tx(i[title_key]), "text": tx(i[body_key])} for i in items]}
            cards = []
            for i in items:
                c = {"title": tx(i[title_key]), "text": tx(i[body_key])}
                if isinstance(i.get("features"), list):
                    c["features"] = [tx(f) for f in i["features"]]
                cards.append(c)
            return {"t": "cards", "items": cards}
    return None


def convert_tsx(slug):
    d = json.load(open(SRC / f"{slug}.json", encoding="utf-8"))
    consts, nodes = d["consts"], d["jsx"]
    meta = consts.get("metadata") or {}
    sections, faqs = [], []
    hero = {"h1": "", "sub": "", "leads": [], "ctas": []}
    cur = None
    in_hero = True
    section_count = 0
    last_map = None

    def new_section(title):
        nonlocal cur
        cur = {"title": tx(title), "blocks": []}
        sections.append(cur)

    for n in nodes:
        tag = n["tag"]
        if tag == "section":
            section_count += 1
            if section_count > 1:
                in_hero = False
                cur = None
            continue
        if tag == "h1":
            hero["h1"] = tx(n["text"])
            continue
        if in_hero:
            if tag == "h2":
                hero["sub"] = tx(n["text"])
            elif tag == "p":
                hero["leads"].append(tx(n["text"]))
            elif tag == "cta" and "{" not in n["text"].replace("{20}", ""):
                hero["ctas"].append({"label": tx(re.sub(r"\{[^}]*\}", "", n["text"])), "href": n.get("href", "")})
            elif tag == "cta":
                hero["ctas"].append({"label": tx(re.sub(r"\{[^}]*\}", "", n["text"])), "href": ""})
            continue
        if tag in ("h2", "h3"):
            title = tx(n["text"])
            new_section(title)
            continue
        if tag == "p":
            if cur is None:
                new_section("Overview")
            cur["blocks"].append({"t": "p", "text": tx(n["text"])})
            continue
        if tag in ("map", "data"):
            if cur is None:
                new_section("Overview")
            if tag == "map":
                arr = consts.get(n["name"])
                nm = n["name"]
                if last_map == (id(cur), nm):
                    continue  # whyChooseUs.slice(0,3) + .slice(3): render once
                last_map = (id(cur), nm)
            else:
                arr, nm = n["value"], ""
            blk = blocks_from_items(arr, cur["title"], nm)
            if blk and blk["t"] == "faqs":
                faqs.extend(blk["items"])
            elif blk:
                cur["blocks"].append(blk)
            continue
        if tag == "cta":
            if cur is None:
                continue
            cur.setdefault("ctas", []).append({"label": tx(re.sub(r"\{[^}]*\}", "", n["text"])), "href": n.get("href", "")})

    sections = [s for s in sections if not re.match(r"^(frequently asked|faqs? about)", s["title"], re.I)]
    # headless leftovers: hero paragraphs beyond the first become an Overview section
    extra = hero["leads"][1:]
    hero["leads"] = hero["leads"][:1]
    if extra:
        sections.insert(0, {"title": "Overview", "blocks": [{"t": "p", "text": t} for t in extra]})
    # final CTA = last section that carries cta nodes
    cta = None
    for i in range(len(sections) - 1, -1, -1):
        if sections[i].get("ctas"):
            s = sections.pop(i)
            cta = {"title": s["title"], "text": " ".join(b["text"] for b in s["blocks"] if b["t"] == "p"), "buttons": s["ctas"]}
            break
    for s in sections:
        s.pop("ctas", None)
    return {
        "meta": {k: meta.get(k) for k in ("title", "description", "keywords")},
        "hero": hero,
        "sections": sections,
        "faqs": faqs,
        "cta": cta,
    }


def convert_pdf(slug):
    d = json.load(open(PDF / f"{slug}.json", encoding="utf-8"))
    spec = d["spec"]
    sections = []
    secs = d["sections"]
    # developer notes follow the closing "Request/Get a Quote" block: they are not page copy
    cut = next((i for i, x in enumerate(secs) if x["h2"] and re.match(r"^(Request|Get an?|Speak to|Talk to|Start Your)", x["h2"])), None)
    if cut is not None:
        secs = secs[: cut + 1]
    for s in secs:
        title = s["h2"] or "Overview"
        blocks, items = [], s["items"]
        i = 0
        while i < len(items):
            it = items[i]
            t = it["t"]
            if t == "h3":
                cards = []
                while i < len(items) and items[i]["t"] == "h3":
                    ttl = items[i]["text"]
                    body = ""
                    if i + 1 < len(items) and items[i + 1]["t"] == "p":
                        body = items[i + 1]["text"]
                        i += 1
                    cards.append({"title": ttl, "text": body})
                    i += 1
                blocks.append({"t": "cards", "items": cards})
                continue
            if t == "p":
                blocks.append({"t": "p", "text": it["text"]})
            elif t == "ul":
                blocks.append({"t": "list", "items": it["items"]})
            elif t == "ol-list":
                steps = []
                for x in it["items"]:
                    ttl, rest = split_title(x["text"])
                    steps.append({"title": ttl, "text": rest})
                blocks.append({"t": "steps", "items": steps})
            elif t == "table":
                rows = it["rows"]
                blocks.append({"t": "table", "head": rows[0], "rows": rows[1:]})
            i += 1
        sections.append({"title": title, "blocks": blocks})

    # last section is the CTA block ("Get a Quote for ...")
    cta = None
    if sections and re.match(r"^(Request|Get an?|Speak to|Talk to|Start Your)\b", sections[-1]["title"]):
        s = sections.pop()
        cta = {"title": s["title"], "text": " ".join(b["text"] for b in s["blocks"] if b["t"] == "p"), "buttons": []}

    return {
        "meta": {"title": spec["metaTitle"], "description": spec["metaDescription"], "keywords": [spec["primary"]] + spec["secondary"]},
        "spec": {"primary": spec["primary"], "secondary": spec["secondary"], "h1": spec["h1"], "words": spec.get("words", "")},
        "hero": {"h1": spec["h1"], "sub": "", "leads": [d["quick"]] if d["quick"] else [], "ctas": []},
        "sections": sections,
        "faqs": [{"q": f["q"], "a": f["a"]} for f in d["faqs"]],
        "cta": cta,
    }


if __name__ == "__main__":
    for slug in ["seo-services-manchester", "seo-services-liverpool", "seo-services-glasgow", "cad-services-london", "building-information-modeling-services"]:
        r = convert_tsx(slug)
        (OUT / f"{slug}.json").write_text(json.dumps(r, indent=2, ensure_ascii=False), encoding="utf-8")
        kinds = [(s["title"][:42], ",".join(b["t"] for b in s["blocks"])) for s in r["sections"]]
        print(f"\n{slug}: hero leads={len(r['hero']['leads'])} ctas={len(r['hero']['ctas'])} faqs={len(r['faqs'])} cta={'Y' if r['cta'] else 'N'}")
        for k in kinds:
            print("  ", k)
    for f in sorted(PDF.glob("*.json")):
        slug = f.stem
        r = convert_pdf(slug)
        (OUT / f"{slug}.json").write_text(json.dumps(r, indent=2, ensure_ascii=False), encoding="utf-8")
    print("\npdf pages written:", len(list(PDF.glob('*.json'))))
