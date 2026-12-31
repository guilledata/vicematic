"""Convierte el nombre y el símbolo en trazos SVG, para que nunca se corten ni dependan de la fuente.
Uso: python3 scripts/marca.py > src/art/trazosMarca.ts"""
import glob
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f = TTFont(glob.glob('node_modules/@expo-google-fonts/sofia-sans-extra-condensed/900Black_Italic/*.ttf')[0])
gs, cm = f.getGlyphSet(), f.getBestCmap()
def trazo(txt, x=0):
    p, b = SVGPathPen(gs, lambda v: f'{v:.0f}'), BoundsPen(gs)
    for c in txt:
        g = gs[cm[ord(c)]]; t = (1, 0, 0, -1, x, 0)
        g.draw(TransformPen(p, t)); g.draw(TransformPen(b, t)); x += g.width
    return p.getCommands(), b.bounds, x
vi, b1, x = trazo('VI'); resto, b2, _ = trazo('cematic', x); mas, b3, _ = trazo('+', x)
def caja(a, b, m=30):
    x0, y0, x1, y1 = min(a[0], b[0]) - m, min(a[1], b[1]) - m, max(a[2], b[2]) + m, max(a[3], b[3]) + m
    return f"{{ x: {x0:.0f}, y: {y0:.0f}, w: {x1-x0:.0f}, h: {y1-y0:.0f} }}"
print("/** Generado por scripts/marca.py. No lo edites a mano. */")
for n, v in (('VI', vi), ('CEMATIC', resto), ('MAS', mas)): print(f"export const {n} = '{v}';")
print(f"export const CAJA_NOMBRE = {caja(b1, b2)};\nexport const CAJA_SIMBOLO = {caja(b1, b3)};")
