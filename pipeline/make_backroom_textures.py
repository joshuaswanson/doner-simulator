import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import gaussian_filter

SOURCE = Path(__file__).parent / "source"
OUT = SOURCE / "generated"
FONTS = "/System/Library/Fonts/Supplemental/"
random.seed(8)
rng = np.random.default_rng(8)


def font(name, size):
    files = {"cond": "DIN Condensed Bold.ttf", "din": "DIN Alternate Bold.ttf", "narrow": "Arial Narrow.ttf",
             "bold": "Arial Bold.ttf", "plain": "Arial.ttf", "impact": "Impact.ttf", "hand": "Bradley Hand Bold.ttf", "type": "Courier New.ttf"}
    return ImageFont.truetype(FONTS + files[name], size)


def canvas(w, h, color):
    image = Image.new("RGB", (w, h), color)
    return image, ImageDraw.Draw(image)


def clouds(w, h, sigma):
    field = gaussian_filter(rng.normal(size=(h, w)), sigma, mode="wrap")
    return (field - field.min()) / np.ptp(field)


def age(image, amount=0.10, stains=0):
    pixels = np.asarray(image).astype(np.float32) / 255
    h, w = pixels.shape[:2]
    pixels *= (1 - amount * clouds(w, h, w / 14))[..., None]
    yy, xx = np.mgrid[:h, :w]
    for _ in range(stains):
        x, y, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(0.05, 0.12) * w
        d = np.hypot(xx - x, yy - y) / r
        ring = np.exp(-((d - 1) * 14) ** 2) * 0.22 + (d < 1) * 0.06
        pixels *= 1 - ring[..., None] * np.array([0.5, 0.8, 1.0])
    return Image.fromarray((pixels.clip(0, 1) * 255).astype(np.uint8))


def save(image, name, amount=0.10, stains=0):
    age(image, amount, stains).save(OUT / f"br_{name}.jpg", quality=92)


