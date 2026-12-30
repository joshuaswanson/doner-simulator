import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(__file__).parent / "source" / "generated"
FONTS = "/System/Library/Fonts/Supplemental/"
random.seed(3)

CREAM, YELLOW, RED, DARK = "#fff3da", "#ffc82e", "#c8201c", "#17120f"


def font(name, size):
    files = {"cond": "DIN Condensed Bold.ttf", "din": "DIN Alternate Bold.ttf", "narrow": "Arial Narrow.ttf",
             "narrowb": "Arial Narrow Bold.ttf", "bold": "Arial Bold.ttf", "impact": "Impact.ttf",
             "script": "SignPainter.ttc"}
    return ImageFont.truetype(FONTS + files[name], size)


def canvas(w, h, color):
    image = Image.new("RGB", (w, h), color)
    return image, ImageDraw.Draw(image)


def star(draw, x, y, r, fill, turn=-90):
    points = [(x + (r if i % 2 == 0 else r * 0.4) * math.cos(math.radians(turn + 36 * i)),
               y + (r if i % 2 == 0 else r * 0.4) * math.sin(math.radians(turn + 36 * i))) for i in range(10)]
    draw.polygon(points, fill=fill)


def save(image, name):
    image.save(OUT / f"{name}.png")


MENUS = [
    ("Döner", [
        ("1", "Döner im Brot", "Kalb oder Hähnchen, Salat, Soße nach Wahl", "7,50"),
        ("2", "Döner XXL", "doppelt Fleisch", "9,50"),
        ("3", "Dürüm Döner", "im dünnen Fladenbrot gerollt", "8,50"),
        ("4", "Döner mit Käse", "mit Hirtenkäse", "8,20"),
        ("5", "Döner Box", "mit Pommes oder Reis", "7,00"),
        ("6", "Dönerteller", "Pommes oder Reis, Salat, Brot", "13,50"),
        ("7", "İskender", "Joghurt, Tomatensoße, Butter", "14,50"),
    ]),
    ("Lahmacun & Pide", [
        ("10", "Lahmacun", "mit Salat und Soße", "6,00"),
        ("11", "Lahmacun Döner", "mit Dönerfleisch gerollt", "9,00"),
        ("12", "Pide Käse", "Hirtenkäse und Petersilie", "9,50"),
        ("13", "Pide Sucuk", "Knoblauchwurst und Ei", "10,50"),
        ("14", "Pide Hackfleisch", "", "10,50"),
        ("15", "Börek", "Käse oder Spinat", "4,50"),
        ("16", "Linsensuppe", "mit Brot", "5,50"),
    ]),
    ("Vegetarisch & Beilagen", [
        ("20", "Falafel im Brot", "vegan", "6,50"),
        ("21", "Halloumi Dürüm", "mit gegrilltem Käse", "8,00"),
        ("22", "Vegetarischer Döner", "mit Hirtenkäse", "6,00"),
        ("23", "Pommes klein / groß", "Ketchup oder Mayo", "3,50 / 4,50"),
        ("24", "Currywurst", "mit Pommes", "7,50"),
        ("25", "Ayran 0,25 l", "", "2,00"),
        ("26", "Çay", "", "1,50"),
    ]),
]


def menu(index, title, rows):
    w, h = 2048, 1032
    image, draw = canvas(w, h, "#1b1411")
    for y in range(h):
        shade = 1 - 0.35 * y / h
        draw.line([(0, y), (w, y)], fill=(int(40 * shade), int(27 * shade), int(22 * shade)))
    draw.rectangle([0, 0, w, 168], fill=RED)
    draw.rectangle([0, 168, w, 178], fill=YELLOW)
    draw.text((64, 88), title, font=font("cond", 150), fill="white", anchor="lm")
    star(draw, w - 110, 84, 56, YELLOW)
    top, pitch = 200, 116
    for i, (number, name, detail, price) in enumerate(rows):
        y = top + i * pitch
        draw.text((130, y + 62), number, font=font("cond", 62), fill=YELLOW, anchor="rm")
        draw.text((168, y + 60), name, font=font("cond", 92), fill=CREAM, anchor="lm")
        x = 168 + draw.textlength(name, font=font("cond", 92)) + 30
        draw.text((x, y + 66), detail, font=font("narrow", 45), fill="#c9b8a0", anchor="lm")
        draw.text((w - 64, y + 60), price + " €", font=font("cond", 92), fill=YELLOW, anchor="rm")
        if i < len(rows) - 1:
            draw.line([(168, y + pitch), (w - 64, y + pitch)], fill="#54413a", width=2)
    save(image, f"menu_{index}")


