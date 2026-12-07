"""Verify exact approved R2 artwork bytes and supply verified browser fixtures."""
import hashlib
import json
import struct
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import URLError
import time

ROOT = Path(__file__).resolve().parents[1]
RECORDS = {}
for name in ('general-study-artwork.mjs', 'ssc-card-artwork.mjs'):
    text = (ROOT / 'data' / name).read_text(encoding='utf-8')
    entries = json.loads(text[text.index('({')+1:text.rindex('});')+1])
    for key, entry in entries.items():
        expected = 'https://media.biosins.com/media/v1/' + entry['sha256'] + '/' + entry['sourcePath']
        if name == 'general-study-artwork.mjs' and key in {'environment-sustainability', 'english', 'computer-knowledge', 'banking-financial-awareness', 'teaching-research-aptitude', 'quantitative-aptitude'}:
            expected += '?v=' + entry['sha256'][:12]
        assert entry['path'] == expected, entry['path']
        assert expected not in RECORDS
        RECORDS[expected] = entry
assert len(RECORDS) == 21

@lru_cache(maxsize=32)
def verified_image(url):
    entry = RECORDS[url]
    for attempt in range(3):
        try:
            with urlopen(Request(url, headers={'User-Agent': 'BioSins-Media-Verification/1.0', 'Accept': 'image/png'}), timeout=30) as result:
                assert result.status == 200 and result.headers.get_content_type() == 'image/png', url
                raw = result.read()
            break
        except URLError:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)
    assert len(raw) == entry['bytes'], url
    assert hashlib.sha256(raw).hexdigest() == entry['sha256'], url
    assert raw[:8] == b'\x89PNG\r\n\x1a\n' and raw[25] == 6, url
    assert struct.unpack('>II', raw[16:24]) == (entry['width'], entry['height']), url
    return raw

def serve_r2_artwork(route):
    url = route.request.url
    if url not in RECORDS:
        return False
    route.fulfill(status=200, body=verified_image(url), content_type='image/png')
    return True

if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=8) as executor:
        sizes = list(executor.map(lambda url: len(verified_image(url)), RECORDS))
    print(f'Verified {len(sizes)} exact public R2 PNGs; {sum(sizes)} bytes')
