"""Rebuild the reviewed June 2021 Shift 1 release using exact uploaded bytes."""
import hashlib
import json
import pathlib
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2021-june-shift-1")
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
source = pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 89
out = base / "original-figures"
out.mkdir(exist_ok=True)

def sha(blob):
    return hashlib.sha1(b"blob " + str(len(blob)).encode() + b"\0" + blob).hexdigest()

def slice_original(point_rect):
    page, x0, y0, x1, y1 = point_rect
    assert 1 <= page <= 89 and page != 2, "Only examination pages may be used"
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
    withheld = q.get("withheld", False)
    assert withheld == (n in (71,))
    assert len(q["optionText"]) == len(set(q["optionText"])) == (0 if withheld else 4)
    assert all(t.strip() for t in [q["stem"], *q["optionText"]])
    row = {k: q[k] for k in ("n", "id", "part", "stem", "optionText", "options")}
    assert q["options"] == ([] if withheld else m["sourceOptionIds"])
    if withheld:
        assert not any(k in q for k in ("figureRegion", "figureRegions", "optionFigureRegions"))
        row["withheld"] = True
    else:
        row["optionIdStatus"] = "Printed NTA choice IDs preserved."
    fig = q.get("figureRegions", q.get("figureRegion"))
    assert bool(fig) == ("[[figure]]" in row["stem"])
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
assert set(key) == {str(i) for i in range(1,146)}
assert sorted(int(o) for r in index["rows"] for o in r["sourceOptionIds"]) == list(range(1,581))
assert key["88"] == ["351", "352"]
assert key["121"] == "dropped"
assert key["137"] == "excluded"
assert len(list(out.glob("*.png"))) == sum(int("figure" in q)+sum(x is not None for x in q.get("optionFigures", [])) for q in rows)
data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="User-supplied original NTA June 2021 Life Sciences Shift 1 response-sheet scan, 17 February 2022, 9 AM–12 PM. English text and original printed question and option IDs preserved except Q71, which is withheld and cannot be attempted or scored. Figures are bounded original examination crops; no candidate records, publisher ads, or marked answer lines are included.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={"88": "NTA accepts printed option IDs 351 and 352.",
                 "121": "NTA dropped this question and awards full marks only if attempted.",
                 "137": "Question not available for attempts or scoring."},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print(f"145 numbered slots, 144 original questions, 576 options, {len(list(out.glob('*.png')))} original crops, and 144 scored questions (including one official drop), 1 withheld")
