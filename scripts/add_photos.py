#!/usr/bin/env python3
"""
Add food & travel photos to the site, safely.

  1. Put photos in photo-inbox/ (git-ignored, never committed):
       photo-inbox/travel/Porto, Portugal/IMG_0001.jpg   <- the folder name becomes the place
       photo-inbox/food/Tokyo, Japan/ramen.jpg           <- place folders are optional for food
       photo-inbox/food/dumplings.jpg
  2. npm run photos        (or: python scripts/add_photos.py)
  3. Optionally add a "caption" to the new entries in src/content/photos.json.

Every photo is rebuilt from its pixels alone, so GPS coordinates, camera details and every
other bit of metadata are dropped (phones embed exact locations). Only the month it was
taken is kept. Re-running is safe: photos already added are skipped, and captions you've
written are left alone.

Needs Pillow (pip install pillow). HEIC isn't supported; export those as JPEG first
(iPhone: Settings > Camera > Formats > Most Compatible, or share/export as JPEG).
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
CATEGORIES = ('travel', 'food')
EXTS = {'.jpg', '.jpeg', '.png', '.webp'}
LARGE, THUMB = 1600, 800  # long edge (viewer) / width (grid)


def slug(text: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')[:40]


def taken_month(im: Image.Image) -> str | None:
    """'YYYY-MM' from DateTimeOriginal (or DateTime), read before the metadata is discarded."""
    exif = im.getexif()
    raw = exif.get_ifd(0x8769).get(0x9003) or exif.get(0x0132)
    if isinstance(raw, str) and re.match(r'^\d{4}:\d{2}', raw):
        return raw[:7].replace(':', '-')
    return None


def pixels_only(im: Image.Image) -> tuple[Image.Image, bytes | None]:
    """Apply the EXIF rotation, then copy the pixels into a brand-new image (no metadata)."""
    icc = im.info.get('icc_profile')  # colour profile only; keeps colours right, says nothing about you
    im = ImageOps.exif_transpose(im).convert('RGB')
    fresh = Image.new('RGB', im.size)
    fresh.paste(im)
    return fresh, icc


def scaled(im: Image.Image, *, long_edge: int | None = None, width: int | None = None) -> Image.Image:
    w, h = im.size
    s = min(1.0, long_edge / max(w, h)) if long_edge else min(1.0, width / w)
    return im if s >= 1 else im.resize((round(w * s), round(h * s)), Image.LANCZOS)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--inbox', type=Path, default=ROOT / 'photo-inbox')
    ap.add_argument('--public', type=Path, default=ROOT / 'public')
    ap.add_argument('--manifest', type=Path, default=ROOT / 'src' / 'content' / 'photos.json')
    args = ap.parse_args()

    for cat in CATEGORIES:
        (args.inbox / cat).mkdir(parents=True, exist_ok=True)
    out_dir = args.public / 'photos'
    out_dir.mkdir(parents=True, exist_ok=True)

    manifest = json.loads(args.manifest.read_text(encoding='utf-8')) if args.manifest.exists() else []
    known = {p['id'] for p in manifest}
    added, skipped = [], []

    for cat in CATEGORIES:
        base = args.inbox / cat
        for f in sorted(base.rglob('*')):
            if not f.is_file():
                continue
            ext = f.suffix.lower()
            if ext in {'.heic', '.heif'}:
                skipped.append(f'{f.relative_to(args.inbox)} (HEIC: export as JPEG first)')
                continue
            if ext not in EXTS:
                continue
            rel = f.relative_to(base)
            place = rel.parts[0] if len(rel.parts) > 1 else None
            digest = hashlib.sha1(f.read_bytes()).hexdigest()[:8]
            pid = '-'.join(x for x in (cat, slug(place) if place else None, digest) if x)
            if pid in known:
                continue

            with Image.open(f) as src:
                taken = taken_month(src)
                im, icc = pixels_only(src)
            large = scaled(im, long_edge=LARGE)
            thumb = scaled(im, width=THUMB)
            large.save(out_dir / f'{pid}.webp', 'WEBP', quality=80, method=6, icc_profile=icc)
            thumb.save(out_dir / f'{pid}-sm.webp', 'WEBP', quality=75, method=6, icc_profile=icc)

            # Belt and braces: the output must carry no EXIF at all.
            for out in (out_dir / f'{pid}.webp', out_dir / f'{pid}-sm.webp'):
                with Image.open(out) as check:
                    if len(check.getexif()):
                        raise SystemExit(f'metadata survived in {out}; not adding it')

            entry = {'id': pid, 'category': cat}
            if place:
                entry['place'] = place
            entry['caption'] = ''
            if taken:
                entry['taken'] = taken
            entry.update(src=f'photos/{pid}.webp', thumb=f'photos/{pid}-sm.webp', width=large.width, height=large.height)
            manifest.append(entry)
            known.add(pid)
            added.append(f'{cat}: {place or "-"} ({rel.name})')

    manifest.sort(key=lambda p: p.get('taken') or '', reverse=True)  # newest first; undated last
    args.manifest.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')

    print(f'Added {len(added)} photo(s); {len(manifest)} in total.')
    for line in added:
        print('  +', line)
    for line in skipped:
        print('  skipped', line)
    if added:
        print(f'Captions: edit {args.manifest.relative_to(ROOT) if args.manifest.is_relative_to(ROOT) else args.manifest}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