def normals(height, strength):
    dx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * strength
    dy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * strength
    n = np.dstack([-dx, dy, np.ones_like(height)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    return Image.fromarray(((n * 0.5 + 0.5) * 255).astype(np.uint8))


def lino():
    s = 1024
    base = np.array([0.50, 0.46, 0.36])
    chips = clouds(s, s, 2.2)
    broad = clouds(s, s, 40)
    pixels = base * (0.86 + 0.22 * broad[..., None])
    pixels = np.where((chips > 0.60)[..., None], pixels * np.array([1.18, 1.17, 1.14]), pixels)
    pixels = np.where((chips < 0.40)[..., None], pixels * np.array([0.78, 0.76, 0.74]), pixels)
    height = np.full((s, s), 0.5) + 0.1 * clouds(s, s, 3)
    image = Image.fromarray((pixels.clip(0, 1) * 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    for _ in range(90):
        x, y, a, l = random.uniform(0, s), random.uniform(0, s), random.uniform(0, math.tau), random.uniform(20, 150)
        draw.line([(x, y), (x + l * math.cos(a), y + l * math.sin(a))], fill=(40, 32, 22, random.randint(30, 90)), width=random.choice([1, 1, 2]))
    image.save(OUT / "br_lino_diff.jpg", quality=92)
    normals(gaussian_filter(height, 1), 3).save(OUT / "br_lino_nor.jpg", quality=92)


def walls():
    wall = Image.open(SOURCE / "textures" / "beige_wall_001_diff.jpg").convert("RGB").resize((1024, 1024))
    grey = np.asarray(wall).astype(np.float32) / 255
    grey = grey.mean(2, keepdims=True) / grey.mean()
    for name, color in (("lower", (0.36, 0.43, 0.36)), ("upper", (0.76, 0.71, 0.58))):
        Image.fromarray(((grey ** 1.3 * np.array(color)).clip(0, 1) * 255).astype(np.uint8)).save(OUT / f"br_{name}.jpg", quality=92)


def fabric():
    s = 1024
    yy, xx = np.mgrid[:s, :s]
    cord = 0.5 + 0.5 * np.sin(xx / s * math.tau * 64)
    pile = clouds(s, s, 1.2)
    worn = clouds(s, s, 60)
    color = np.array([0.36, 0.20, 0.11]) * (0.62 + 0.45 * cord[..., None]) * (0.75 + 0.5 * pile[..., None])
    color = color * (1 - 0.35 * worn[..., None]) + np.array([0.42, 0.33, 0.24]) * 0.35 * worn[..., None]
    Image.fromarray((color.clip(0, 1) * 255).astype(np.uint8)).save(OUT / "br_cord_diff.jpg", quality=92)
    normals(cord + 0.4 * pile, 1.6).save(OUT / "br_cord_nor.jpg", quality=92)

    image, draw = canvas(s, s, "#7c2420")
    for k in range(8):
        for band, colour in ((0, "#20334e"), (34, "#c9b17c"), (52, "#20334e")):
            draw.rectangle([k * 128 + band, 0, k * 128 + band + (22 if colour != "#c9b17c" else 7), s], fill=colour)
    across = np.asarray(image).astype(np.float32)
    weave = (xx // 3 + yy // 3) % 2
    plaid = np.where(weave[..., None] == 0, across, across.transpose(1, 0, 2)) * (0.8 + 0.3 * pile[..., None])
    Image.fromarray(plaid.clip(0, 255).astype(np.uint8)).save(OUT / "br_plaid.jpg", quality=92)


def carton(name, title, small, colour, base="#a9825a", sign=True):
    w, h = 1024, 768
    image, draw = canvas(w, h, base)
    for x in range(0, w, 7):
        draw.line([(x, 0), (x, h)], fill="#a27b53")
    size = 150
    while draw.textlength(title, font=font("cond", size)) > w - 120:
        size -= 6
    draw.text((60, 90), title, font=font("cond", size), fill=colour)
    draw.rectangle([60, 270, w - 60, 284], fill=colour)
    for i, line in enumerate(small):
        draw.text((60, 320 + i * 62), line, font=font("din", 46), fill=colour)
    if sign:
        for i in range(3):
            x = w - 420 + i * 120
            draw.rectangle([x, h - 190, x + 100, h - 70], outline=colour, width=6)
        x = w - 420
        draw.polygon([(x + 50, h - 172), (x + 24, h - 138), (x + 76, h - 138)], fill=colour)
        draw.line([(x + 50, h - 140), (x + 50, h - 88)], fill=colour, width=12)
        draw.polygon([(x + 150, h - 168), (x + 190, h - 168), (x + 176, h - 126), (x + 164, h - 126)], fill=colour)
        draw.line([(x + 170, h - 128), (x + 170, h - 90)], fill=colour, width=8)
        draw.arc([x + 262, h - 172, x + 318, h - 90], 0, 180, fill=colour, width=10)
    save(image, name, 0.20, 3)


def cartons():
    carton("box_napkins", "SERVIETTEN 33×33", ["1-lagig, weiß", "10 × 500 Stück"], "#1d3c78")
    carton("box_foil", "ALUFOLIE", ["30 cm × 150 m", "6 Rollen"], "#2b2b2b")
    carton("box_bags", "DÖNERTÜTEN", ["Pergamentersatz, bedruckt", "1000 Stück"], "#a01d1a")
    carton("box_spit", "DÖNERSPIESS KALB", ["Tiefgekühlt −18 °C", "20 kg", "Nach dem Auftauen nicht wieder einfrieren"], "#a01d1a", "#d9d4c6")
    carton("box_chips", "POMMES FRITES 9 mm", ["Tiefgekühlt", "4 × 2,5 kg"], "#1f5a34", "#d8c38c")


def sacks():
    image, draw = canvas(768, 1152, "#d9ceb4")
    for y in range(0, 1152, 4):
        draw.line([(0, y), (768, y)], fill="#d1c5a9")
    draw.rectangle([0, 150, 768, 330], fill="#b3261e")
    draw.text((384, 244), "WEIZENMEHL", font=font("cond", 158), fill="#f5ecd8", anchor="mm")
    draw.text((384, 430), "Type 550", font=font("din", 92), fill="#7a1b16", anchor="mm")
    draw.ellipse([224, 510, 544, 830], outline="#c08a2c", width=12)
    for k in range(-4, 5):
        x = 384 + k * 26
        top = 580 + abs(k) * 14
        draw.line([(384 + k * 6, 790), (x, top)], fill="#c08a2c", width=7)
        for j in range(5):
            draw.ellipse([x - 9 - k, top + j * 17 - 8, x + 9 - k, top + j * 17 + 12], fill="#c08a2c")
    draw.text((384, 950), "25 kg", font=font("cond", 150), fill="#7a1b16", anchor="mm")
    save(image, "sack_flour", 0.22, 2)

    image, draw = canvas(768, 768, "#bf4a24")
    for k in range(-768, 768, 16):
        draw.line([(k, 0), (k + 768, 768)], fill="#8d2f16", width=5)
        draw.line([(k + 768, 0), (k, 768)], fill="#d8713a", width=4)
    draw.rectangle([190, 280, 578, 500], fill="#f0e8d0")
    draw.text((384, 350), "ZWIEBELN", font=font("cond", 96), fill="#255c2c", anchor="mm")
    draw.text((384, 442), "Klasse II, 10 kg", font=font("din", 44), fill="#255c2c", anchor="mm")
    save(image, "sack_onion", 0.15)


def wraparound():
    image, draw = canvas(2048, 512, "#eef0ee")
    for x in (0, 1024):
        draw.rectangle([x, 380, x + 1024, 512], fill="#1a4fa0")
        draw.text((x + 512, 170), "YOĞURT", font=font("cond", 260), fill="#1a4fa0", anchor="mm")
        draw.text((x + 512, 322), "Joghurt nach türkischer Art 10 % Fett", font=font("narrow", 50), fill="#333", anchor="mm")
        draw.text((x + 512, 448), "10 kg", font=font("cond", 110), fill="white", anchor="mm")
    save(image, "pail", 0.12, 1)
    image, draw = canvas(1024, 768, "#e2b51f")
    draw.rectangle([0, 0, 1024, 140], fill="#a51f1a")
    draw.text((512, 76), "FRITTIERÖL", font=font("cond", 130), fill="#fff2cf", anchor="mm")
    for i in range(22):
        a = i * math.tau / 22
        draw.polygon([(512 + 190 * math.cos(a), 420 + 190 * math.sin(a)), (512 + 100 * math.cos(a - 0.16), 420 + 100 * math.sin(a - 0.16)),
                      (512 + 100 * math.cos(a + 0.16), 420 + 100 * math.sin(a + 0.16))], fill="#f6de63")
    draw.ellipse([412, 320, 612, 520], fill="#4a2c12")
    draw.text((512, 690), "Sonnenblume, 10 Liter", font=font("din", 62), fill="#5b1a12", anchor="mm")
    save(image, "oil", 0.25, 3)


def paper(name, build, w=720, h=1018, base="#ece7da", stains=1):
    image, draw = canvas(w, h, base)
    build(draw, w, h)
    save(image, name, 0.12, stains)


def grid(draw, x0, y0, columns, rows, cw, ch, colour="#444"):
    for i in range(columns + 1):
        draw.line([(x0 + i * cw, y0), (x0 + i * cw, y0 + rows * ch)], fill=colour, width=2)
    for j in range(rows + 1):
        draw.line([(x0, y0 + j * ch), (x0 + columns * cw, y0 + j * ch)], fill=colour, width=2)


def documents():
    def rota(draw, w, h):
        draw.text((w / 2, 70), "DIENSTPLAN", font=font("cond", 100), fill="#222", anchor="mm")
        grid(draw, 40, 150, 4, 8, 160, 95)
        for i, label in enumerate(["", "Früh", "Spät", "Putzen"]):
            draw.text((120 + i * 160, 198), label, font=font("bold", 32), fill="#222", anchor="mm")
        for j, day in enumerate(["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]):
            y = 293 + j * 95
            draw.text((120, y), day, font=font("bold", 36), fill="#222", anchor="mm")
            for i in range(3):
                draw.text((280 + i * 160, y + random.randint(-8, 8)), random.choice(["Mehmet", "Ayşe", "Cem", "Elif", "Ali", "???"]),
                          font=font("hand", 40), fill=random.choice(["#1b3a9a", "#1b3a9a", "#a81f1c"]), anchor="mm")
        draw.line([(210, 480), (350, 490)], fill="#a81f1c", width=5)
        draw.text((60, 960), "Wer hat den Besen??", font=font("hand", 48), fill="#a81f1c", anchor="lm")

    def cleaning(draw, w, h):
        draw.rectangle([0, 0, w, 130], fill="#2c7a44")
        draw.text((w / 2, 68), "REINIGUNGSPLAN", font=font("cond", 100), fill="white", anchor="mm")
        for j, task in enumerate(["Boden wischen", "Fritteuse", "Kühlschrank", "Lager aufräumen", "WC", "Abzugshaube", "Müll"]):
            y = 200 + j * 108
            draw.text((40, y), task, font=font("plain", 38), fill="#222", anchor="lm")
            for i in range(6):
                draw.rectangle([370 + i * 55, y - 22, 414 + i * 55, y + 22], outline="#444", width=3)
                if j != 3 and random.random() < 0.55:
                    draw.line([(376 + i * 55, y), (390 + i * 55, y + 16), (416 + i * 55, y - 26)], fill="#1b3a9a", width=5)

    def bill(title, total, red=False):
        def build(draw, w, h):
            draw.text((50, 90), title, font=font("bold", 54), fill="#222", anchor="lm")
            for i in range(4):
                draw.rectangle([50, 160 + i * 28, 50 + random.randint(140, 280), 170 + i * 28], fill="#8a8a88")
            for i in range(11):
                y = 350 + i * 40
                draw.rectangle([50, y, 50 + random.randint(180, 390), y + 10], fill="#8a8a88")
                draw.text((w - 60, y + 5), f"{random.randint(9, 480)},{random.randint(0, 99):02d}", font=font("type", 30), fill="#333", anchor="rm")
            draw.line([(50, 820), (w - 50, 820)], fill="#222", width=4)
            draw.text((w - 60, 866), total, font=font("bold", 46), fill="#222", anchor="rm")
            if red:
                stamp = Image.new("L", (520, 150), 0)
                pen = ImageDraw.Draw(stamp)
                pen.rectangle([6, 6, 513, 143], outline=220, width=10)
                pen.text((260, 76), "2. MAHNUNG", font=font("impact", 82), fill=220, anchor="mm")
                stamp = stamp.rotate(14, expand=True)
                draw._image.paste(Image.new("RGB", stamp.size, "#c2201c"), (90, 480), stamp)
        return build

    def receipt(draw, w, h):
        draw.text((w / 2, 60), "YILDIZ DÖNER", font=font("bold", 44), fill="#333", anchor="mm")
        for i in range(17):
            y = 140 + i * 44
            draw.text((24, y), random.choice(["Döner", "Dürüm", "Ayran", "Cola", "Pommes", "Lahmacun"]), font=font("type", 34), fill="#444", anchor="lm")
            draw.text((w - 24, y), f"{random.randint(2, 14)},{random.choice(['00', '50'])}", font=font("type", 34), fill="#444", anchor="rm")
        draw.text((w / 2, 940), "Vielen Dank!", font=font("type", 40), fill="#444", anchor="mm")

    def news(draw, w, h):
        draw.rectangle([0, 0, w, 150], fill="#b51d1a")
        draw.text((w / 2, 78), "KREUZBERGER BOTE", font=font("cond", 98), fill="white", anchor="mm")
        draw.text((36, 220), "Dönerpreis steigt", font=font("impact", 82), fill="#111", anchor="lm")
        draw.text((36, 312), "schon wieder!", font=font("impact", 82), fill="#111", anchor="lm")
        draw.rectangle([36, 380, 400, 640], fill="#8c7a62")
        draw.ellipse([150, 400, 290, 620], fill="#5e3823")
        for column in range(3):
            for i in range(34):
                y = 385 + i * 18
                if column < 2 and y < 660:
                    continue
                draw.rectangle([36 + column * 222, y, 36 + column * 222 + random.randint(150, 204), y + 7], fill="#77736a")

    def calendar(draw, w, h):
        draw.rectangle([0, 0, w, 470], fill="#3f7fb4")
        draw.polygon([(0, 470), (150, 250), (290, 380), (460, 190), (720, 470)], fill="#6d7f6b")
        draw.polygon([(460, 190), (400, 258), (455, 246), (520, 262)], fill="#eef2f4")
        draw.rectangle([0, 400, w, 470], fill="#1e5d8c")
        draw.text((w / 2, 530), "DEZEMBER", font=font("cond", 92), fill="#b51d1a", anchor="mm")
        for i, label in enumerate(["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]):
            draw.text((75 + i * 95, 605), label, font=font("bold", 30), fill="#555", anchor="mm")
        for day in range(1, 32):
            cell = day
            x, y = 75 + (cell % 7) * 95, 665 + (cell // 7) * 66
            draw.text((x, y), str(day), font=font("bold", 40), fill="#b51d1a" if cell % 7 == 6 else "#222", anchor="mm")
            if day in (9, 17):
                draw.ellipse([x - 34, y - 32, x + 34, y + 32], outline="#1b3a9a", width=5)

    def smoking(draw, w, h):
        draw.text((w / 2, 810), "RAUCHEN", font=font("cond", 150), fill="#111", anchor="mm")
        draw.text((w / 2, 930), "VERBOTEN", font=font("cond", 110), fill="#111", anchor="mm")
        draw.rectangle([200, 325, 470, 375], fill="#111")
        draw.rectangle([484, 325, 530, 375], fill="#d97a22")
        draw.arc([480, 230, 550, 320], 100, 300, fill="#111", width=12)
        draw.ellipse([110, 100, 610, 600], outline="#c2201c", width=62)
        draw.line([(205, 195), (515, 505)], fill="#c2201c", width=58)

    def note(draw, w, h):
        for i, line in enumerate(["Zwiebeln!!", "Knoblauch", "Müllsäcke", "Spüli", "Mehl 2×", "Klopapier"]):
            draw.text((60, 100 + i * 105), line, font=font("hand", 92), fill="#1b3a9a", anchor="lm")
        draw.line([(60, 215), (420, 200)], fill="#1b3a9a", width=7)

    paper("rota", rota)
    paper("cleaning", cleaning)
    paper("bill_power", bill("Stromrechnung", "1.284,60 €"))
    paper("bill_dunning", bill("Rechnung", "612,35 €", True))
    paper("bill_meat", bill("Lieferschein Fleisch", "938,00 €"), stains=3)
    paper("receipt", receipt, 400, 1000, "#eeece6", 0)
    paper("news", news, base="#d6cfbd")
    paper("calendar", calendar)
    paper("smoking", smoking, base="#f1efe8", stains=0)
    paper("note", note, 640, 720, "#ead964", 0)


def cork():
    s = 512
    grain = clouds(s, s, 2.0)
    color = np.array([0.60, 0.42, 0.25]) * (0.72 + 0.5 * grain[..., None])
    color[clouds(s, s, 1.6) < 0.27] *= 0.55
    Image.fromarray((color.clip(0, 1) * 255).astype(np.uint8)).save(OUT / "br_cork.jpg", quality=92)


def spines():
    image, draw = canvas(2048, 1024, "#222")
    labels = ["Rechnungen 2022", "Rechnungen 2023", "Finanzamt", "Personal", "Miete / Strom", "Hygiene", "Lieferanten", "???"]
    colours = ["#26282b", "#1f3f7a", "#8c1f1c", "#26282b", "#2f6a3d", "#c9a227", "#26282b", "#5a5d61"]
    for i, (label, colour) in enumerate(zip(labels, colours)):
        x = i * 256
        draw.rectangle([x, 0, x + 256, 1024], fill=colour)
        draw.rectangle([x + 38, 120, x + 218, 640], fill="#efeadb")
        strip = Image.new("RGB", (500, 160), "#efeadb")
        ImageDraw.Draw(strip).text((250, 80), label, font=font("hand", 56), fill="#1a2a5a", anchor="mm")
        image.paste(strip.rotate(90, expand=True), (x + 48, 130))
        draw.ellipse([x + 84, 780, x + 172, 868], fill="#b9b9b4")
        draw.ellipse([x + 98, 794, x + 158, 854], fill="#0c0c0d")
    save(image, "spines", 0.15)


lino()
walls()
fabric()
cartons()
sacks()
wraparound()
documents()
cork()
spines()
