#!/usr/bin/env python3
from __future__ import annotations

import concurrent.futures
import io
import os
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path('/Users/alice/Documents/github/sydf/assets/public')
IMAGE_EXTS = {'.webp', '.png', '.jpg', '.jpeg'}


def classify_target(rel_posix: str) -> tuple[tuple[int, int], int, int]:
    """Return ((max_w, max_h), quality, reencode_threshold_bytes)."""
    parts = rel_posix.split('/')
    name = parts[-1].lower()
    if (
        (len(parts) >= 4 and parts[0] == 'divination-themes' and parts[2] == 'cards')
        or (len(parts) >= 3 and parts[0] == 'card-decks')
    ):
        return (360, 540), 76, 36 * 1024

    if len(parts) >= 4 and parts[0] == 'divination-themes' and parts[2] in ('fortune-status', 'xiaoliuren'):
        return (440, 560), 76, 45 * 1024

    if len(parts) == 3 and parts[0] == 'divination-themes':
        if name.startswith('banner'):
            return (1200, 1200), 78, 120 * 1024
        return (512, 512), 78, 120 * 1024

    return (1200, 1200), 78, 120 * 1024


def encode_image(im: Image.Image, ext: str, quality: int) -> bytes:
    buf = io.BytesIO()
    if ext == '.webp':
        mode = 'RGBA' if ('A' in im.mode or 'transparency' in im.info) else 'RGB'
        if im.mode != mode:
            im = im.convert(mode)
        im.save(buf, format='WEBP', quality=quality, method=6)
    elif ext in ('.jpg', '.jpeg'):
        if im.mode != 'RGB':
            im = im.convert('RGB')
        im.save(buf, format='JPEG', quality=quality, optimize=True)
    else:
        im.save(buf, format='PNG', optimize=True)
    return buf.getvalue()


def process_one(full_path_str: str) -> tuple[str, int, int, bool]:
    full_path = Path(full_path_str)
    rel_posix = full_path.relative_to(ROOT).as_posix()
    ext = full_path.suffix.lower()
    old_size = full_path.stat().st_size
    (max_w, max_h), quality, threshold = classify_target(rel_posix)

    with Image.open(full_path) as raw:
        im = ImageOps.exif_transpose(raw)
        w, h = im.size
        needs_resize = w > max_w or h > max_h
        if not needs_resize and old_size <= threshold:
            return rel_posix, old_size, old_size, False

        work = im.copy()
        if needs_resize:
            work.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)

    new_bytes = encode_image(work, ext, quality)
    # Double check encoded image decodes cleanly
    with Image.open(io.BytesIO(new_bytes)) as check:
        check.load()

    new_size = len(new_bytes)
    if needs_resize or new_size < old_size * 0.90:
        if new_size < old_size:
            tmp_path = full_path.with_suffix(full_path.suffix + '.tmp')
            tmp_path.write_bytes(new_bytes)
            os.replace(tmp_path, full_path)
            return rel_posix, old_size, new_size, True

    return rel_posix, old_size, old_size, False


def group_key(rel_posix: str) -> str:
    parts = rel_posix.split('/')
    if parts[0] == 'divination-themes' and len(parts) >= 2:
        return f'{parts[0]}/{parts[1]}'
    if parts[0] == 'card-decks' and len(parts) >= 3:
        return f'{parts[0]}/{parts[1]}/{parts[2]}'
    return parts[0]


def main() -> None:
    targets: list[str] = []
    for dp, _, fns in os.walk(ROOT):
        for fn in fns:
            if fn.startswith('.'):
                continue
            p = Path(dp) / fn
            if p.suffix.lower() in IMAGE_EXTS:
                targets.append(str(p))
    targets.sort()

    stats: dict[str, list[int]] = {}
    changed_count = 0
    total_before = 0
    total_after = 0

    with concurrent.futures.ProcessPoolExecutor() as pool:
        for rel_posix, old_sz, new_sz, changed in pool.map(process_one, targets, chunksize=24):
            total_before += old_sz
            total_after += new_sz
            if changed:
                changed_count += 1
            gk = group_key(rel_posix)
            entry = stats.setdefault(gk, [0, 0, 0])
            entry[0] += 1
            entry[1] += old_sz
            entry[2] += new_sz

    print(f'Scanned {len(targets)} images, compressed {changed_count} files.')
    print(f'Total: {total_before / 1048576:.2f} MB -> {total_after / 1048576:.2f} MB')
    for gk in sorted(stats):
        cnt, before, after = stats[gk]
        print(f'  {gk:36s} {cnt:4d} files  {before / 1048576:6.2f} MB -> {after / 1048576:6.2f} MB')


if __name__ == '__main__':
    main()
