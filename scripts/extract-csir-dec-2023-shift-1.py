"""Rebuild the reviewed December 2023 Shift 1 release using exact uploaded bytes."""
import hashlib
import json
import pathlib
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2023-december-shift-1")
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
source = pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 179
out = base / "original-figures"
out.mkdir(exist_ok=True)

def sha(blob):
    return hashlib.sha1(b"blob " + str(len(blob)).encode() + b"\0" + blob).hexdigest()

def crop(number, point_rect, label, option=None):
    page, x0, y0, x1, y1 = point_rect
    p = doc[page - 1]
    box = fitz.Rect(x0, y0, x1, y1)
    assert p.rect.contains(box) and box != p.rect
    pix = p.get_pixmap(matrix=fitz.Matrix(2, 2), clip=box, alpha=False)
    assert pix.width == (x1-x0)*2 and pix.height == (y1-y0)*2
    filename = f"figure-{number}" + (f"-option-{option}" if option else "") + ".png"
    path = out / filename
    Image.frombytes("RGB", (pix.width, pix.height), pix.samples).save(path, "PNG", optimize=True)
    return dict(kind="original-crop", page=page, box=[2*x0, 2*y0, 2*x1, 2*y1],
                sourceSize=[int(p.rect.width*2), int(p.rect.height*2)], alt=label,
                file="original-figures/" + filename, blobSha=sha(path.read_bytes()))

def jsonbytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()

rows, key = [], {}
for q, m in zip(draft, index["rows"], strict=True):
    n, qid = q["n"], q["id"]
    assert n == m["n"] == len(rows)+1 and qid == m["questionId"] and q["part"] == m["part"]
    if q.get("withheld"):
        assert m.get("withheld") and m["correctSourceOptions"] == "excluded"
        assert q["options"] == q["optionText"] == []
        rows.append({k: q[k] for k in ("n","id","part","options","optionText","withheld","stem")})
        key[qid] = "excluded"
        continue
    assert len(q["optionText"]) == len(set(q["optionText"])) == 4
    assert all(t.strip() for t in [q["stem"], *q["optionText"]])
    row = {k: q[k] for k in ("n", "id", "part", "stem", "optionText", "options")}
    row["optionIdStatus"] = "Original option IDs not printed; internal identifiers preserve original option positions."
    assert bool(q.get("figureRegion")) == ("[[figure]]" in row["stem"])
    if q.get("figureRegion"):
        row["figure"] = crop(n, q["figureRegion"], q["figureAlt"])
    if q.get("optionFigureRegions"):
        assert len(q["optionFigureRegions"]) == 4
        row["optionFigures"] = [
            crop(n, b, q["optionText"][i-1], i)
            for i, b in enumerate(q["optionFigureRegions"], 1)
        ]
    rows.append(row)
    score = m["correctSourceOptions"]
    key[qid] = score if score == "dropped" else [q["options"][i-1] for i in score]
assert len(rows) == 145
assert sorted(map(int, key)) == list(range(703001, 703146))
assert len(list(out.glob("*.png"))) == 29
assert key["703070"] == ["703070-local-1", "703070-local-3"]
assert key["703092"] == "dropped"
assert key["703098"] == ["703098-local-2", "703098-local-4"]
data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="User-supplied December 2023 Shift 1 paper, 26 December 2023, 9 AM–12 PM. English question order and original question IDs preserved. Figure assets are bounded, original crops from the checksum-verified PDF. Native transcription was checked against the paper; original option IDs are not printed and local IDs preserve the order.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={"703070": "Official NTA key accepts either option 1 or option 3.",
                 "703092": "NTA dropped this question and awards full credit only if it was attempted.",
                 "703098": "Official NTA key accepts either option 2 or option 4.",
                 **{id: "Question not available for attempts or scoring." for id, grade in key.items() if grade == "excluded"}},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print("145 native slots,", sum(len(r["options"]) for r in rows), "available options, 29 original crops, and 145 grading rows")
