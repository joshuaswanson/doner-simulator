import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from make_signs import font, save

SCALE = 1100
chance = random.Random(11)

BEERS = [("#5a2f12", "PILS", "#f3efe2", "#1d5a34"), ("#5a2f12", "HELL", "#e8c33a", "#1b2f6b"), ("#1f4a2a", "EXPORT", "#f3efe2", "#a3161c"), ("#4a260f", "WEIZEN", "#f0e6cc", "#7a4a12"), ("#5a2f12", "KÖLSCH", "#ffffff", "#b3161c")]
WINES = [("#1c2418", "RIOJA", "#efe7d3", "#6e1424"), ("#7d8f3e", "RIESLING", "#f5f1e4", "#2f5a2c"), ("#1c2418", "MERLOT", "#1d1a18", "#d9b36a"), ("#d8c9a0", "ROSÉ", "#f9ece8", "#c2587a")]
SPIRITS = [("#cfd9dd", "WODKA", "#c3202a", "#ffffff"), ("#b5651d", "RUM", "#f0dfb8", "#5a2010"), ("#c98a2a", "KORN", "#ffffff", "#2a4a8a"), ("#2f4a24", "KRÄUTER", "#e08a1e", "#1c2a16"), ("#d7dfe0", "GIN", "#2f7a86", "#ffffff")]
WATERS = [("#a9d3e6", "QUELLE", "#2b6fc0", "#ffffff"), ("#5c2a12", "COLA", "#c8181e", "#ffffff"), ("#f08a1a", "ORANGE", "#1f7a3a", "#ffffff"), ("#d8e27a", "ZITRO", "#f2cf1c", "#1f6a34"), ("#e9e2c8", "MATE", "#1f3f8a", "#f4c22a")]
CANS = [("#c8181e", "COLA", "#ffffff"), ("#1f4fa8", "ENERGY", "#e9edf0"), ("#d9dde0", "PILS", "#1d5a34"), ("#f08a1a", "ORANGE", "#ffffff"), ("#1b1c20", "TURBO", "#9adf2f"), ("#2a8a45", "LIMO", "#fff27a")]
BAGS = [("#d22a22", "PAPRIKA", "#ffe15a"), ("#2a63b0", "SALZ", "#ffffff"), ("#e6b01e", "KÄSE", "#a3161c"), ("#3a8a3a", "OREGANO", "#ffffff"), ("#6a2a7a", "SWEET CHILI", "#ffd24a"), ("#e8621a", "FLIPS", "#fff4d8")]
BOXES = [("#e9b21e", "MÜSLI", "#8a2a12"), ("#c2251f", "KNUSPER", "#fff1c8"), ("#f1ece0", "REIS", "#1f4f9a"), ("#2f6fb5", "SPAGHETTI", "#ffe15a"), ("#7a3f1c", "KAKAO", "#f5dfb0"), ("#4a8a3a", "TEE", "#f8f3dc")]
JARS = [("#8a1a1e", "ERDBEER", "#f7f0e0", "#c2251f"), ("#c9971f", "HONIG", "#fff3cf", "#7a4a12"), ("#4d6b2a", "GURKEN", "#f2f2e2", "#2f6a34"), ("#4a2412", "NUSS", "#f6efe4", "#a3161c"), ("#b83a16", "SUGO", "#f8f0dc", "#2f6a34")]
CARTONS = [("#f4f5f2", "MILCH", "#2a63b0"), ("#f08a1a", "SAFT", "#ffffff"), ("#c2251f", "TOMATE", "#ffffff"), ("#dfe9d2", "HAFER", "#3a6a2a")]
BARS = [("#5b2a86", "VOLLMILCH", "#ffffff"), ("#c2251f", "NUSS", "#ffe9b8"), ("#1f1a18", "ZARTBITTER", "#d9b36a"), ("#2a8ac0", "KOKOS", "#ffffff"), ("#e8c21e", "KARAMELL", "#7a2a12")]
SMOKES = [("#f2efe8", "#b3161c"), ("#c8181e", "#ffffff"), ("#1f3f8a", "#e9edf0"), ("#d9b36a", "#3a2412"), ("#1b1c20", "#c9cdd0"), ("#e9edf0", "#2a8a45")]
PILLS = [("#f7f8f6", "IBU 400", "#c2251f"), ("#f7f8f6", "ASS 100", "#2a8a45"), ("#dbeaf4", "NASENSPRAY", "#1f5fa8"), ("#f7f8f6", "VITAMIN C", "#e8861a"), ("#e6f2e4", "HUSTEN", "#2f6a34"), ("#fbf3d6", "MAGNESIUM", "#c2881a"), ("#f3dfe4", "SALBE", "#a8315a"), ("#2a63b0", "PFLASTER", "#ffffff")]