def can(name, title, base, accent, text, flavour):
    w, h = 2048, 1024
    image, draw = canvas(w, h, base)
    deep = tuple(int(int(base[i:i + 2], 16) * 0.55) for i in (1, 3, 5))
    top = tuple(int(base[i:i + 2], 16) for i in (1, 3, 5))
    for y in range(h):
        t = (y / h) ** 1.4
        draw.line([(0, y), (w, y)], fill=tuple(round(a * (1 - t) + b * t) for a, b in zip(top, deep)))
    for offset in (0, w // 2):
        for k, (lift, colour) in enumerate(((0, accent), (46, "#e9e6df"), (66, accent))):
            curve = [(offset + x, 700 + lift - 190 * math.sin(math.pi * (x / 1024) ** 0.8)) for x in range(0, 1025, 16)]
            draw.line(curve, fill=colour, width=(58, 9, 18)[k], joint="curve")
        layer = Image.new("L", (700, 380), 0)
        size = 330
        while ImageDraw.Draw(layer).textlength(title, font=font("script", size)) > 620:
            size -= 6
        ImageDraw.Draw(layer).text((350, 190), title, font=font("script", size), fill=255, anchor="mm")
        layer = layer.rotate(10, expand=True, resample=Image.BICUBIC)
        place = (offset + 370 - layer.width // 2, 330 - layer.height // 2)
        image.paste(Image.new("RGB", layer.size, deep), (place[0] + 9, place[1] + 11), layer)
        image.paste(Image.new("RGB", layer.size, text), place, layer)
        draw.text((offset + 370, 800), flavour, font=font("narrowb", 40), fill="#f4f1ea", anchor="mm")
        draw.text((offset + 370, 862), "330 ml ℮", font=font("bold", 42), fill="#f4f1ea", anchor="mm")

        x = offset + 770
        draw.text((x, 150), "Nährwerte je 100 ml", font=font("narrowb", 24), fill="#f4f1ea")
        for i, (label, value) in enumerate((("Energie", "176 kJ / 42 kcal"), ("Fett", "0 g"), ("Kohlenhydrate", "10,6 g"), ("davon Zucker", "10,6 g"), ("Eiweiß", "0 g"), ("Salz", "0 g"))):
            y = 190 + i * 30
            draw.line([(x, y), (x + 230, y)], fill="#f4f1ea", width=2)
            draw.text((x, y + 4), label, font=font("narrow", 21), fill="#f4f1ea")
            draw.text((x + 230, y + 4), value, font=font("narrow", 21), fill="#f4f1ea", anchor="ra")
        draw.rectangle([x, 760, x + 210, 890], fill="white")
        bars = random.Random(name)
        run = x + 14
        while run < x + 194:
            wide = bars.choice((2, 3, 5))
            draw.rectangle([run, 772, run + wide, 862], fill="black")
            run += wide + bars.choice((3, 4, 6))
        draw.text((x + 105, 876), "4 012345 678901", font=font("narrow", 20), fill="black", anchor="mm")
        draw.rounded_rectangle([x + 60, 600, x + 140, 730], 14, outline="white", width=6)
        draw.arc([x + 20, 610, x + 180, 740], 20, 160, fill="white", width=7)
        draw.text((x + 100, 662), "PFAND", font=font("narrowb", 21), fill="white", anchor="mm")
    draw.rectangle([0, 0, w, 24], fill="#d9d9d6")
    draw.rectangle([0, h - 34, w, h], fill="#d9d9d6")
    save(image, f"can_{name}")


def condensation():
    """Cold-can droplets as a normal map: tiny mist everywhere, fat beads that have started to run."""
    w, h = 2048, 1024
    height = np.zeros((h, w), dtype=np.float32)
    local = np.random.default_rng(5)
    for count, low, high in ((5200, 2, 5), (900, 5, 10), (150, 10, 19)):
        for _ in range(count):
            x, y, r = int(local.integers(0, w)), int(local.integers(30, h - 30)), local.uniform(low, high)
            n = int(r * 1.7) + 1
            yy, xx = np.mgrid[-n:n + 1, -n:n + 1]
            d = (xx / r) ** 2 + (yy / (r * local.uniform(1.0, 1.35))) ** 2
            bead = r * 0.55 * np.sqrt(np.clip(1 - d, 0, 1))
            rows, columns = np.clip(np.arange(y - n, y + n + 1), 0, h - 1), np.arange(x - n, x + n + 1) % w
            patch = np.ix_(rows, columns)
            height[patch] = np.maximum(height[patch], bead)
    dx, dy = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) / 2, (np.roll(height, -1, 0) - np.roll(height, 1, 0)) / 2
    normal = np.dstack([-dx, dy, np.ones_like(height)])
    normal /= np.linalg.norm(normal, axis=2, keepdims=True)
    Image.fromarray(((normal * 0.5 + 0.5) * 255).astype(np.uint8)).save(OUT / "can_nor.jpg", quality=94)


def ayran():
    image, draw = canvas(1024, 512, "#f4f6f8")
    for offset in (0, 512):
        draw.ellipse([offset + 40, 70, offset + 472, 420], fill="#1457a8")
        draw.text((offset + 256, 232), "AYRAN", font=font("cond", 180), fill="white", anchor="mm")
        draw.text((offset + 256, 345), "Yoğurt içeceği", font=font("narrowb", 44), fill="#dcebff", anchor="mm")
        draw.text((offset + 256, 466), "250 ml", font=font("narrowb", 36), fill="#1457a8", anchor="mm")
    save(image, "can_ayran")


def bottle_label(name, title, sub, base, text):
    image, draw = canvas(1024, 384, base)
    for offset in (0, 512):
        draw.rectangle([offset, 18, offset + 512, 28], fill=text)
        draw.rectangle([offset, 356, offset + 512, 366], fill=text)
        size = 150
        while draw.textlength(title, font=font("cond", size)) > 420:
            size -= 4
        draw.text((offset + 256, 165), title, font=font("cond", size), fill=text, anchor="mm")
        draw.text((offset + 256, 285), sub, font=font("narrowb", 46), fill=text, anchor="mm")
    save(image, f"label_{name}")


def fridge_header():
    image, draw = canvas(1024, 256, "#0c4fa3")
    for y in range(256):
        draw.line([(0, y), (1024, y)], fill=(10 + y // 10, 74 + y // 4, 160 + y // 4))
    draw.text((512, 134), "Eiskalte Getränke", font=font("script", 176), fill="white", anchor="mm")
    save(image, "fridge_header")


def notice(name, w, h, base, lines):
    image, draw = canvas(w, h, base)
    for text, face, size, color, y in lines:
        draw.text((w / 2, y), text, font=font(face, size), fill=color, anchor="mm")
    save(image, name)


def allergens():
    image, draw = canvas(1000, 1414, "#f6f3ea")
    draw.rectangle([0, 0, 1000, 150], fill="#2d6b3a")
    draw.text((500, 78), "Allergene & Zusatzstoffe", font=font("cond", 94), fill="white", anchor="mm")
    items = ["A  Glutenhaltiges Getreide", "B  Krebstiere", "C  Eier", "D  Fisch", "E  Erdnüsse", "F  Soja",
             "G  Milch und Laktose", "H  Schalenfrüchte", "I  Sellerie", "J  Senf", "K  Sesam", "L  Schwefeldioxid",
             "1  mit Farbstoff", "2  mit Konservierungsstoff", "3  mit Antioxidationsmittel", "4  geschwärzt"]
    for i, item in enumerate(items):
        draw.text((90, 210 + i * 69), item, font=font("narrowb", 48), fill="#26221d")
    draw.text((500, 1365), "Fragen Sie unser Personal.", font=font("narrow", 44), fill="#26221d", anchor="mm")
    save(image, "allergens")


def istanbul():
    w, h = 1200, 1600
    image, draw = canvas(w, h, "#000000")
    top, bottom = (28, 58, 92), (244, 150, 78)
    for y in range(h):
        t = min(1, y / 1050) ** 1.3
        draw.line([(0, y), (w, y)], fill=tuple(int(a + (b - a) * t) for a, b in zip(top, bottom)))
    draw.ellipse([720, 560, 960, 800], fill="#ffe2a4")

    def mosque(cx, base, s, color):
        draw.pieslice([cx - 150 * s, base - 270 * s, cx + 150 * s, base + 30 * s], 180, 360, fill=color)
        for dx, r in ((-190, 85), (190, 85)):
            draw.pieslice([cx + (dx - r) * s, base - 170 * s, cx + (dx + r) * s, base], 180, 360, fill=color)
        draw.rectangle([cx - 280 * s, base - 120 * s, cx + 280 * s, base + 200 * s], fill=color)
        draw.line([(cx, base - 270 * s), (cx, base - 320 * s)], fill=color, width=max(2, int(7 * s)))
        for dx in (-350, -240, 240, 350):
            x = cx + dx * s
            draw.rectangle([x - 11 * s, base - 380 * s, x + 11 * s, base + 200 * s], fill=color)
            draw.rectangle([x - 19 * s, base - 250 * s, x + 19 * s, base - 238 * s], fill=color)
            draw.polygon([(x - 14 * s, base - 380 * s), (x + 14 * s, base - 380 * s), (x, base - 480 * s)], fill=color)

    mosque(860, 960, 0.62, "#a5604f")
    draw.rectangle([0, 1010, w, 1130], fill="#8a4c48")
    mosque(400, 1010, 1.0, "#3a2539")
    draw.rectangle([0, 1100, w, h], fill="#24243c")
    for _ in range(420):
        y = random.uniform(1120, 1400)
        x = random.gauss(840, 30 + (y - 1100) * 0.7)
        length = random.uniform(15, 80)
        draw.line([(x - length, y), (x + length, y)], fill=random.choice(["#d98a55", "#f0b877", "#7b4d57"]), width=3)
    for _ in range(14):
        x, y, s = random.uniform(100, 700), random.uniform(260, 560), random.uniform(10, 24)
        draw.line([(x - s, y - s / 2), (x, y), (x + s, y - s / 2)], fill="#2c2438", width=5)
    draw.rectangle([0, 1400, w, h], fill="#f2e3c6")
    letters, spacing = "İSTANBUL", 34
    face = font("cond", 128)
    wide = sum(draw.textlength(c, font=face) for c in letters) + spacing * (len(letters) - 1)
    left, top, _, low = draw.textbbox((0, 0), letters, font=face)
    x, y = (w - wide) / 2, 1500 - (top + low) / 2
    for letter in letters:
        draw.text((x, y), letter, font=face, fill="#8a2f28")
        x += draw.textlength(letter, font=face) + spacing
    image = image.filter(ImageFilter.GaussianBlur(0.8))
    save(image, "poster_istanbul")


def foam_print():
    image, draw = canvas(1024, 512, "#eeece6")
    star(draw, 512, 150, 92, RED)
    draw.text((512, 340), "YILDIZ DÖNER", font=font("cond", 170), fill=RED, anchor="mm")
    draw.rectangle([200, 430, 824, 440], fill=RED)
    save(image, "foam_print")


def exit_sign():
    image, draw = canvas(1024, 512, "#008a45")
    white = "#f4fff6"
    draw.rectangle([610, 70, 860, 440], outline=white, width=26)
    draw.ellipse([452, 84, 522, 154], fill=white)
    draw.line([(470, 170), (430, 290)], fill=white, width=62)
    for path in ([(470, 180), (550, 205), (590, 260)], [(455, 185), (385, 205), (360, 265)],
                 [(430, 285), (500, 340), (490, 435)], [(425, 285), (385, 365), (300, 385)]):
        draw.line(path, fill=white, width=32, joint="curve")
    draw.polygon([(60, 256), (170, 160), (170, 215), (270, 215), (270, 297), (170, 297), (170, 352)], fill=white)
    save(image, "sign_exit")


def extinguisher_sign():
    image, draw = canvas(512, 512, "#c4161c")
    draw.rounded_rectangle([170, 170, 300, 440], 36, fill="white")
    draw.rectangle([215, 110, 255, 175], fill="white")
    draw.line([(235, 118), (330, 90)], fill="white", width=20)
    draw.arc([230, 110, 390, 330], 270, 90, fill="white", width=20)
    save(image, "sign_extinguisher")
    image, draw = canvas(1024, 512, "#c4161c")
    draw.rectangle([60, 60, 964, 452], fill="#f4f1ea")
    draw.text((512, 140), "FEUERLÖSCHER", font=font("cond", 130), fill="#c4161c", anchor="mm")
    draw.text((512, 250), "6 kg ABC-Pulver", font=font("narrowb", 70), fill="#222", anchor="mm")
    draw.text((512, 350), "Sicherung ziehen · Schlagknopf betätigen", font=font("narrow", 48), fill="#222", anchor="mm")
    save(image, "extinguisher_label")


def tv():
    w, h = 1920, 1080
    image, draw = canvas(w, h, "#2c7a32")
    for i in range(12):
        if i % 2:
            draw.polygon([(i * 160 + 90, 170), (i * 160 + 235, 170), (i * 210 - 90, h), (i * 210 - 300, h)], fill="#33893a")
    draw.rectangle([0, 0, w, 190], fill="#2a2d3a")
    for _ in range(3800):
        x, y = random.uniform(0, w), random.uniform(0, 160)
        draw.ellipse([x, y, x + 9, y + 11], fill=random.choice(["#e8d9c0", "#a51f22", "#d8d8d8", "#444a5e", "#e0b030", "#7c5a48"]))
    draw.rectangle([0, 160, w, 205], fill="#0f3f8c")
    for x in range(40, w, 480):
        draw.text((x, 183), "YILDIZ DÖNER", font=font("cond", 42), fill="white", anchor="lm")
    draw.line([(0, 330), (w, 330)], fill="#e8f2e4", width=6)
    draw.line([(960, 205), (900, h)], fill="#e8f2e4", width=8)
    draw.ellipse([640, 480, 1220, 760], outline="#e8f2e4", width=8)
    for x, y, shirt, shorts in [(420, 420, RED, "white"), (760, 640, "white", "black"), (1010, 560, RED, "white"),
                                (1330, 460, "white", "black"), (1500, 780, RED, "white"), (280, 800, "white", "black"),
                                (1180, 860, RED, "white"), (1700, 500, "white", "black"), (610, 400, RED, "white")]:
        s = 0.55 + y / 1100
        draw.ellipse([x - 42 * s, y + 88 * s, x + 60 * s, y + 104 * s], fill="#1f5c26")
        draw.line([(x - 6 * s, y + 50 * s), (x - 18 * s, y + 96 * s)], fill="#b98262", width=int(11 * s))
        draw.line([(x + 6 * s, y + 50 * s), (x + 24 * s, y + 90 * s)], fill="#b98262", width=int(11 * s))
        draw.rectangle([x - 16 * s, y + 32 * s, x + 16 * s, y + 58 * s], fill=shorts)
        draw.rounded_rectangle([x - 18 * s, y - 10 * s, x + 18 * s, y + 38 * s], 6, fill=shirt)
        draw.ellipse([x - 10 * s, y - 34 * s, x + 10 * s, y - 10 * s], fill="#c08a68")
    draw.ellipse([1075, 660, 1095, 680], fill="white")
    image = image.filter(ImageFilter.GaussianBlur(2.2))
    draw = ImageDraw.Draw(image)
    draw.rectangle([80, 60, 660, 130], fill="#10131c")
    draw.rectangle([80, 60, 92, 130], fill=RED)
    draw.text((115, 97), "IST  2 : 1  BER", font=font("cond", 66), fill="white", anchor="lm")
    draw.text((640, 97), "73:42", font=font("cond", 56), fill=YELLOW, anchor="rm")
    save(image, "tv")


def register():
    image, draw = canvas(1024, 680, "#e9ecf0")
    draw.rectangle([0, 0, 340, 680], fill="white")
    draw.rectangle([0, 0, 1024, 60], fill="#1f2a3a")
    draw.text((20, 32), "Kasse 1", font=font("narrowb", 34), fill="white", anchor="lm")
    draw.text((1004, 32), "19:42", font=font("narrowb", 34), fill="white", anchor="rm")
    for i, (item, price) in enumerate([("2x Döner im Brot", "15,00"), ("1x Dürüm", "8,50"), ("2x Ayran", "4,00")]):
        draw.text((18, 100 + i * 50), item, font=font("narrow", 32), fill="#222")
        draw.text((322, 100 + i * 50), price, font=font("narrow", 32), fill="#222", anchor="ra")
    draw.text((18, 590), "Summe", font=font("narrowb", 44), fill="#111")
    draw.text((322, 590), "27,50 €", font=font("narrowb", 44), fill="#111", anchor="ra")
    names = ["Döner", "Dürüm", "Box", "Teller", "Lahmacun", "Pide", "Falafel", "Pommes", "Ayran", "Cola", "Wasser", "Çay"]
    colors = ["#c8442e", "#c8442e", "#c8442e", "#c8442e", "#d98a26", "#d98a26", "#3f8f4a", "#d9b126", "#2f6fb5", "#2f6fb5", "#2f6fb5", "#2f6fb5"]
    for i, (name, color) in enumerate(zip(names, colors)):
        x, y = 360 + i % 4 * 165, 85 + i // 4 * 150
        draw.rounded_rectangle([x, y, x + 152, y + 136], 12, fill=color)
        draw.text((x + 76, y + 68), name, font=font("narrowb", 34), fill="white", anchor="mm")
    draw.rounded_rectangle([360, 545, 680, 660], 12, fill="#59636f")
    draw.text((520, 602), "Karte", font=font("narrowb", 46), fill="white", anchor="mm")
    draw.rounded_rectangle([695, 545, 1007, 660], 12, fill="#2e9e52")
    draw.text((851, 602), "Bar", font=font("narrowb", 46), fill="white", anchor="mm")
    save(image, "register")


def window_lettering():
    image = Image.new("RGBA", (2048, 640), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.text((1024, 250), "YILDIZ DÖNER", font=font("impact", 330), fill=(200, 28, 24, 255), anchor="mm",
              stroke_width=10, stroke_fill=(255, 240, 215, 255))
    draw.text((1024, 535), "Döner · Dürüm · Lahmacun · Pide", font=font("cond", 130), fill=(255, 240, 215, 255), anchor="mm")
    save(image, "window_lettering")
    image = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.text((512, 110), "Öffnungszeiten", font=font("cond", 150), fill=(255, 244, 225, 255), anchor="mm")
    for i, (day, hours) in enumerate([("Mo – Do", "11 – 23 Uhr"), ("Fr – Sa", "11 – 02 Uhr"), ("So", "12 – 22 Uhr")]):
        draw.text((90, 290 + i * 130), day, font=font("cond", 110), fill=(255, 244, 225, 255), anchor="lm")
        draw.text((934, 290 + i * 130), hours, font=font("cond", 110), fill=(255, 244, 225, 255), anchor="rm")
    draw.text((512, 780), "Auch zum Mitnehmen", font=font("script", 130), fill=(255, 200, 46, 255), anchor="mm")
    save(image, "door_lettering")


def wrap_paper():
    image, draw = canvas(1024, 1024, "#f3efe6")
    for row in range(5):
        for column in range(4):
            x, y = column * 256 + (row % 2) * 128, row * 205 + 100
            draw.text((x, y), "Döner", font=font("script", 86), fill=RED, anchor="mm")
            star(draw, x + 128, y, 22, "#d99a1c")
    save(image, "wrap_paper")


def burner():
    image, draw = canvas(512, 512, "#7a1c04")
    pitch = 16
    for row in range(34):
        for column in range(33):
            x, y = column * pitch + (row % 2) * pitch / 2, row * pitch
            heat = 1 - 0.35 * math.hypot(x / 256 - 1, y / 256 - 1) + random.uniform(-0.08, 0.08)
            heat = max(0.35, min(1, heat))
            draw.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(255, int(172 * heat), int(84 * heat)))
    save(image, "burner")


def main():
    burner()
    for i, (title, rows) in enumerate(MENUS):
        menu(i, title, rows)
    can("cola", "Cola", "#b0151b", "#7d0d12", "#ffffff", "Koffeinhaltiges Erfrischungsgetränk")
    can("orange", "Orange", "#ef7a10", "#ffd23a", "#ffffff", "Mit 5 % Orangensaft")
    can("zitrone", "Zitrone", "#1f8f3c", "#ffe14a", "#ffffff", "Zitronenlimonade")
    can("eistee", "Eistee", "#e9b23a", "#8a3b12", "#5a240a", "Schwarztee mit Pfirsich")
    condensation()
    ayran()
    bottle_label("wasser", "QUELL", "Mineralwasser · Classic", "#e8f3fb", "#17599c")
    bottle_label("spezi", "COLA-MIX", "Orange · koffeinhaltig", "#5a2a12", "#ffc438")
    bottle_label("scharf", "SCHARFE SOSSE", "Acı Sos", "#b91d16", "#ffffff")
    bottle_label("kraeuter", "KRÄUTER", "Soße", "#3f7d2c", "#ffffff")
    bottle_label("knoblauch", "KNOBLAUCH", "Soße", "#f2ecd8", "#3b3426")
    bottle_label("pulbiber", "PUL BİBER", "Chiliflocken", "#f5efe0", "#a8201a")
    fridge_header()
    notice("sign_card", 900, 640, "#fbf7ea", [("Kartenzahlung", "cond", 170, "#1c1a18", 170), ("erst ab 10 €", "cond", 170, RED, 340),
                                              ("Danke für Ihr Verständnis", "script", 92, "#1c1a18", 520)])
    notice("sign_order", 1200, 340, "#17120f", [("Bitte hier bestellen", "script", 170, YELLOW, 165)])
    notice("sign_wc", 600, 600, "#e9e7e1", [("WC", "cond", 330, "#20242a", 270), ("Nur für Gäste", "narrowb", 70, "#20242a", 480)])
    notice("sign_hands", 960, 560, "#f0eee6", [("Bitte", "script", 130, "#1d4f8c", 120), ("Hände waschen!", "cond", 170, "#20242a", 290), ("Danke", "script", 110, "#1d4f8c", 450)])
    notice("sign_sit", 960, 628, "#f0eee6", [("Bitte im", "script", 130, "#a3231d", 130), ("SITZEN", "cond", 260, "#20242a", 320), ("Der Putzplan dankt", "narrowb", 72, "#20242a", 520)])
    notice("sign_private", 800, 300, "#e9e7e1", [("Privat", "cond", 190, "#20242a", 160)])
    notice("tag_soup", 700, 420, "#201a17", [("Tagesangebot", "script", 104, YELLOW, 90), ("Linsensuppe", "cond", 130, "white", 210), ("mit Brot  5,50 €", "cond", 92, CREAM, 325)])
    allergens()
    istanbul()
    foam_print()
    exit_sign()
    extinguisher_sign()
    tv()
    register()
    window_lettering()
    wrap_paper()


if __name__ == "__main__":
    main()
