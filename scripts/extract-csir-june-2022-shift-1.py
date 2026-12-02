"""Rebuild the reviewed June 2022 Shift 1 release using exact uploaded bytes."""
import hashlib
import json
import pathlib
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2022-june-shift-1")
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
source = pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 63
out = base / "original-figures"
out.mkdir(exist_ok=True)

def sha(blob):
    return hashlib.sha1(b"blob " + str(len(blob)).encode() + b"\0" + blob).hexdigest()

def slice_original(point_rect):
    page, x0, y0, x1, y1 = point_rect
    assert 3 <= page <= 61, "Only examination pages may be used"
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
        assert a.width == b.width and ma["page"] + 1 == mb["page"]
        assert ma["box"][0] == mb["box"][0]
        image = Image.new("RGB", (a.width, a.height + b.height))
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
    assert len(q["optionText"]) == len(set(q["optionText"])) == 4
    assert all(t.strip() for t in [q["stem"], *q["optionText"]])
    row = {k: q[k] for k in ("n", "id", "part", "stem", "optionText", "options")}
    assert q["options"] == m["sourceOptionIds"]
    row["optionIdStatus"] = "Printed NTA choice IDs preserved."
    fig = q.get("figureRegions", q.get("figureRegion"))
    assert bool(fig) == ("[[figure]]" in row["stem"])
    if fig:
        row["figure"] = crop(n, fig, q["figureAlt"])
    if q.get("optionFigureRegions"):
        assert len(q["optionFigureRegions"]) == 4
        row["optionFigures"] = [
            crop(n, b, q.get("optionFigureAlts", q["optionText"])[i-1], i)
            for i, b in enumerate(q["optionFigureRegions"], 1)
        ]
    rows.append(row)
    score = m["correctSourceOptionIds"]
    key[qid] = score if score == "dropped" else [str(i) for i in score]
    assert score == "dropped" or all(str(i) in q["options"] for i in score)
assert len(rows) == 145
assert sorted(map(int, key)) == list(range(1,146))
assert len(list(out.glob("*.png"))) == sum(int("figure" in q)+len(q.get("optionFigures", [])) for q in rows)
assert sorted(int(x) for row in rows for x in row["options"]) == list(range(1,581))
assert key["33"] == ["129", "132"]
assert key["38"] == ["149", "150", "151"]
assert key["136"] == ["541", "543"]
assert key["99"] == "dropped"
assert key["41"] == ["161"]
data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="User-supplied June 2022 Life Sciences Shift 1 response-sheet reproduction, 17 September 2022, 9 AM–12 PM. English question text and the original question and option IDs preserved. Figure assets use bounded original crops from the checksum-verified examination pages only. No personal information or publisher-added content imported.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={"33": "NTA accepts printed option ID 129 or 132.",
                 "38": "NTA accepts printed option ID 149, 150 or 151.",
                 "136": "NTA accepts printed option ID 541 or 543.",
                 "41": "English version accepts 161; NTA dropped the Hindi version only.",
                 "99": "NTA dropped this question; full marks apply if attempted."},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print(f"145 native questions, 580 options, {len(list(out.glob('*.png')))} original crops, and 145 official scoring rows")
