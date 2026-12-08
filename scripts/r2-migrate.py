#!/usr/bin/env python3
"""Lossless R2-first upload. Never modifies or deletes source files."""
import argparse
import concurrent.futures
import hashlib
import json
import mimetypes
import os
from pathlib import Path
import re
import subprocess
from urllib.parse import quote, urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import time

BUCKET = "biosins-media"
EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif", ".bmp", ".tif", ".tiff", ".ico"}
KEEP = {"assets/favicon.svg", "assets/something-cooking.svg"}

def eligible(name):
    p = Path(name)
    return (not p.is_absolute() and ".." not in p.parts and
            name not in KEEP and p.suffix.lower() in EXTENSIONS and
            (name.startswith("assets/") or name.startswith("data/papers/")))

def object_key(name, digest):
    return "media/v1/" + digest + "/" + name

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--path", action="append", help="New local image under assets/ or data/papers/; may be untracked. Repeat for multiple images.")
    parser.add_argument("--manifest", default="r2-migration-manifest.json")
    parser.add_argument("--source-root", default=".", help="Built website directory, or repository root by default.")
    parser.add_argument("--public-origin", default=os.getenv("R2_PUBLIC_ORIGIN", ""))
    parser.add_argument("--workers", type=int, default=12)
    parser.add_argument("--inventory-only", action="store_true")
    args = parser.parse_args()
    root = Path(args.source_root).resolve()
    if not 1 <= args.workers <= 32:
        raise SystemExit("Workers must be between 1 and 32")
    if args.path:
        names = args.path
    elif root == Path.cwd().resolve():
        names = subprocess.check_output(["git", "ls-files", "-z"]).decode().split("\0")
    else:
        names = [p.relative_to(root).as_posix() for p in (root / "assets").rglob("*") if p.is_file()]
    names = sorted(set(n for n in names if eligible(n)))
    if not names:
        raise SystemExit("No eligible images")
    public = args.public_origin.rstrip("/")
    if public:
        u = urlsplit(public)
        if u.scheme != "https" or not u.hostname or u.path or u.query or u.fragment or u.username or u.password or u.hostname.endswith(".r2.cloudflarestorage.com"):
            raise SystemExit("Public origin must be a public HTTPS origin, not the authenticated S3 endpoint")
    manifest = {}
    for name in names:
        p = root / name
        if not p.is_file() or p.is_symlink() or not p.resolve().is_relative_to(root):
            raise SystemExit("Missing or unsafe source: " + name)
        raw = p.read_bytes()
        digest = hashlib.sha256(raw).hexdigest()
        mime = {".svg": "image/svg+xml", ".webp": "image/webp", ".avif": "image/avif"}.get(p.suffix.lower()) or mimetypes.guess_type(name)[0] or "application/octet-stream"
        key = object_key(name, digest)
        manifest[name] = {"key": key, "sha256": digest, "bytes": len(raw), "content_type": mime}
        if public:
            manifest[name]["url"] = public + "/" + quote(key, safe="/")
    if args.inventory_only:
        Path(args.manifest).write_text(json.dumps(manifest, indent=2) + "\n")
        print(f"Inventory: {len(manifest)} images, {sum(x['bytes'] for x in manifest.values())} bytes")
        return

    import boto3
    from botocore.config import Config
    from botocore.exceptions import ClientError
    endpoint = os.environ.get("R2_ENDPOINT", "").rstrip("/").removesuffix("/" + BUCKET)
    if not re.fullmatch(r"https://[a-f0-9]{32}\.r2\.cloudflarestorage\.com", endpoint):
        raise SystemExit("Missing or invalid R2 S3 endpoint")
    if not os.getenv("AWS_ACCESS_KEY_ID") or not os.getenv("AWS_SECRET_ACCESS_KEY"):
        raise SystemExit("Missing R2 credentials")
    client = boto3.client("s3", endpoint_url=endpoint, region_name="auto", config=Config(max_pool_connections=max(16, args.workers), retries={"max_attempts": 5, "mode": "standard"}, request_checksum_calculation="when_required", response_checksum_validation="when_required"))
    client.list_objects_v2(Bucket=BUCKET, MaxKeys=1)

    def transfer(item):
        name, info = item
        raw = (root / name).read_bytes()
        if hashlib.sha256(raw).hexdigest() != info["sha256"]:
            raise RuntimeError("Source changed: " + name)
        key = info["key"]
        try:
            response = client.get_object(Bucket=BUCKET, Key=key)
            existing = response["Body"].read()
        except ClientError as exc:
            if exc.response.get("Error", {}).get("Code") not in {"NoSuchKey", "404", "NotFound"}:
                raise
            client.put_object(Bucket=BUCKET, Key=key, Body=raw, ContentType=info["content_type"], CacheControl="public, max-age=31536000, immutable", Metadata={"sha256": info["sha256"]})
            response = client.get_object(Bucket=BUCKET, Key=key)
            existing = response["Body"].read()
        if existing != raw:
            raise RuntimeError("R2 byte mismatch: " + name)
        if response.get("ContentType") != info["content_type"]:
            raise RuntimeError("R2 content type mismatch: " + name)
        if public:
            for attempt in range(6):
                try:
                    with urlopen(Request(info["url"], headers={"User-Agent": "BioSins-Media-Verification/1.0", "Accept": "image/*"}), timeout=45) as result:
                        if result.status != 200 or result.read() != raw:
                            raise RuntimeError("Public byte mismatch: " + name)
                        if result.headers.get_content_type() != info["content_type"]:
                            raise RuntimeError("Public content type mismatch: " + name)
                    break
                except (HTTPError, URLError) as exc:
                    if attempt == 5 or (isinstance(exc, HTTPError) and exc.code not in {429, 500, 502, 503, 504}):
                        raise RuntimeError(f"Public delivery failed for {name}: {exc}") from exc
                    time.sleep(min(60, 2 ** (attempt + 1)))
        return name

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        for count, name in enumerate(pool.map(transfer, manifest.items()), 1):
            if count % 100 == 0 or count == len(manifest):
                print(f"Verified {count}/{len(manifest)}", flush=True)
    Path(args.manifest).write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Verified {len(manifest)} R2 objects; public verification: {'passed' if public else 'not configured'}")
    if not public:
        print("Do not switch website references or remove repository images until public delivery is verified.")

if __name__ == "__main__":
    main()
