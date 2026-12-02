"""Rebuild the reviewed December 2015 Booklet C release using exact official archive bytes."""
from io import BytesIO
import hashlib
import json
import pathlib
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2015-december-set-c")
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
source = pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 48
out = base / "original-figures"
out.mkdir(exist_ok=True)

def sha(blob):
    return hashlib.sha1(b"blob " + str(len(blob)).encode() + b"\0" + blob).hexdigest()

def slice_original(point_rect):
    if len(point_rect) == 6:
        page, xref, x0, y0, x1, y1 = point_rect
        assert any(entry[0] == xref for entry in doc[page-1].get_images())
        embedded = Image.open(BytesIO(doc.extract_image(xref)["image"])).convert("RGB")
        assert 0 <= x0 < x1 <= embedded.width and 0 <= y0 < y1 <= embedded.height
        box = [x0,y0,x1,y1]
        return embedded.crop(box), dict(page=page, xref=xref, box=box, sourceSize=list(embedded.size))
    page, x0, y0, x1, y1 = point_rect
    assert 3 <= page <= 45, "Only examination pages may be used"
    p = doc[page - 1]
    import math
    x0, y0, x1, y1 = math.floor(x0), math.floor(y0), math.ceil(x1), math.ceil(y1)
    box = fitz.Rect(x0, y0, x1, y1)
    assert p.rect.contains(box) and box != p.rect
    pix = p.get_pixmap(matrix=fitz.Matrix(2, 2), clip=box, alpha=False)
    assert pix.width == (x1-x0)*2 and pix.height == (y1-y0)*2
    image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    meta = dict(page=page, box=[2*x0, 2*y0, 2*x1, 2*y1],
                sourceSize=[int(p.rect.width*2), int(p.rect.height*2)])
    return image, meta

def crop(number, point_rect, label, option=None):
    if isinstance(point_rect[0], list):
        assert len(point_rect) == 2
        (a, ma), (b, mb) = map(slice_original, point_rect)
        assert ma["page"] <= mb["page"] <= ma["page"] + 1
        if ma["page"] == mb["page"]:
            assert (ma["box"][0] == mb["box"][0] and mb["box"][1] >= ma["box"][3]) or mb["box"][0] >= ma["box"][2]
        image = Image.new("RGB", (max(a.width,b.width), a.height + b.height), "white")
        image.paste(a, (0, 0))
        image.paste(b, (0, a.height))
        meta = dict(kind="original-crop-stacked", pieces=[ma, mb])
    else:
        image, meta = slice_original(point_rect)
        meta["kind"] = "original-crop"
    filename = f"figure-{number}" + (f"-option-{option}" if option else "") + ".png"
    path = out / filename
    image.save(path, "PNG", optimize=True)
    return dict(**meta, alt=label, file="original-figures/" + filename,
                blobSha=sha(path.read_bytes()))

def jsonbytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()

rows, key = [], {}
for q, m in zip(draft, index["rows"], strict=True):
    n, qid = q["n"], q["id"]
    assert n == m["n"] == len(rows)+1 and qid == m["questionId"] and q["part"] == m["part"]
    withheld = q.get("withheld", False)
    assert withheld == (m["correctSourceOptionIds"] == "excluded")
    assert len(q["optionText"]) == (0 if withheld else 4) and len(set(q["optionText"])) == (0 if withheld else 4)
    assert all(t.strip() for t in [q["stem"], *q["optionText"]])
    row = {k: q[k] for k in ("n", "id", "part", "stem", "optionText", "options")}
    assert q["options"] == ([] if withheld else m["sourceOptionIds"])
    if withheld:
        assert not any(k in q for k in ("figureRegion", "figureRegions", "optionFigureRegions"))
        row["withheld"] = True
    else:
        row["optionIdStatus"] = "Original printed choice positions 1–4 preserved."
    fig = q.get("figureRegions", q.get("figureRegion"))
    assert bool(fig) == ("[[figure]]" in row["stem"]), n
    if fig:
        row["figure"] = crop(n, fig, q["figureAlt"])
    if q.get("optionFigureRegions"):
        assert len(q["optionFigureRegions"]) == 4
        row["optionFigures"] = [
            crop(n, b, q.get("optionFigureAlts", q["optionText"])[i-1], i) if b is not None else None
            for i, b in enumerate(q["optionFigureRegions"], 1)
        ]
    rows.append(row)
    score = m["correctSourceOptionIds"]
    assert (withheld and score == "excluded") or score == "dropped" or (isinstance(score, list) and set(map(str,score)).issubset(m["sourceOptionIds"]))
    key[qid] = "excluded" if withheld else score if score == "dropped" else list(map(str, score))
assert len(rows) == 145
assert set(key) == {f'set-c-q{i:03}' for i in range(1,146)}
assert all(r["printedQuestion"] == r["n"] and r["sourceOptionIds"] == list("1234") for r in index["rows"])
assert [q for q, v in key.items() if v == "dropped"] == ['set-c-q024', 'set-c-q056', 'set-c-q144']
assert {k:v for k,v in key.items() if isinstance(v,list) and len(v)>1} == {'set-c-q004': ['2', '4'], 'set-c-q022': ['1', '2'], 'set-c-q057': ['2', '3'], 'set-c-q112': ['1', '2']}
assert key["set-c-q001"] == ['2'] and key["set-c-q145"] == ['3']
assert sum(v=="excluded" for v in key.values()) == sum(r.get("withheld",False) for r in rows)
assert len(list(out.glob("*.png"))) == sum(int("figure" in q)+sum(x is not None for x in q.get("optionFigures", [])) for q in rows)
data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="Official CSIR-HRDG printed bilingual Life Sciences Booklet C (H), held 20 December 2015. English questions, printed option numbers 1–4, and bounded original figures are preserved. The final key for this exact bilingual booklet is used, including attempted-only credit for Q24, Q56 and Q144. Unavailable numbered positions cannot be attempted or scored.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={qid: "CSIR-HRDG awarded full marks to candidates who attempted this question." for qid,v in key.items() if v=="dropped"} | {qid: "Question not available for attempts or scoring." for qid,v in key.items() if v=="excluded"},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print(f"145 numbered slots, {sum(not q.get('withheld') for q in rows)} available questions, {len(list(out.glob('*.png')))} original figure files")
