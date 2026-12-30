import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from make_signs import canvas, font, save, star

ROOT = Path(__file__).parent / "source"
random.seed(12)


def tint(name, color):
    base = np.asarray(Image.open(ROOT / "textures" / "white_stucco_diff.jpg").convert("RGB")).astype(float)
    grey = base.mean(-1, keepdims=True) / base.mean()
    tinted = np.clip(grey * np.array(color) * 255, 0, 255).astype(np.uint8)
    Image.fromarray(tinted).save(ROOT / "generated" / f"stucco_{name}.jpg", quality=92)


def lit_window(index, wall, curtain, lamp, extras):
    w, h = 420, 700
    image, draw = canvas(w, h, wall)
    for y in range(h):
        shade = 1.1 - 0.55 * y / h
        draw.line([(0, y), (w, y)], fill=tuple(min(255, int(int(wall[i:i + 2], 16) * shade)) for i in (1, 3, 5)))
    extras(draw, w, h)
    if lamp:
        x, y = lamp
        glow = Image.new("RGB", (w, h))
        ImageDraw.Draw(glow).ellipse([x - 90, y - 70, x + 90, y + 110], fill="#ffcf80")
        glow = glow.filter(ImageFilter.GaussianBlur(60))
        image = Image.fromarray(np.clip(np.asarray(image).astype(int) + np.asarray(glow), 0, 255).astype(np.uint8))
        draw = ImageDraw.Draw(image)
        draw.line([(x, 0), (x, y - 25)], fill="#30241a", width=3)
        draw.polygon([(x - 20, y - 25), (x + 20, y - 25), (x + 48, y + 20), (x - 48, y + 20)], fill="#fff0c0")
    if curtain:
        for side in (0, 1):
            for k in range(9):
                x = k * 13 if side == 0 else w - 13 - k * 13
                shade = 0.72 + 0.28 * ((k % 3) / 2)
                draw.rectangle([x, 0, x + 13, h], fill=tuple(int(int(curtain[i:i + 2], 16) * shade) for i in (1, 3, 5)))
    save(image.filter(ImageFilter.GaussianBlur(3)), f"window_{index}")


def bookshelf(draw, w, h):
    draw.rectangle([120, 260, 330, h], fill="#4a2f1c")
    for row in range(5):
        x = 128
        while x < 318:
            width = random.randint(6, 14)
            draw.rectangle([x, 275 + row * 84, x + width, 335 + row * 84], fill=random.choice(["#8a3226", "#355a6e", "#c2a15a", "#5c6b3c", "#d8cbb0"]))
            x += width + 1


def plants(draw, w, h):
    for x in (130, 220, 300):
        for _ in range(26):
            dx, dy = random.gauss(0, 32), -abs(random.gauss(60, 45))
            draw.line([(x, h - 40), (x + dx, h - 40 + dy)], fill="#1d3216", width=6)
        draw.rectangle([x - 26, h - 50, x + 26, h], fill="#8b4a2c")


def picture(draw, w, h):
    draw.rectangle([150, 250, 290, 350], fill="#3a2a20")
    draw.rectangle([160, 260, 280, 340], fill="#7f98a0")


def shelves(name, back, palette, rows=6):
    image, draw = canvas(1600, 900, back)
    pitch = 900 // rows
    for row in range(rows):
        base = (row + 1) * pitch - 12
        x = 10
        while x < 1580:
            width, height = random.randint(16, 46), random.randint(int(pitch * 0.35), int(pitch * 0.82))
            color, run = random.choice(palette), random.randint(2, 6)
            for _ in range(run):
                draw.rounded_rectangle([x, base - height, x + width - 2, base], 5, fill=color)
                draw.rectangle([x + 3, base - height * 0.6, x + width - 5, base - height * 0.35], fill="#f3efe4")
                x += width
            x += random.randint(0, 10)
        draw.rectangle([0, base, 1600, base + 10], fill="#d9d4c8")
        draw.rectangle([0, base + 10, 1600, base + 22], fill="#5c5348")
    save(image.filter(ImageFilter.GaussianBlur(1.2)), f"shelves_{name}")


def shop_sign(name, text, face, base, color, w=2048, h=256, size=190):
    image, draw = canvas(w, h, base)
    draw.text((w / 2, h / 2 + 8), text, font=font(face, size), fill=color, anchor="mm")
    save(image, f"shop_{name}")


def poster_column():
    image, draw = canvas(4096, 2048, "#cfc7b4")
    posters = [("FLOHMARKT", "Sonntag 10 – 17 Uhr", "#e6b52c", "#1f1a16"), ("JAZZ", "im Keller", "#16233c", "#f0c36a"),
               ("WEINFEST", "Rathausplatz", "#6e1630", "#f5e4c8"), ("ZIRKUS", "Das neue Programm", "#c62a22", "#ffe15a"),
               ("THEATER", "Faust · Woyzeck", "#e9e3d5", "#a01c1c"), ("KONZERT", "Stadtorchester", "#23463c", "#efe6cf"),
               ("KUNST", "Die lange Nacht", "#e8622c", "#fff4df"), ("MARATHON", "Anmeldung offen", "#2467a8", "#ffffff")]
    for i, (title, sub, base, ink) in enumerate(posters):
        for row in range(2):
            title, sub, base, ink = posters[(i + row * 3) % len(posters)]
            x, y = i * 512 + 14, 40 + row * 1000
            tall = 900 + random.randint(-30, 50)
            draw.rectangle([x, y, x + 484, y + tall], fill=base)
            for ring in range(7, 0, -1):
                tone = tuple(int(a + (b - a) * ring / 16) for a, b in zip(*(tuple(int(c[k:k + 2], 16) for k in (1, 3, 5)) for c in (base, ink))))
                draw.ellipse([x + 242 - ring * 28, y + 520 - ring * 28, x + 242 + ring * 28, y + 520 + ring * 28], fill=tone)
            star(draw, x + 242, y + 520, 80, ink)
            size = 190
            while draw.textlength(title, font=font("cond", size)) > 440:
                size -= 6
            draw.text((x + 242, y + 140), title, font=font("cond", size), fill=ink, anchor="mm")
            draw.text((x + 242, y + tall - 80), sub, font=font("narrowb", 50), fill=ink, anchor="mm")
    save(image, "posters")


