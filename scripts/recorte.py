"""Quita el fondo verde de una ilustración. Uso: python3 scripts/recorte.py entrada.png salida.webp ancho [x0 y0 x1 y1]"""
import sys
import numpy as np
from PIL import Image

entrada, salida, ancho, *caja = sys.argv[1:]
img = Image.open(entrada).convert('RGB')
if caja:
    img = img.crop(tuple(map(int, caja)))
a = np.asarray(img).astype(float)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
otro = np.maximum(r, b)
alfa = np.clip((150 - (g - otro)) / 90, 0, 1)
# En la orilla el verde se mezcla con el dibujo: se limita al nivel de los otros canales.
g = np.where((alfa < 1) | (g - otro > 60), np.minimum(g, otro), g)
sal = Image.fromarray(np.dstack([r, g, b, alfa * 255]).clip(0, 255).astype('uint8'))
sal = sal.crop(sal.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox())
sal.resize((int(ancho), round(sal.height * int(ancho) / sal.width)), Image.LANCZOS).save(salida, quality=84, method=6)
print(salida, sal.size)