def px(metres):
    return max(1, round(metres * SCALE))


def blank(width, height):
    image = Image.new("RGBA", (px(width), px(height)), (0, 0, 0, 0))
    return image, ImageDraw.Draw(image), *image.size


def fitted(draw, spot, text, width, tall, ink, face="cond"):
    size = max(6, int(tall))
    while size > 6 and draw.textlength(text, font=font(face, size)) > width:
        size -= 1
    draw.text(spot, text, font=font(face, size), fill=ink, anchor="mm")


def small_print(draw, x0, x1, y, rows, step, ink):
    for k in range(rows):
        inset = (x1 - x0) * chance.uniform(0.08, 0.3)
        draw.line([x0 + inset, y + k * step, x1 - inset, y + k * step], fill=ink, width=max(1, round(step * 0.34)))


def lit(image, round_ness=1.0, shine=0.0):
    """Shades a drawing as if it bulged towards the eye."""
    data = np.asarray(image, dtype=float).copy()
    across = np.linspace(-1, 1, data.shape[1])
    shade = 1 - round_ness * (0.62 * np.abs(across) ** 2.6 + 0.10 * (across > 0) * across)
    data[..., :3] *= shade[None, :, None]
    data[..., :3] += 255 * shine * np.exp(-((across + 0.42) / 0.10) ** 2)[None, :, None]
    return Image.fromarray(np.clip(data, 0, 255).astype(np.uint8))