def graffiti(name, text, face, fill, outline, slant, w=1400, h=640):
    image = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    size = 420
    probe = ImageDraw.Draw(image)
    while probe.textlength(text, font=font(face, size)) > w * 0.78:
        size -= 10
    x = w / 2 - probe.textlength(text, font=font(face, size)) / 2
    for i, letter in enumerate(text):
        glyph = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(glyph).text((x, h / 2 + random.randint(-26, 26)), letter, font=font(face, size), fill=fill, anchor="lm",
                                   stroke_width=16 if outline else 0, stroke_fill=outline)
        glyph = glyph.rotate(random.uniform(-9, 9), center=(x + size / 4, h / 2), resample=Image.BICUBIC)
        image.alpha_composite(glyph)
        x += probe.textlength(letter, font=font(face, size)) * 0.94
    draw = ImageDraw.Draw(image)
    alpha = image.getchannel("A").load()
    for _ in range(26):
        dx = random.randint(60, w - 60)
        column = [y for y in range(h) if alpha[dx, y] > 200]
        if column:
            draw.line([(dx, column[-1] - 5), (dx, min(h - 4, column[-1] + random.randint(15, 110)))], fill=outline or fill, width=random.choice([4, 6, 8]))
    image = image.transform((w, h), Image.AFFINE, (1, slant, -slant * h / 2, 0, 1, 0), Image.BICUBIC)
    speckle = np.asarray(image).copy()
    speckle[..., 3] = (speckle[..., 3] * np.clip(np.random.default_rng(4).normal(0.92, 0.12, (h, w)), 0, 1)).astype(np.uint8)
    save(Image.fromarray(speckle), f"graffiti_{name}")


def street_signs():
    image, draw = canvas(512, 512, "#1f7a3a")
    draw.ellipse([20, 20, 492, 492], fill="#f2c512", outline="#1f7a3a", width=30)
    draw.text((256, 276), "H", font=font("bold", 330), fill="#1f7a3a", anchor="mm")
    save(image, "sign_halt")
    image, draw = canvas(1200, 260, "#f4f2ea")
    draw.rectangle([10, 10, 1190, 250], outline="#1a1a1a", width=8)
    draw.text((600, 140), "Lindenstraße", font=font("din", 160), fill="#1a1a1a", anchor="mm")
    save(image, "sign_street")
    image, draw = canvas(520, 112, "#f5f5f2")
    draw.rectangle([0, 0, 44, 112], fill="#1c4fa0")
    draw.text((285, 60), "B·YD 2412", font=font("din", 84), fill="#111", anchor="mm")
    save(image, "plate")


tint("ochre", (0.80, 0.62, 0.36))
tint("rose", (0.72, 0.50, 0.42))
tint("sage", (0.56, 0.60, 0.48))
tint("cream", (0.84, 0.77, 0.63))
tint("grey", (0.60, 0.60, 0.60))
lit_window(0, "#c99a5a", "#e8d9b8", (210, 190), picture)
lit_window(1, "#d8b27a", None, (230, 160), bookshelf)
lit_window(2, "#b98a50", "#a5452f", None, plants)
lit_window(3, "#4c6a94", None, None, plants)
shelves("spaeti", "#5a3c22", ["#b0151b", "#1f8f3c", "#ef7a10", "#2f6fb5", "#e9b23a", "#6b3b1c", "#dfe6ea"])
shelves("bakery", "#a0683a", ["#b5712f", "#c98b45", "#8f5423", "#d9a764"], 5)
shelves("pharmacy", "#dfe7e2", ["#ffffff", "#7fb7d8", "#d23b3b", "#8cc49a", "#f1d774"], 7)
shop_sign("spaeti", "SPÄTI  ·  Getränke  ·  Tabak", "impact", "#1535a0", "#ffe04a", size=170)
shop_sign("bakery", "Bäckerei Lindner", "script", "#5a2f16", "#ffe2ad")
shop_sign("pharmacy", "Linden-Apotheke", "din", "#f3f3ee", "#c4161c")
shop_sign("friseur", "FRISEUR  SALON  MIRA", "cond", "#1b1b1d", "#ffffff")
poster_column()
street_signs()
graffiti("mera", "MERA", "impact", "#b8c4cc", "#101012", 0.25)
graffiti("ork", "ORK 36", "impact", "#d23a8c", "#f4f0e6", -0.2)
graffiti("tag", "Zoko", "script", "#16161a", None, 0.3)
graffiti("miete", "MIETE IST DIEBSTAHL", "cond", "#a5151a", None, 0.05)
image, draw = canvas(700, 420, "#b08a5c")
draw.text((350, 150), "ZU", font=font("script", 170), fill="#141210", anchor="mm")
draw.text((350, 290), "VERSCHENKEN", font=font("script", 125), fill="#141210", anchor="mm")
save(image, "sign_free")
