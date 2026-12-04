#!/usr/bin/env python3
"""Create a staging build using verified R2 URLs. Keep source and fallback files."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
import hashlib

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dist", default="dist")
    ap.add_argument("--manifest", required=True)
    args = ap.parse_args()
    root = Path(args.dist).resolve()
    manifest = json.loads(Path(args.manifest).read_text())
    if not manifest:
        raise SystemExit("Empty public manifest")
    origins = set()
    mapping = {}
    for name, info in manifest.items():
        p = root / name
        if not name.startswith("assets/") or not p.resolve().is_relative_to(root) or not p.is_file():
            raise SystemExit("Unexpected deployed asset: " + name)
        if hashlib.sha256(p.read_bytes()).hexdigest() != info["sha256"]:
            raise SystemExit("Staging asset hash changed: " + name)
        u = urlsplit(info["url"])
        if u.scheme != "https" or not u.netloc or u.username or u.password:
            raise SystemExit("Invalid public URL")
        origins.add(u.scheme + "://" + u.netloc)
        mapping["/" + name] = info["url"]
    if len(origins) != 1:
        raise SystemExit("Expected a single public origin")
    origin = origins.pop()
    # Match complete root-relative URLs only; never change already absolute URLs.
    pattern = re.compile(r"(?<![A-Za-z0-9_./:%-])(?:" + "|".join(re.escape(k) for k in sorted(mapping, key=len, reverse=True)) + r")(?![A-Za-z0-9_./%-])")
    text_suffixes = {".html", ".css", ".js", ".mjs", ".json", ".xml"}
    files = replacements = 0
    for p in root.rglob("*"):
        if not p.is_file() or p.suffix.lower() not in text_suffixes:
            continue
        source = p.read_text(encoding="utf-8")
        output, n = pattern.subn(lambda m: mapping[m.group()], source)
        if n:
            p.write_text(output, encoding="utf-8")
            files += 1
            replacements += n
    headers = root / "_headers"
    if headers.exists():
        content = headers.read_text()
        if "img-src 'self'" not in content:
            raise SystemExit("Expected CSP img-src directive not found")
        headers.write_text(content.replace("img-src 'self'", "img-src 'self' " + origin, 1))
    if not replacements:
        raise SystemExit("No media references were replaced")
    print(f"Staging: {replacements} root-relative references replaced across {files} files; originals retained")

if __name__ == "__main__":
    main()