def bottle(width, height, glass, name, label, ink, neck=0.36, cap="#c9a227", low=0.50, tall=0.32):
    image, draw, w, h = blank(width, height)
    shoulder = h * neck
    half = w * 0.17
    draw.rounded_rectangle([0, shoulder, w - 1, h - 1], w * 0.10, fill=glass)
    draw.polygon([(w / 2 - half, shoulder * 0.55), (w / 2 + half, shoulder * 0.55), (w * 0.86, shoulder * 0.94), (w - 1, shoulder * 1.16), (0, shoulder * 1.16), (w * 0.14, shoulder * 0.94)], fill=glass)
    draw.rectangle([w / 2 - half, 0, w / 2 + half, shoulder * 0.6], fill=glass)
    draw.rectangle([w / 2 - half * 1.15, 0, w / 2 + half * 1.15, h * 0.055], fill=cap)
    draw.rectangle([w / 2 - half, shoulder * 0.34, w / 2 + half, shoulder * 0.56], fill=label)
    top, bottom = h * low, h * (low + tall)
    draw.rectangle([0, top, w, bottom], fill=label)
    draw.rectangle([0, top, w, top + h * 0.012], fill=ink)
    draw.rectangle([0, bottom - h * 0.012, w, bottom], fill=ink)
    draw.ellipse([w * 0.34, top + h * 0.022, w * 0.66, top + h * 0.022 + w * 0.32], outline=ink, width=max(1, w // 26))
    fitted(draw, (w / 2, (top + bottom) / 2 + h * 0.03), name, w * 0.80, h * 0.085, ink)
    small_print(draw, 0, w, bottom - h * 0.055, 2, h * 0.018, ink)
    return lit(image, 0.9, 0.30)


def can(color, name, ink):
    image, draw, w, h = blank(0.066, 0.118)
    draw.rounded_rectangle([0, 0, w - 1, h - 1], w * 0.12, fill="#c4c8ca")
    draw.rectangle([0, h * 0.07, w, h * 0.94], fill=color)
    draw.polygon([(0, h * 0.70), (w, h * 0.46), (w, h * 0.58), (0, h * 0.82)], fill=ink)
    fitted(draw, (w / 2, h * 0.34), name, w * 0.84, h * 0.24, ink)
    return lit(image, 0.95, 0.35)


def bag(color, name, ink):
    image, draw, w, h = blank(0.175, 0.255)
    sides = [chance.uniform(0, 0.035) * w for _ in range(9)]
    edge = [(sides[k] + (w * 0.03 if k in (0, 8) else 0), h * k / 8) for k in range(9)]
    draw.polygon(edge + [(w - 1 - x * 0.9, y) for x, y in reversed(edge)], fill=color)
    draw.rectangle([w * 0.05, 0, w * 0.95, h * 0.05], fill="#d5d8d8")
    draw.ellipse([w * 0.10, h * 0.16, w * 0.90, h * 0.46], fill=ink)
    fitted(draw, (w / 2, h * 0.31), name, w * 0.66, h * 0.15, color)
    for _ in range(7):
        x, y, r = chance.uniform(0.2, 0.8) * w, chance.uniform(0.60, 0.86) * h, w * chance.uniform(0.07, 0.12)
        draw.ellipse([x - r, y - r * 0.7, x + r, y + r * 0.7], fill="#e9b84a", outline="#b87a1e", width=2)
    crease = lit(image, 0.55, 0.10)
    folds = np.asarray(crease, dtype=float).copy()
    yy, xx = np.mgrid[0:folds.shape[0], 0:folds.shape[1]]
    folds[..., :3] *= (1 + 0.09 * np.sin(xx / w * 19 + 2.5 * np.sin(yy / h * 7)))[..., None]
    return Image.fromarray(np.clip(folds, 0, 255).astype(np.uint8))


def carton(width, height, color, name, ink, face="cond"):
    image, draw, w, h = blank(width, height)
    draw.rectangle([0, 0, w - 1, h - 1], fill=color)
    draw.rectangle([0, 0, w, h * 0.10], fill=ink)
    fitted(draw, (w / 2, h * 0.26), name, w * 0.86, h * 0.18, ink, face)
    draw.ellipse([w * 0.16, h * 0.42, w * 0.84, h * 0.80], fill=ink)
    draw.ellipse([w * 0.28, h * 0.48, w * 0.72, h * 0.72], fill=color)
    small_print(draw, 0, w, h * 0.87, 3, h * 0.034, ink)
    draw.line([w - 2, 0, w - 2, h], fill="#00000060", width=3)
    return lit(image, 0.16)


def jar(content, name, label, lid):
    image, draw, w, h = blank(0.078, 0.118)
    draw.rounded_rectangle([0, h * 0.14, w - 1, h - 1], w * 0.14, fill=content)
    draw.rectangle([w * 0.04, 0, w * 0.96, h * 0.18], fill=lid)
    draw.rectangle([0, h * 0.40, w, h * 0.82], fill=label)
    fitted(draw, (w / 2, h * 0.56), name, w * 0.82, h * 0.18, lid)
    small_print(draw, 0, w, h * 0.70, 2, h * 0.05, lid)
    return lit(image, 0.9, 0.28)


def flat_pack(width, height, color, name, ink):
    image, draw, w, h = blank(width, height)
    draw.rectangle([0, 0, w - 1, h - 1], fill=color)
    draw.rectangle([0, 0, w * 0.07, h], fill=ink)
    draw.rectangle([w * 0.80, h * 0.18, w * 0.94, h * 0.82], outline=ink, width=2)
    fitted(draw, (w * 0.44, h * 0.42), name, w * 0.62, h * 0.52, ink)
    small_print(draw, w * 0.10, w * 0.78, h * 0.78, 1, h * 0.12, ink)
    draw.line([0, h - 1, w, h - 1], fill="#00000080", width=2)
    return image


def smokes(color, ink):
    image, draw, w, h = blank(0.056, 0.088)
    draw.rectangle([0, 0, w - 2, h - 2], fill=color)
    draw.rectangle([0, h * 0.36, w, h - 2], fill="#dcdad2")
    draw.rectangle([w * 0.08, h * 0.44, w * 0.90, h * 0.66], fill="#6a5a50")
    small_print(draw, 0, w, h * 0.76, 3, h * 0.07, "#1a1a1a")
    draw.polygon([(w * 0.2, h * 0.28), (w * 0.5, h * 0.05), (w * 0.8, h * 0.28)], fill=ink)
    return image


def tube_box(color, name, ink):
    image, draw, w, h = blank(chance.uniform(0.085, 0.13), 0.052)
    draw.rectangle([0, 0, w - 1, h - 1], fill=color)
    draw.rectangle([0, h * 0.72, w, h], fill=ink)
    draw.rectangle([w * 0.86, 0, w, h], fill=ink)
    fitted(draw, (w * 0.43, h * 0.36), name, w * 0.74, h * 0.48, ink)
    return image


class Shelf:
    def __init__(self, width, height, rows, back):
        self.image = Image.new("RGB", (px(width), px(height)), back)
        self.draw = ImageDraw.Draw(self.image)
        self.pitch, self.rows = self.image.height / rows, rows

    def base(self, row):
        return round((row + 1) * self.pitch - px(0.034))

    def stand(self, sprite, x, y, dim=1.0):
        if dim != 1:
            data = np.asarray(sprite, dtype=float).copy()
            data[..., :3] *= dim
            sprite = Image.fromarray(np.clip(data, 0, 255).astype(np.uint8))
        self.image.paste(sprite, (round(x), round(y - sprite.height)), sprite)

    def fill(self, row, kinds, bay):
        """One bay of a board: a few products, each several times side by side and one behind the other."""
        x, end, base = bay[0] + px(0.012), bay[1] - px(0.012), self.base(row)
        room = self.pitch - px(0.075)
        while x < end - px(0.05):
            make, designs = chance.choice(kinds)
            sprite = make(*chance.choice(designs))
            if sprite.height > room:
                sprite = sprite.resize((round(sprite.width * room / sprite.height), round(room)))
            start, high = x, max(1, int(room * chance.uniform(0.6, 1) / sprite.height)) if sprite.height < px(0.13) else 1
            for _ in range(chance.randint(3, 7) if sprite.width < px(0.1) else chance.randint(1, 4)):
                if x + sprite.width > end:
                    break
                self.stand(sprite, x + px(0.006), base - px(0.012), 0.42)
                sold = chance.random() < 0.07
                for level in range(0 if sold else chance.choice((high, high, max(1, high - 1)))):
                    self.stand(sprite, x + chance.uniform(-0.0015, 0.0015) * SCALE, base - level * sprite.height, chance.uniform(0.90, 1.04))
                x += sprite.width + px(0.003)
            if x == start:
                break
            self.price((start + x) / 2, base)
            x += px(chance.uniform(0.004, 0.02))

    def price(self, x, base):
        w, h = px(0.052), px(0.026)
        self.tags.append((x - w / 2, base + px(0.003), w, h, chance.random() < 0.18))

    def boards(self, bays, edge, post):
        for row in range(self.rows):
            y = self.base(row)
            self.draw.rectangle([0, y, self.image.width, y + px(0.030)], fill=edge)
            self.draw.line([0, y, self.image.width, y], fill="#f4f1e8", width=2)
        for left, _ in bays:
            self.draw.rectangle([left - px(0.011), 0, left + px(0.011), self.image.height], fill=post)
        for x, y, w, h, offer in self.tags:
            self.draw.rectangle([x, y, x + w, y + h], fill="#f3d321" if offer else "#f7f6f0")
            self.draw.text((x + w / 2, y + h / 2), f"{chance.randint(0, 9)},{chance.choice((19, 29, 49, 79, 99))}", font=font("cond", int(h * 0.95)), fill="#b3161c" if offer else "#1a1a1a", anchor="mm")

    def stock(self, name, plan, edge, post, bays=6):
        """`plan` lists what each board carries, from the top down."""
        self.tags = []
        edges = np.linspace(0, self.image.width, bays + 1)
        spans = list(zip(edges, edges[1:]))
        for row, kinds in enumerate(plan):
            for bay in spans:
                self.fill(row, chance.sample(kinds, min(len(kinds), 2)), bay)
        shade = np.ones(self.image.height)
        for row in range(self.rows):
            top, base = round(row * self.pitch), self.base(row)
            depth = np.linspace(0, 1, base - top)
            shade[top:base] = 0.42 + 0.58 * np.clip(depth / 0.42, 0, 1) ** 0.8
        self.image = Image.fromarray((np.asarray(self.image) * shade[:, None, None]).astype(np.uint8))
        self.draw = ImageDraw.Draw(self.image)
        self.boards(spans, edge, post)
        save(self.image.resize((3072, round(3072 * self.image.height / self.image.width)), Image.LANCZOS), f"shelves_{name}")


def beer(glass, name, label, ink):
    return bottle(0.066, 0.245, glass, name, label, ink)


def wine(glass, name, label, ink):
    return bottle(0.076, 0.305, glass, name, label, ink, 0.40, ink, 0.52, 0.30)


def spirit(glass, name, label, ink):
    return bottle(0.086, 0.27, glass, name, label, ink, 0.28, "#1b1b1b", 0.42, 0.40)


def water(glass, name, label, ink):
    return bottle(0.088, 0.32, glass, name, label, ink, 0.26, label, 0.38, 0.24)


def counter(name, kinds, width=4.4, height=0.34):
    """What stands about on the till counter, cut out."""
    image = Image.new("RGBA", (px(width), px(height)), (0, 0, 0, 0))
    x = px(0.05)
    while x < image.width - px(0.3):
        make, designs = chance.choice(kinds)
        design = chance.choice(designs)
        sprite = make(*design)
        high = chance.randint(3, 7) if sprite.height < px(0.06) else chance.randint(1, 2) if sprite.height < px(0.13) else 1
        for _ in range(chance.randint(1, 3)):
            for level in range(high):
                image.paste(sprite, (round(x), image.height - (level + 1) * sprite.height), sprite)
            x += sprite.width + px(0.004)
        x += px(chance.uniform(0.03, 0.22))
    save(image.resize((2048, round(2048 * height / width)), Image.LANCZOS), f"counter_{name}")


def spaeti():
    alcohol = [(wine, WINES), (spirit, SPIRITS), (spirit, SPIRITS)]
    snacks = [(bag, BAGS)]
    pantry = [(jar, JARS), (lambda *a: carton(0.17, 0.25, *a), BOXES), (lambda *a: carton(0.075, 0.20, *a), CARTONS)]
    sweets = [(lambda *a: flat_pack(0.16, 0.024, *a), BARS), (smokes, SMOKES), (jar, JARS)]
    Shelf(6.4, 2.9, 7, "#3a291d").stock("spaeti", [alcohol, alcohol[1:], snacks + pantry[1:2], sweets, pantry, [(beer, BEERS), (can, CANS)], [(water, WATERS), (beer, BEERS)]], "#cfcabd", "#8d8a82")
    counter("spaeti", sweets + [(can, CANS), (bag, BAGS), (beer, BEERS)])


def pharmacy():
    boxes = [(tube_box, PILLS), (lambda *a: carton(0.075, 0.13, *a), PILLS)]
    bottles = [(lambda color, name, ink: bottle(0.06, 0.16, "#6a3412", name, color, ink, 0.24, "#f4f4f0", 0.40, 0.46), PILLS[2:7]), (lambda *a: carton(0.10, 0.17, *a), PILLS)]
    Shelf(6.4, 2.9, 9, "#b9c4be").stock("pharmacy", [boxes, boxes, bottles, boxes, boxes + bottles, boxes, bottles, boxes, boxes + bottles], "#f2f5f2", "#d5dcd8")
    counter("pharmacy", boxes + bottles)


if __name__ == "__main__":
    spaeti()
    pharmacy()
