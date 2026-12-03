#!/usr/bin/env python3
"""Recolor the locked 宋式衣橱 figure with the exact luma-residual algorithm,
fill leftover skirt facings (开衩 / 襻) by a chroma-safe flood, then punch a
soft-alpha silhouette so she blends into #F5E5CE paper."""
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np
from scipy import ndimage as ndi

ROOT = Path("/workspace/xhs/template-v3-trial")
ASSETS = ROOT / "assets"
PAPER = np.array([245, 229, 206], dtype=np.float32)
W, H = 720, 1280

YREF = {
    "beizi": 223.9628,
    "inner": 230.737,
    "zhongyi": 239.329,
    "skirt": 184.107,
    "waist": 183.6044,
    "shoes": 215.729,
}
PARTS = ["beizi", "inner", "zhongyi", "skirt", "waist", "shoes"]

# Winter palette: 陆游《卜算子·咏梅》驿墙 / 无主梅 / 断桥 / 寂寞昏 + 素白 / 墨黑
PALETTE = {
    "beizi":   ("驿墙",   "#B8A088"),
    "inner":   ("无主梅", "#E0D4C8"),
    "zhongyi": ("素白",   "#F6F4EE"),
    "skirt":   ("寂寞昏", "#6A5A4A"),
    "waist":   ("断桥",   "#8A8880"),
    "shoes":   ("墨黑",   "#262422"),
}

HAND_BOXES = [(200, 620, 280, 760), (440, 620, 530, 760)]


def hex_rgb(h):
    n = int(h[1:], 16)
    return np.array([(n >> 16) & 255, (n >> 8) & 255, n & 255], dtype=np.float32)


def luma(rgb):
    return 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]


def load_mask(name):
    im = Image.open(ASSETS / f"mask-{name}.png")
    if im.size != (W, H):
        im = im.resize((W, H), Image.Resampling.NEAREST)
    arr = np.array(im)
    if arr.ndim == 3:
        arr = arr[..., 0]
    return arr > 127


def dilate(mask, px=2):
    k = px * 2 + 1
    im = Image.fromarray(mask.astype(np.uint8) * 255, mode="L")
    im = im.filter(ImageFilter.MaxFilter(size=k))
    return np.array(im) > 127


def paint_part(buf, master, mask, hex_color, yref):
    rgb = hex_rgb(hex_color)
    yt = float(luma(rgb[None, :])[0])
    cr, cg, cb = rgb / (yt or 1.0)
    y = luma(master)
    yn = np.clip(yt + (y - yref), 8, 250)
    out = np.stack([yn * cr, yn * cg, yn * cb], axis=-1)
    buf[mask] = out[mask]


def build_alpha(master, union_mask):
    dist = np.sqrt(((master - PAPER) ** 2).sum(axis=-1))
    alpha = np.clip((dist - 8.0) / 22.0, 0, 1) * 255.0
    alpha[union_mask] = 255
    a = Image.fromarray(alpha.astype(np.uint8), mode="L")
    a = a.filter(ImageFilter.GaussianBlur(radius=1.6))
    alpha = np.array(a, dtype=np.float32)
    alpha[union_mask] = 255
    alpha[alpha >= 240] = 255
    alpha[alpha <= 8] = 0
    return alpha.astype(np.uint8)


def main():
    master_im = Image.open(ASSETS / "figure.png").convert("RGB")
    if master_im.size != (W, H):
        raise SystemExit(f"unexpected figure size {master_im.size}")
    master = np.array(master_im, dtype=np.float32)
    buf = master.copy()
    y = luma(master)
    ink = y < 72
    paperish = np.sqrt(((master - PAPER) ** 2).sum(axis=-1)) < 16
    hands = np.zeros((H, W), dtype=bool)
    for x0, y0, x1, y1 in HAND_BOXES:
        hands[y0:y1, x0:x1] = True

    r = master[..., 0]
    g = master[..., 1]
    b = master[..., 2]
    # Original skirt is a chromatic peach/rust; paper and foot-shadow are muted.
    skirt_chroma = (r - g > 22) & (r - b > 35) & (r > 165) & (r < 245) & (g < 200) & (g > 105)

    cores = {p: load_mask(p) for p in PARTS}
    union = np.zeros((H, W), dtype=bool)
    for p in PARTS:
        union |= cores[p]

    for part in PARTS:
        core = cores[part]
        med = np.median(master[core], axis=0)
        dist = np.sqrt(((master - med) ** 2).sum(axis=-1))
        ring = dilate(core, 2) & (~union) & (~ink) & (~paperish) & (~hands) & (dist < 50)
        full = core | ring
        if part == "skirt":
            box = np.zeros((H, W), dtype=bool)
            box[472:1232, 180:520] = True
            similar = skirt_chroma & box & (~union) & (~ink) & (~paperish) & (~hands)
            bridge = ink & box & dilate(core, 8)
            walkable = core | similar | bridge
            grown = core.copy()
            struct = ndi.generate_binary_structure(2, 2)
            for _ in range(14):
                grown = ndi.binary_dilation(grown, structure=struct, iterations=2) & walkable
            # Isolated 襻 / slit slivers may not be 4-connected to the core
            extra = similar | (grown & similar)
            full = full | extra
            print(f"  skirt leftover extra={int((full & ~core).sum())}")
        union |= full
        name, hex_color = PALETTE[part]
        paint_part(buf, master, full, hex_color, YREF[part])
        print(f"  {part:8s}  {name}  {hex_color}  painted={int(full.sum())}")

    buf = np.clip(buf, 0, 255)
    alpha = build_alpha(master, union)
    rgba = np.dstack([buf.astype(np.uint8), alpha])
    out = Image.fromarray(rgba, mode="RGBA")
    dest = ASSETS / "figure-winter.png"
    out.save(dest, "PNG")
    print("wrote", dest, out.size, "alpha>0", int((alpha > 0).sum()))

    paper = Image.new("RGBA", (W, H), (245, 229, 206, 255))
    preview = Image.alpha_composite(paper, out).convert("RGB")
    preview.save(ASSETS / "figure-winter-on-paper.png", "PNG")
    preview.crop((200, 1050, 560, 1260)).save("/tmp/hem5.png")
    preview.crop((300, 450, 430, 900)).save("/tmp/opening5.png")
    preview.crop((420, 1000, 540, 1220)).save("/tmp/rightskirt5.png")
    print("wrote preview + crops")


if __name__ == "__main__":
    main()
