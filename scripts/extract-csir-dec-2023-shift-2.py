"""Rebuild the reviewed December 2023 Shift 2 release using exact uploaded bytes."""
import hashlib
import json
import pathlib
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2023-december-shift-2")
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
source = pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 181
out = base / "original-figures"
out.mkdir(exist_ok=True)

def sha(blob):
    return hashlib.sha1(b"blob " + str(len(blob)).encode() + b"\0" + blob).hexdigest()

def crop(number, point_rect, label, option=None):
    page, x0, y0, x1, y1 = point_rect
    p = doc[page - 1]
    import math
    x0, y0, x1, y1 = math.floor(x0), math.floor(y0), math.ceil(x1), math.ceil(y1)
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
            crop(n, b, q.get("optionFigureAlts", q["optionText"])[i-1], i)
            for i, b in enumerate(q["optionFigureRegions"], 1)
        ]
    rows.append(row)
    score = m["correctSourceOptions"]
    key[qid] = score if score == "dropped" else [q["options"][i-1] for i in score]
assert len(rows) == 145
assert sorted(map(int, key)) == list(range(703201, 703346))
assert len(list(out.glob("*.png"))) == sum(int("figure" in q)+len(q.get("optionFigures", [])) for q in rows)
assert key["703208"] == ["703208-local-3", "703208-local-4"]
assert key["703222"] == ["703222-local-1", "703222-local-2"]
assert key["703326"] == ["703326-local-2", "703326-local-3"]
assert all(isinstance(options, list) for options in key.values())
data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="User-supplied December 2023 Shift 2 paper, 26 December 2023, 3 PM–6 PM. English question order and original question IDs preserved. Figure assets are bounded, original crops from the checksum-verified PDF. Native transcription was checked against the paper; original option IDs are not printed and local IDs preserve the order.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={"703208": "Official NTA key accepts either option 3 or option 4.",
                 "703222": "Official NTA key accepts either option 1 or option 2.",
                 "703326": "Official NTA key accepts either option 2 or option 3."},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print(f"145 native questions, 580 options, {len(list(out.glob('*.png')))} original crops, and 145 official scoring rows")
