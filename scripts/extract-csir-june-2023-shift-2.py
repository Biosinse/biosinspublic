"""Rebuild the reviewed June 2023 Shift 2 release using exact uploaded bytes."""
import hashlib
import json
import pathlib
import re
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2023-december-2022-june-2023-shift-2")
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
source = pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 131
layout = []
for page in doc:
    for x0, y0, _, _, text, *_ in sorted(page.get_text("blocks"), key=lambda b: b[1]):
        header = re.fullmatch(r"\s*(\d{1,3})\s+([0-9]{6})(?:\s+[\d.]+){0,2}\s*", text)
        marker = re.fullmatch(r"\s*A([1-4])\s*:\s*([1-4])\s*", text)
        if header and x0 < 30:
            layout.append((int(header[1]), header[2], page.number+1, []))
        if marker:
            layout[-1][3].append((int(marker[1]), int(marker[2])))
        elif page.number == 20 and layout[-1][0] == 28 and re.fullmatch(r"A2\s+2\s*", text):
            # Q28 prints A2 and 2 before the page break; its colon is on page 22.
            assert doc[21].get_text("blocks")[0][4].strip() == ":"
            layout[-1][3].append((2, 2))
assert [(n, qid, page) for n, qid, page, _ in layout] == [
    (r["n"], r["questionId"], r["headerPage"]) for r in index["rows"]
]
assert all(v == [(i, i) for i in range(1, 5)] for _, _, _, v in layout)
out = base / "original-figures"
out.mkdir(exist_ok=True)

def sha(blob):
    return hashlib.sha1(b"blob " + str(len(blob)).encode() + b"\0" + blob).hexdigest()

def slice_original(point_rect):
    page, x0, y0, x1, y1 = point_rect
    assert 1 <= page <= 131, "Only examination pages may be used"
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
    assert withheld == (n in (27, 89))
    assert len(q["optionText"]) == len(set(q["optionText"])) == (0 if withheld else 4)
    assert all(t.strip() for t in [q["stem"], *q["optionText"]])
    row = {k: q[k] for k in ("n", "id", "part", "stem", "optionText", "options")}
    assert q["options"] == ([] if withheld else [f"{qid}-local-{i}" for i in range(1, 5)])
    if withheld:
        assert not any(k in q for k in ("figureRegion", "figureRegions", "optionFigureRegions"))
        row["withheld"] = True
    else:
        row["optionIdStatus"] = "Original paper prints numbered answer choices. Internal IDs preserve their order."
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
    score = m["correctSourceOptions"]
    assert score == "dropped" or (isinstance(score, list) and all(i in range(1,5) for i in score))
    key[qid] = "excluded" if withheld else score if score == "dropped" else [q["options"][i-1] for i in score]
assert len(rows) == 145
assert set(key) == {str(i) for i in range(703501,703646)}
assert key["703544"] == ["703544-local-2", "703544-local-4"]
assert key["703550"] == "dropped"
assert len(list(out.glob("*.png"))) == sum(int("figure" in q)+sum(x is not None for x in q.get("optionFigures", [])) for q in rows)
data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="Original NTA December 2022–June 2023 merged-cycle Life Sciences Shift 2 question paper preserved by the National Digital Library of India, 6 June 2023, 3 PM–6 PM. English question text and original question IDs preserved except Q27 and Q89, which are withheld and cannot be attempted or scored. Figure assets use bounded original examination crops.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={"703527": "Question not available for attempts or scoring.",
                 "703544": "NTA accepts either original option 2 or option 4.",
                 "703550": "NTA dropped this question; full marks apply only if attempted.",
                 "703589": "Question not available for attempts or scoring."},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print(f"145 numbered slots, 143 original questions, 572 options, {len(list(out.glob('*.png')))} original crops, and 143 scored questions (including one official drop), 2 withheld")
