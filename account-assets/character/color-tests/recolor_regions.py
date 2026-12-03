#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
宋式衣橱试稿 trial-02：确定性分区换色（保亮度/衣褶）。

方法：以线稿暗像素为墙，膨胀后 4-连通分割，人工选定外衣/裙/腰带连通域；
向墙内中间调生长，并把靠近衣区、颜色接近该区原中位的墙缝像素吸收进来。
着色时保留亮度相对中位的残差，只替换色度。不使用生成模型重绘。

用法：python3 recolor_regions.py
输出写在本脚本同目录。
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
import scipy.ndimage as ndi

ROOT = Path(__file__).resolve().parent
MASTER = Path("/workspace/wardrobe-art-trial/song-wardrobe-character-trial-02-illustration.jpg")
MASK_DIR = ROOT / "masks"

LINE_Y = 145
DILATE_WALLS = 3

BEIZI_LABELS = (15, 16)
SKIRT_LABELS = (21, 43, 44, 45, 46, 47, 48, 49, 50)  # 50 为裙裾碎点
WAIST_LABELS = (20,)
INNER_LABELS = (14,)
FACE_LABELS = (4, 13)
CUFF_LABELS = (27, 29, 31)
HAND_LABELS = (32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42)
SHOE_LABELS = (51, 52)
BG_LABEL = 1

PALETTES = {
    "A": {
        "name": "天水青·米杏",
        "beizi": (176, 204, 196),
        "skirt": (228, 200, 164),
        "waist": (210, 178, 140),
        "file": "song-wardrobe-character-trial-02-color-A.png",
    },
    "B": {
        "name": "黛蓝·浅灰藕",
        "beizi": (92, 110, 126),
        "skirt": (216, 206, 202),
        "waist": (188, 176, 174),
        "file": "song-wardrobe-character-trial-02-color-B.png",
    },
}

LUMA_W = np.array([0.2126, 0.7152, 0.0722], dtype=np.float64)


def luma(rgb: np.ndarray) -> np.ndarray:
    return (rgb.astype(np.float64) * LUMA_W).sum(axis=-1)


def build_labels(im: np.ndarray):
    Y = luma(im)
    strict_lines = Y < LINE_Y
    walls = ndi.binary_dilation(strict_lines, structure=np.ones((DILATE_WALLS, DILATE_WALLS)))
    s4 = np.array([[0, 1, 0], [1, 1, 1], [0, 1, 0]], dtype=np.uint8)
    labels, n = ndi.label(~walls, structure=s4)
    return labels, n, strict_lines, walls, Y


def union_labels(labels: np.ndarray, ids) -> np.ndarray:
    m = np.zeros(labels.shape, dtype=bool)
    for i in ids:
        m |= labels == i
    return m


def grow_into_walls(region, labels, strict_lines, forbidden):
    grown = ndi.binary_dilation(region, structure=np.ones((3, 3)))
    add = grown & (labels == 0) & ~strict_lines & ~forbidden
    return (region | add) & ~forbidden


def resolve_growth(beizi, skirt, waist, labels, strict_lines, forbidden, iterations=2):
    dropped = np.zeros(beizi.shape, dtype=bool)
    for _ in range(iterations):
        add_b = grow_into_walls(beizi, labels, strict_lines, forbidden | skirt | waist) & ~beizi
        add_s = grow_into_walls(skirt, labels, strict_lines, forbidden | beizi | waist) & ~skirt
        add_w = grow_into_walls(waist, labels, strict_lines, forbidden | beizi | skirt) & ~waist
        conflict = (add_b.astype(np.uint8) + add_s.astype(np.uint8) + add_w.astype(np.uint8)) > 1
        dropped |= conflict
        beizi = beizi | (add_b & ~conflict)
        skirt = skirt | (add_s & ~conflict)
        waist = waist | (add_w & ~conflict)
    return beizi, skirt, waist, dropped


def absorb_similar_wall_midtones(region, im, labels, strict_lines, forbidden, ref_rgb, max_dist=8, color_thr=65):
    """吸收线稿厚墙里、颜色接近该衣区的中间调缝隙（如裙褶双线之间的原粉色）。不越过硬线和保护区。"""
    ref = np.array(ref_rgb, dtype=np.float64)
    dist = ndi.distance_transform_edt(~region)
    dcol = np.sqrt(((im.astype(np.float64) - ref) ** 2).sum(axis=-1))
    cand = (labels == 0) & ~strict_lines & ~forbidden & ~region & (dist <= max_dist) & (dcol <= color_thr)
    added = np.zeros_like(region)
    seeds = region.copy()
    struct = np.ones((3, 3), dtype=bool)
    # 厚线墙里的中间调常被 1px 硬线隔开：允许把邻近硬线当踏脚，但不把墨线本身加入着色。
    for _ in range(int(max_dist) * 2):
        spread = ndi.binary_dilation(seeds, structure=struct)
        new = spread & cand & ~seeds
        bridges = spread & strict_lines & ~forbidden & (dist <= max_dist)
        if not new.any() and not (bridges & ~seeds).any():
            break
        added |= new
        seeds |= new | bridges
    return region | added, added


