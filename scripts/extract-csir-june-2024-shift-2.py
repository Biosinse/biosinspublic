"""Reproduce June 2024 Shift 2 from the exact uploaded PDF; never publish paper pages."""
import hashlib
import io
import json
import pathlib
import sys

import fitz
from PIL import Image

base = pathlib.Path("data/papers/csir-2024-june-shift-2")
source = pathlib.Path(sys.argv[1])
index = json.loads((base / "source-index.draft.json").read_text())
draft = json.loads((base / "native-transcription.draft.json").read_text())["rows"]
assert hashlib.sha256(source.read_bytes()).hexdigest() == index["sourceSha256"]
doc = fitz.open(source)
assert len(doc) == 168
out = base / "original-figures"
out.mkdir(exist_ok=True)

boxes = {
  "6": [
    9,
    199,
    73,
    368,
    230
  ],
  "7": [
    10,
    167,
    174,
    440,
    376
  ],
  "12": [
    16,
    117,
    64,
    466,
    267
  ],
  "18": [
    22,
    184,
    514,
    419,
    662
  ],
  "20": [
    25,
    144,
    73,
    458,
    296
  ],
  "38": [
    38,
    39,
    62,
    387,
    271
  ],
  "41": [
    40,
    55,
    463,
    371,
    639
  ],
  "72": [
    67,
    26,
    145,
    449,
    350
  ],
  "79": [
    75,
    96,
    124,
    353,
    365
  ],
  "83": [
    80,
    71,
    87,
    376,
    263
  ],
  "84": [
    82,
    109,
    181,
    325,
    314
  ],
  "86": [
    85,
    64,
    112,
    354,
    264
  ],
  "91": [
    91,
    101,
    94,
    330,
    255
  ],
  "96": [
    97,
    105,
    149,
    338,
    329
  ],
  "103": [
    106,
    94,
    158,
    375,
    463
  ],
  "105": [
    109,
    45,
    73,
    405,
    226
  ],
  "106": [
    110,
    135,
    117,
    285,
    194
  ],
  "107": [
    111,
    83,
    70,
    374,
    266
  ],
  "109": [
    115,
    35,
    154,
    111,
    413
  ],
  "110": [
    117,
    102,
    78,
    342,
    273
  ],
  "117": [
    128,
    103,
    60,
    325,
    159
  ],
  "118": [
    130,
    35,
    143,
    464,
    226
  ],
  "120": [
    133,
    83,
    103,
    404,
    189
  ],
  "123": [
    137,
    86,
    107,
    340,
    260
  ],
  "127": [
    142,
    37,
    163,
    418,
    345
  ],
  "135": [
    151,
    38,
    92,
    273,
    269
  ],
  "138": [
    154,
    27,
    77,
    387,
    308
  ],
  "143": [
    160,
    98,
    58,
    312,
    227
  ]
}
option_boxes = {
  "47": [
    [
      46,
      54,
      478,
      195,
      555
    ],
    [
      46,
      190,
      478,
      362,
      555
    ],
    [
      46,
      51,
      560,
      191,
      634
    ],
    [
      46,
      191,
      559,
      362,
      634
    ]
  ],
  "84": [
    [
      82,
      70,
      374,
      219,
      463
    ],
    [
      82,
      223,
      374,
      391,
      463
    ],
    [
      82,
      70,
      476,
      219,
      560
    ],
    [
      82,
      223,
      476,
      391,
      560
    ]
  ],
  "109": [
    [
      115,
      121,
      185,
      255,
      293
    ],
    [
      115,
      269,
      185,
      410,
      293
    ],
    [
      115,
      121,
      295,
      255,
      397
    ],
    [
      115,
      269,
      295,
      410,
      397
    ]
  ]
}
boxes = {int(n): box for n, box in boxes.items()}
option_boxes = {int(n): box for n, box in option_boxes.items()}

def sha(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()

def crop(n, coords, alt, option=None):
    page, x0, y0, x1, y1 = coords
    r = fitz.Rect(x0, y0, x1, y1)
    p = doc[page - 1]
    assert p.rect.contains(r) and r != p.rect
    pix = p.get_pixmap(matrix=fitz.Matrix(2, 2), clip=r, alpha=False)
    assert pix.width == 2 * (x1 - x0) and pix.height == 2 * (y1 - y0)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    file = "figure-" + str(n) + (f"-option-{option}" if option else "") + ".png"
    dst = out / file
    img.save(dst, format="PNG", optimize=True)
    return dict(kind="original-crop", page=page, box=[2*x0, 2*y0, 2*x1, 2*y1],
                sourceSize=[int(2*p.rect.width), int(2*p.rect.height)], alt=alt,
                file="original-figures/" + file, blobSha=sha(dst.read_bytes()))

rows = []
key = {}
for q, m in zip(draft, index["rows"], strict=True):
    n, qid = q["n"], q["id"]
    assert n == m["n"] == len(rows)+1 and qid == m["questionId"] and q["part"] == m["part"]
    assert len(q["optionText"]) == len(set(q["optionText"])) == 4
    assert all(x.strip() for x in [q["stem"], *q["optionText"]])
    assert bool(q.get("figureRequired")) == (n in boxes) == ("[[figure]]" in q["stem"])
    assert bool(q.get("optionFiguresRequired")) == (n in option_boxes)
    r = {k: q[k] for k in ("n", "id", "part", "stem", "optionText", "options")}
    r["optionIdStatus"] = "Original option IDs not printed; internal identifiers preserve original option positions."
    if n in boxes:
        r["figure"] = crop(n, boxes[n], q["figureAlt"])
    if n in option_boxes:
        r["optionFigures"] = [
            crop(n, b, q["optionText"][i-1], i)
            for i, b in enumerate(option_boxes[n], 1)
        ]
    rows.append(r)
    key[qid] = [q["options"][m["correctSourceOption"] - 1]]
assert len(rows) == 145
assert sorted(map(int, key)) == list(range(703001, 703146))
assert len(list(out.glob("*.png"))) == 40

def jsonbytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()

data = jsonbytes(rows)
(base / "native-questions.json").write_bytes(data)
manifest = dict(
    format="native-v2", reviewStatus="approved", figurePolicy="original-crops-only",
    nativeBlobSha=sha(data), keySource=index["officialKeySource"],
    source="User-supplied June 2024 Shift 2 paper, 26 July 2024, 3–6 PM. Original English question order and IDs preserved. Figures are bounded crops rendered from the checksum-verified PDF. Matching tables use native text. Original option IDs were not printed; stable local IDs follow the printed choice order. Targeted editorial and visual review; not a second independent line-by-line audit.",
    answerKeyType="official-source-copy", answerKey=key,
    answerNotes={"703057": "The original question says Ian Pavlov; the researcher was Ivan Pavlov."},
)
(base / "manifest.json").write_bytes(jsonbytes(manifest))
print("145 native questions, 580 options, 40 original crops, and 145 official answers")
