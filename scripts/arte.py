"""Prepara las ilustraciones para la app: recorta el fondo verde, corta las láminas y comprime.
Uso: python3 scripts/arte.py <carpeta-originales> assets/arte"""
import sys
from pathlib import Path
import numpy as np
from scipy import ndimage
from PIL import Image, ImageFilter
de, a = map(Path, sys.argv[1:3])

def recorte(nombre, ancho):
    x = np.asarray(Image.open(de / f'{nombre}.png').convert('RGB')).astype(float)
    r, g, b = x[..., 0], x[..., 1], x[..., 2]
    sobra = g - np.maximum(r, b)
    alfa = np.clip(1 - (sobra - 40) / 130, 0, 1)
    g = np.where(sobra > 0, np.where(sobra > 25, np.maximum(r, b), g), g)  # quita el reflejo verde del contorno
    im = Image.fromarray(np.dstack([r, g, b, alfa * 255]).astype('uint8'), 'RGBA')
    im = im.crop(Image.fromarray(((alfa > .05) * 255).astype('uint8')).getbbox())
    im = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
    im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG).save(a / f'{nombre}.png', optimize=True)
    print(nombre, im.size)

# Los tres paisajes por capas salen de scripts/capas.py.
for lamina, nombres in {'lamina1': ('calma', 'fuerza', 'manos', 'diario'), 'lamina2': ('metas', 'partida', 'logros', 'equipo')}.items():
    im = Image.open(de / f'{lamina}.png').convert('RGB'); w, h = im.width // 2, im.height // 2
    for i, n in enumerate(nombres):
        x, y = i % 2 * w, i // 2 * h
        im.crop((x + 3, y + 3, x + w - 3, y + h - 3)).save(a / f'{n}.jpg', quality=86, optimize=True, progressive=True)

# Ninguna escena lleva personas: se usa la parte del paisaje sin nadie.
def escena(origen, caja, nombre):
    im = Image.open(origen).convert('RGB').crop(caja).resize((900, 600), Image.LANCZOS)
    im.filter(ImageFilter.UnsharpMask(1.6, 60, 2)).save(a / f'{nombre}.jpg', quality=86, optimize=True, progressive=True)
L1, L2 = de / 'lamina1.png', de / 'lamina2.png'
escena(de / 'amanecer.png', (0, 640, 1023, 1322), 'metas')
escena(de / 'noche.png', (0, 480, 1023, 1162), 'equipo')
escena(L1, (4, 90, 403, 356), 'calma')
escena(L1, (771, 130, 1125, 366), 'fuerza')
escena(L2, (822, 12, 1137, 222), 'partida')
recorte('cocodrilo', 900); recorte('hojas', 640)

# Manos para la animación de lavado: fondo gris liso, se quita por color.
x = np.asarray(Image.open(de / 'lavado.png').convert('RGB')).astype(int)
fondo = np.abs(x - x[3, 3]).max(axis=2) < 9
# Solo es fondo lo que toca la orilla o es alto como un hueco entre dedos; lo demás son brillos del jabón.
zonas, _ = ndimage.label(fondo)
for i, z in enumerate(ndimage.find_objects(zonas), 1):
    if z[0].start > 0 and z[0].stop - z[0].start < 90: fondo[z][zonas[z] == i] = False
alfa = Image.fromarray((~fondo * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
manos = Image.open(de / 'lavado.png').convert('RGB'); manos.putalpha(alfa)
for n, (i, d) in {'palma': (0, 768), 'dorso': (768, 1536)}.items():
    im = manos.crop((i, 0, d, manos.height)); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 60)).getbbox())
    im = im.resize((420, round(im.height * 420 / im.width)), Image.LANCZOS)
    im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG).save(a / f'{n}.png', optimize=True); print(n, im.size)