def recolor_luma_residual(im: np.ndarray, mask: np.ndarray, target_rgb, gain: float = 1.0) -> np.ndarray:
    out = im.astype(np.float64)
    if not np.any(mask):
        return out
    Y = luma(out)
    Yref = float(np.median(Y[mask]))
    target = np.array(target_rgb, dtype=np.float64)
    Yt = float((target * LUMA_W).sum())
    Ynew = np.clip(Yt + (Y - Yref) * gain, 6.0, 252.0)
    chroma = target / max(Yt, 1e-6)
    recol = np.clip(Ynew[..., None] * chroma[None, None, :], 0, 255)
    out[mask] = recol[mask]
    return out


def save_mask(path: Path, m: np.ndarray) -> None:
    Image.fromarray((m.astype(np.uint8) * 255)).save(path)


def make_overlay(im, beizi, skirt, waist) -> Image.Image:
    ov = im.astype(np.float64)

    def tint(mask, color, a=0.55):
        c = np.array(color, dtype=np.float64)
        ov[mask] = ov[mask] * (1 - a) + c * a

    tint(beizi, (70, 150, 230))
    tint(skirt, (230, 90, 60))
    tint(waist, (60, 200, 90))
    return Image.fromarray(np.clip(ov, 0, 255).astype(np.uint8))


def frozen_stats(orig, rec, region, name):
    d = np.abs(rec.astype(np.int16) - orig.astype(np.int16))
    per = d.max(axis=2)
    n = int(region.sum())
    changed = per[region]
    return {
        "region": name,
        "pixels": n,
        "mean_abs_maxchan": float(changed.mean()) if n else 0.0,
        "max_abs": int(changed.max()) if n else 0,
        "n_diff_gt0": int((changed > 0).sum()),
        "n_diff_gt2": int((changed > 2).sum()),
        "n_diff_gt5": int((changed > 5).sum()),
    }


