"""Saca los rines de los autos para que giren. En el deportivo, la mediana de sus diez rayos borra el freno, que no gira.
Uso: python3 scripts/ruedas.py web/pagina/arte"""
import sys
import numpy as np
from PIL import Image, ImageDraw

d = sys.argv[1]


def rin(auto, x, y, r, salida, rayos=0):
    m = Image.open(f'{d}/{auto}.webp').convert('RGB').crop((x - r - 4, y - r - 4, x + r + 4, y + r + 4)).resize((480, 480), Image.LANCZOS)
    if rayos:
        giros = [np.asarray(m.rotate(360 / rayos * i, Image.BICUBIC)) for i in range(rayos)]
        m = Image.fromarray(np.median(giros, axis=0).astype('uint8'))
    q = round(480 * 4 / (2 * r + 8))
    m = m.crop((q, q, 480 - q, 480 - q)).resize((320, 320), Image.LANCZOS)
    c = Image.new('L', (640, 640))
    ImageDraw.Draw(c).ellipse((4, 4, 635, 635), fill=255)
    m.putalpha(c.resize((320, 320), Image.LANCZOS))
    m.resize((160, 160), Image.LANCZOS).save(f'{d}/{salida}.webp', quality=84, method=6)


rin('convertible', 197, 321, 53, 'rin-convertible')
rin('deportivo', 169, 172, 55, 'rin-deportivo', 10)
