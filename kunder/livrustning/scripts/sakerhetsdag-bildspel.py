"""Delar sakerhetsdag-kollage.jpg i fyra bilder, byter skärmarnas AI-text
mot riktig text, skalar upp 2x och lägger på fint filmkorn.

Användning: python -I dela.py <kollage.jpg> <utmapp>
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SRC, UT = sys.argv[1], Path(sys.argv[2])
UT.mkdir(parents=True, exist_ok=True)
K = 4  # arbetsskala
FONT_B = "C:/Windows/Fonts/segoeuib.ttf"
FONT_S = "C:/Windows/Fonts/seguisb.ttf"

kollage = cv2.imread(SRC)
# Skarvarna ligger vid x=512 och y=280; 2 px marginal mot skarven.
RUTOR = {
    "brandovning": (0, 0, 510, 278),
    "forelasning": (514, 0, 1024, 278),
    "hlr-stationer": (0, 282, 510, 559),
    "forsta-hjalpen": (514, 282, 1024, 559),
}
# Ruta-lokala koordinater mätta i 512x280-rutan; förskjut med marginalen.
OFFS = {"brandovning": (0, 0), "forelasning": (2, 0), "hlr-stationer": (0, 2), "forsta-hjalpen": (2, 2)}


def poly(pts, name):
    ox, oy = OFFS[name]
    return np.array([[(x - ox) * K, (y - oy) * K] for x, y in pts], np.int32)


def ta_bort_text(img, omr, name, troskel=14, sigma=9):
    """Hitta text som ljusa streck mot sin omgivning (top-hat), inpainta dem
    och jämna ut ytan så att inga skuggor av gamla bokstäver blir kvar."""
    p = poly(omr, name)
    yta = np.zeros(img.shape[:2], np.uint8)
    cv2.fillPoly(yta, [p], 255)
    L = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)[..., 0]
    karn = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31))
    toppar = cv2.morphologyEx(L, cv2.MORPH_TOPHAT, karn)
    mask = ((toppar > troskel) & (yta > 0)).astype(np.uint8) * 255
    mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
    ut = cv2.inpaint(img, mask, 11, cv2.INPAINT_TELEA)
    # Kraftig utjämning inne i ytan (skärmens bakgrund är mjuka toningar),
    # mjukt övergående mot ytans kant.
    slat = cv2.GaussianBlur(ut, (0, 0), sigma)
    inre = cv2.erode(yta, np.ones((13, 13), np.uint8))
    kant = cv2.GaussianBlur(inre, (0, 0), 5).astype(np.float32)[..., None] / 255
    return (ut * (1 - kant) + slat * kant).astype(np.uint8)


def rita_text(img, rader, vinkel, mitt, farg=(255, 255, 255), alfa=0.92, mjuk=1.3, vanster=False):
    """rader: [(text, fontfil, storlek_px_i_rutskala, radavstånd)]; mitt i rutskala."""
    pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
    W = 1600
    lager = Image.new("L", (W, W), 0)
    d = ImageDraw.Draw(lager)
    y = 0
    mått = []
    for text, fil, storlek, avst in rader:
        f = ImageFont.truetype(fil, int(storlek * K))
        b = d.textbbox((0, 0), text, font=f)
        mått.append((text, f, b, y))
        y += int(avst * K)
    total = y
    maxbredd = max(b[2] - b[0] for _, _, b, _ in mått)
    for text, f, b, yy in mått:
        bredd = b[2] - b[0]
        x = W / 2 - maxbredd / 2 if vanster else W / 2 - bredd / 2
        d.text((x - b[0], W / 2 - total / 2 + yy), text, font=f, fill=255)
    lager = lager.rotate(vinkel, resample=Image.BICUBIC, center=(W / 2, W / 2))
    lager = lager.filter(ImageFilter.GaussianBlur(mjuk))
    cx, cy = mitt[0] * K, mitt[1] * K
    a = np.zeros((pil.height, pil.width), np.float32)
    x0, y0 = int(cx - W / 2), int(cy - W / 2)
    la = np.asarray(lager, np.float32) / 255 * alfa
    sx0, sy0 = max(0, -x0), max(0, -y0)
    dx0, dy0 = max(0, x0), max(0, y0)
    w = min(W - sx0, pil.width - dx0)
    h = min(W - sy0, pil.height - dy0)
    if w > 0 and h > 0:
        a[dy0:dy0 + h, dx0:dx0 + w] = la[sy0:sy0 + h, sx0:sx0 + w]
    rgb = np.asarray(pil, np.float32)
    rgb = rgb * (1 - a[..., None]) + np.array(farg, np.float32) * a[..., None]
    return cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2BGR)


def lokal(name, x, y):
    ox, oy = OFFS[name]
    return (x - ox, y - oy)


for name, (x0, y0, x1, y1) in RUTOR.items():
    ruta = kollage[y0:y1, x0:x1]
    # Ta bort JPEG-block före uppskalning.
    ruta = cv2.fastNlMeansDenoisingColored(ruta, None, 3, 3, 5, 15)
    img = cv2.resize(ruta, None, fx=K, fy=K, interpolation=cv2.INTER_LANCZOS4)

    if name == "forelasning":
        # Stora skärmen: rubrik, två underrader och påhittad logga.
        img = ta_bort_text(img, [(341, 21), (395, 3), (402, 0), (476, 0), (476, 70), (341, 83)], name)
        img = rita_text(
            img,
            [
                ("SÄKERHETSDAG:", FONT_B, 10.5, 11.5),
                ("SÄKERHET I FOKUS", FONT_B, 10.5, 15),
                ("Brand, HLR och första hjälpen på fyra timmar", FONT_S, 4.6, 6.5),
                ("Praktiska övningar i stationer", FONT_S, 4.6, 6),
            ],
            vinkel=7.5,
            mitt=lokal(name, 404, 45),
        )
        # Projektorduken: samma ord, rättstavade, utan logga och underrad.
        img = ta_bort_text(img, [(98, 100), (186, 100), (186, 164), (98, 166)], name, troskel=8, sigma=12)
        img = rita_text(
            img,
            [("BRANDFÖRELÄSNING", FONT_B, 6.2, 8.5), ("TEORI OCH PRAKTIK", FONT_B, 6.2, 8)],
            vinkel=0.6,
            mitt=lokal(name, 141, 129),
            alfa=0.9,
        )

    if name == "hlr-stationer":
        # Schemat på storskärmen.
        img = ta_bort_text(img, [(395, 0), (486, 0), (486, 36), (395, 39)], name, troskel=10)
        img = rita_text(
            img,
            [
                ("SÄKERHETSDAG", FONT_B, 3.6, 5.2),
                ("08.30   Välkommen och genomgång", FONT_S, 2.9, 4.6),
                ("09.00   Brandskydd och släckövning", FONT_S, 2.9, 4.6),
                ("10.00   HLR med hjärtstartare", FONT_S, 2.9, 4.6),
                ("11.00   Första hjälpen", FONT_S, 2.9, 4.6),
                ("12.00   Avslutning", FONT_S, 2.9, 4.6),
            ],
            vinkel=0.8,
            mitt=lokal(name, 434, 20),
            alfa=0.85,
            mjuk=1.1,
            vanster=True,
        )

    # Till 2x: lätt skärpa, sedan fint luminanskorn.
    ut = cv2.resize(img, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
    blur = cv2.GaussianBlur(ut, (0, 0), 1.2)
    ut = cv2.addWeighted(ut, 1.35, blur, -0.35, 0)
    rng = np.random.default_rng(7)
    korn = rng.normal(0, 1, ut.shape[:2]).astype(np.float32)
    korn = cv2.GaussianBlur(korn, (0, 0), 0.6) * 4.2
    lab = cv2.cvtColor(ut, cv2.COLOR_BGR2LAB).astype(np.float32)
    lab[..., 0] = np.clip(lab[..., 0] + korn, 0, 255)
    ut = cv2.cvtColor(lab.astype(np.uint8), cv2.COLOR_LAB2BGR)
    cv2.imwrite(str(UT / f"sakerhetsdag-{name}.jpg"), ut, [cv2.IMWRITE_JPEG_QUALITY, 95])
    print(name, ut.shape[1], "x", ut.shape[0])