def comparison_sheet(orig, img_a, img_b, font_path: Path) -> Image.Image:
    h, w = orig.shape[:2]
    bar = 56
    canvas = Image.new("RGB", (w * 3, h + bar), (247, 242, 234))
    canvas.paste(Image.fromarray(orig), (0, 0))
    canvas.paste(Image.fromarray(img_a), (w, 0))
    canvas.paste(Image.fromarray(img_b), (w * 2, 0))
    draw = ImageDraw.Draw(canvas)
    try:
        font = ImageFont.truetype(str(font_path), 26)
    except OSError:
        font = ImageFont.load_default()
    labels_txt = ["原图", "A 天水青·米杏", "B 黛蓝·浅灰藕"]
    for i, text in enumerate(labels_txt):
        cx = w * i + w // 2
        try:
            box = draw.textbbox((0, 0), text, font=font)
            tw = box[2] - box[0]
        except Exception:
            tw = len(text) * 14
        draw.text((cx - tw // 2, h + 12), text, fill=(70, 62, 54), font=font)
    return canvas


def main():
    MASK_DIR.mkdir(parents=True, exist_ok=True)
    im = np.array(Image.open(MASTER).convert("RGB"))
    assert im.shape[:2] == (1280, 720), im.shape

    labels, nlab, strict_lines, walls, Y = build_labels(im)
    print(f"labels={nlab} line_px={int(strict_lines.sum())} wall_px={int(walls.sum())}")

    beizi0 = union_labels(labels, BEIZI_LABELS)
    skirt0 = union_labels(labels, SKIRT_LABELS)
    waist0 = union_labels(labels, WAIST_LABELS)
    inner = union_labels(labels, INNER_LABELS)
    face = union_labels(labels, FACE_LABELS)
    cuffs = union_labels(labels, CUFF_LABELS)
    hands = union_labels(labels, HAND_LABELS)
    shoes = union_labels(labels, SHOE_LABELS)
    bg = labels == BG_LABEL

    keep_tight = inner | face | cuffs | hands | shoes
    forbidden = ndi.binary_dilation(keep_tight, structure=np.ones((3, 3))) | bg

    beizi, skirt, waist, conflict = resolve_growth(
        beizi0, skirt0, waist0, labels, strict_lines, forbidden, iterations=2
    )

    ref_b = tuple(np.median(im[beizi0], axis=0))
    ref_s = tuple(np.median(im[skirt0], axis=0))
    ref_w = tuple(np.median(im[waist0], axis=0))
    beizi, add_b = absorb_similar_wall_midtones(beizi, im, labels, strict_lines, forbidden | skirt | waist, ref_b)
    skirt, add_s = absorb_similar_wall_midtones(skirt, im, labels, strict_lines, forbidden | beizi | waist, ref_s)
    waist, add_w = absorb_similar_wall_midtones(waist, im, labels, strict_lines, forbidden | beizi | skirt, ref_w)
    conflict2 = ((add_b.astype(np.uint8) + add_s.astype(np.uint8) + add_w.astype(np.uint8)) > 1)
    beizi &= ~conflict2
    skirt &= ~conflict2
    waist &= ~conflict2

    beizi &= ~strict_lines
    skirt &= ~strict_lines
    waist &= ~strict_lines

    paint = beizi | skirt | waist
    frozen = ~paint

    save_mask(MASK_DIR / "beizi.png", beizi)
    save_mask(MASK_DIR / "skirt.png", skirt)
    save_mask(MASK_DIR / "waist.png", waist)
    save_mask(MASK_DIR / "lines.png", strict_lines)
    save_mask(MASK_DIR / "protected.png", frozen)
    save_mask(MASK_DIR / "inner.png", inner)
    save_mask(MASK_DIR / "cuffs_hands.png", cuffs | hands)
    save_mask(MASK_DIR / "shoes.png", shoes)
    save_mask(MASK_DIR / "face_neck.png", face)
    save_mask(MASK_DIR / "background.png", bg)
    make_overlay(im, beizi, skirt, waist).save(MASK_DIR / "preview_overlay.png")

    print(
        "mask px  beizi", int(beizi.sum()), "skirt", int(skirt.sum()), "waist", int(waist.sum()),
        "grow_conflict", int(conflict.sum()), "absorb_conflict", int(conflict2.sum()),
        "absorb_b/s/w", int(add_b.sum()), int(add_s.sum()), int(add_w.sum()),
    )
    for name, m in (("beizi", beizi), ("skirt", skirt), ("waist", waist)):
        ys, xs = np.where(m)
        med = tuple(np.round(np.median(im[m], axis=0)).astype(int))
        print(f"  {name}: bbox x {xs.min()}-{xs.max()} y {ys.min()}-{ys.max()} medianRGB {med} medianY={np.median(Y[m]):.1f}")

    # 清理旧的轮廓抗锯齿蒙版（已弃用，避免误导后续）
    old_fringe = MASK_DIR / "outline_aa_fringe.png"
    if old_fringe.exists():
        old_fringe.unlink()

    results = {}
    for key, pal in PALETTES.items():
        rec = im.astype(np.float64)
        rec = recolor_luma_residual(rec, beizi, pal["beizi"], gain=1.0)
        rec = recolor_luma_residual(rec, skirt, pal["skirt"], gain=1.0)
        rec = recolor_luma_residual(rec, waist, pal["waist"], gain=1.0)
        rec_u = np.clip(np.round(rec), 0, 255).astype(np.uint8)
        out_path = ROOT / pal["file"]
        Image.fromarray(rec_u).save(out_path)
        results[key] = rec_u
        print(f"wrote {out_path.name} {rec_u.shape[1]}x{rec_u.shape[0]}")
        for name, m in (("beizi", beizi), ("skirt", skirt), ("waist", waist)):
            med = tuple(np.round(np.median(rec_u[m], axis=0)).astype(int))
            print(f"  {key} {name} medianRGB {med} medianY={np.median(luma(rec_u)[m]):.1f}")

        subregions = {
            "frozen_all": frozen,
            "background+shadow": bg,
            "inner": inner,
            "face_neck": face,
            "cuffs": cuffs,
            "hands": hands,
            "shoes": shoes,
            "lines": strict_lines,
        }
        for rn, rm in subregions.items():
            st = frozen_stats(im, rec_u, rm, rn)
            print(
                f"  {key} {rn}: n={st['pixels']} mean_maxchan={st['mean_abs_maxchan']:.4f} "
                f"max={st['max_abs']} gt0={st['n_diff_gt0']} gt2={st['n_diff_gt2']} gt5={st['n_diff_gt5']}"
            )

    font = Path("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc")
    sheet = comparison_sheet(im, results["A"], results["B"], font)
    cmp_path = ROOT / "song-wardrobe-character-trial-02-color-compare-OAB.png"
    sheet.save(cmp_path)
    print(f"wrote {cmp_path.name} {sheet.size[0]}x{sheet.size[1]}")

    crop_dir = Path("/tmp/wardrobe-color-debug/crops")
    crop_dir.mkdir(parents=True, exist_ok=True)
    crops = {
        "face": (280, 100, 440, 280),
        "collar": (300, 220, 430, 420),
        "waist": (300, 440, 430, 560),
        "left_hand": (170, 620, 280, 780),
        "right_hand": (440, 620, 560, 780),
        "left_sleeve_fold": (190, 400, 320, 600),
        "skirt_hem": (220, 1040, 500, 1240),
        "shadow": (400, 1120, 620, 1270),
        "hair": (300, 40, 430, 160),
    }
    for key, rec in (("orig", im), ("A", results["A"]), ("B", results["B"])):
        pil = Image.fromarray(rec)
        for name, box in crops.items():
            pil.crop(box).save(crop_dir / f"{key}_{name}.png")
    print("crops written")


if __name__ == "__main__":
    main()
