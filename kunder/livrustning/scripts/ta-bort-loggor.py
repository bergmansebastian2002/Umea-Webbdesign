"""Tar bort loggor och tryck från kläderna på bilderna (2026-12-12).

Läser originalen i bilder/, skriver <namn>-utan-logga.<ändelse> bredvid.
Trycket maskas inom handritade områden och ytan fylls med en mjuk övergång
från tyget runt om (Laplace), plus korn i samma styrka som resten av tyget.
Ansikten, händer och bakgrund rörs inte. Kör från kunder/livrustning:
    python scripts/ta-bort-loggor.py      och sedan  npm run bilder
"""
import cv2
import numpy as np

# Område: (polygon eller ruta, tröskel, utvidgning). Tröskeln gäller hur mycket
# ljusare än tyget (röd kanal) trycket är. None = fyll hela området.
BILDER = {
    "praktisk-traning-med-text.webp": (1, [
        ([(1680, 364), (1755, 364), (1783, 377), (1810, 393), (1836, 412), (1851, 422), (1859, 432),
          (1873, 451), (1868, 456), (1840, 450), (1770, 468), (1700, 486), (1678, 460)], 60, 3),
    ]),
    "instruktorsutbildning.jpg": (1, "INSTRUKTOR"),
    "instruktorsutbildning-ai.jpg": (2, "INSTRUKTOR"),
    "ehlr-traning-kontor.webp": (1, [((930, 198, 980, 243), 14, 4)]),
    "sakerhetsdag-brandovning.jpg": (1, [
        ((238, 287, 263, 311), None, 0),
        ([(282, 291), (298, 291), (299, 304), (284, 304)], None, 0),
        ([(544.5, 314), (556.5, 314), (558, 325), (546, 325)], None, 0),
    ]),
    "sakerhetsdag-forelasning.jpg": (1, [
        ((118, 317, 135, 326), None, 0),
        ([(144, 316), (151, 318), (153.5, 325), (145, 323)], None, 0),
        ([(104, 318), (110, 318), (111, 327), (103.5, 327)], None, 0),
        ((112, 387, 121, 396), None, 0),
        ((116, 400, 125, 410), None, 0),
    ]),
    # Små bröstmärken på deltagarna, var och en inringad för hand.
    "sakerhetsdag-forsta-hjalpen.jpg": (1, [(r, None, 0) for r in [
        (169, 172, 177, 180), (188, 173, 195, 178), (152, 181, 157, 187), (114, 239, 119, 244),
        (119, 244, 124, 249), (345, 146, 351, 152), (747, 113, 752, 119), (779, 113, 785, 119),
        (850, 117, 860, 122), (884, 165, 892, 175), (809, 165, 814, 172), (787, 340, 797, 347),
        (593, 253, 603, 260), (728, 386, 737, 399), (559, 334, 566, 340),
    ]]),
    "sakerhetsdag-hlr-stationer.jpg": (1, [(r, None, 0) for r in [
        (135, 228, 148, 236), (112, 270, 119, 281), (245, 333, 257, 341), (341, 253, 350, 259),
        (432, 245, 439, 251), (488, 208, 499, 213), (509, 209, 512, 214), (255, 194, 259, 200),
        (291, 187, 297, 192), (731, 267, 740, 275), (845, 280, 852, 287),
    ]]),
}
INSTRUKTOR = [
    ([(754, 286), (795, 286), (793, 318), (752, 312)], 22, 2),      # HLR på bröstet
    ([(815, 291), (839.5, 291), (838.5, 317), (815, 313)], 22, 2),  # HLR på ärmen
    # Texten på nyckelbandet
    ([(726.5, 309), (731.5, 309), (731, 338), (725, 338)], 40, 1),
    ([(735, 313), (742, 313), (738, 334), (731.5, 334)], 40, 1),
    ([(761, 265), (767.5, 265), (756, 287), (750.5, 287)], 40, 1),
    ([(785.5, 223), (789, 223), (780, 248), (771.5, 248)], 40, 1),
]


def fyll(bild, mask):
    """Löser Laplace inne i masken, med bildens egna pixlar som rand."""
    ys, xs = np.where(mask)
    y0, y1, x0, x1 = ys.min() - 2, ys.max() + 3, xs.min() - 2, xs.max() + 3
    ruta = bild[y0:y1, x0:x1]
    m = mask[y0:y1, x0:x1]
    start = cv2.inpaint(np.clip(ruta, 0, 255).astype(np.uint8), m.astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)
    ut = np.where(m[..., None], start.astype(np.float32), ruta)
    karna = np.array([[0, 1, 0], [1, 0, 1], [0, 1, 0]], np.float32) / 4
    for _ in range(6000):
        ut = np.where(m[..., None], cv2.filter2D(ut, -1, karna), ut)
    bild[y0:y1, x0:x1] = ut


def main():
    slump = np.random.default_rng(12)
    for fil, (skala, omraden) in BILDER.items():
        if omraden == "INSTRUKTOR":
            omraden = INSTRUKTOR
        original = cv2.imread(f"bilder/{fil}", cv2.IMREAD_COLOR)
        bild = original.astype(np.float32)
        hel = np.zeros(original.shape[:2], bool)
        for form, troskel, vidga in omraden:
            if not isinstance(form[0], tuple):
                a, b, c, d = form
                form = [(a, b), (c, b), (c, d), (a, d)]
            poly = np.zeros(original.shape[:2], np.uint8)
            cv2.fillPoly(poly, [np.round(np.array(form) * skala).astype(np.int32)], 1)
            poly = poly.astype(bool)
            if troskel is None:
                mask = poly
            else:
                rod = original[..., 2].astype(np.float32)
                traff = poly & (rod > np.percentile(rod[poly], 30) + troskel)
                # Stäng små springor inne i trycket (vecken i M:et)
                traff = cv2.morphologyEx(traff.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5))).astype(bool) & poly
                k = 2 * vidga * skala + 1
                vidgad = cv2.dilate(traff.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
                mask = vidgad.astype(bool) & poly
            if not mask.any():
                print("  tomt område", fil, form[0])
                continue
            # Tygets korn strax utanför masken
            ring = cv2.dilate(mask.astype(np.uint8), np.ones((9, 9))).astype(bool) & ~mask
            hog = original.astype(np.float32).mean(2)
            hog = hog - cv2.GaussianBlur(hog, (0, 0), 1.5)
            korn = min(1.4826 * float(np.median(np.abs(hog[ring]))), 0.8 if troskel == 40 else 4)
            fyll(bild, mask)
            brus = cv2.GaussianBlur(slump.normal(size=mask.shape).astype(np.float32), (0, 0), 0.7)
            bild += (brus / brus.std() * korn * mask)[..., None]
            hel |= mask
        ut = np.where(hel[..., None], np.clip(bild, 0, 255).round().astype(np.uint8), original)
        namn, andelse = fil.rsplit(".", 1)
        kval = [cv2.IMWRITE_WEBP_QUALITY, 95] if andelse == "webp" else [cv2.IMWRITE_JPEG_QUALITY, 95]
        cv2.imwrite(f"bilder/{namn}-utan-logga.{andelse}", ut, kval)
        print(f"{fil}: {hel.sum()} px ändrade")


if __name__ == "__main__":
    main()
