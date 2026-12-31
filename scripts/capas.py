"""Separa cada paisaje en capas para el paralaje: cielo limpio, ciudad lejana y primer plano.
Uso: python3 scripts/capas.py <carpeta-originales> assets/arte   (requiere opencv, numpy y pillow)"""
import sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
de, a = map(Path, sys.argv[1:3])

# horizonte: fila donde empieza el agua. ciudad: columnas y fila superior de los edificios lejanos.
# cerca: polígonos de lo que está en primer plano y no se distingue por color. sol: centro y radio.
PAISAJES = {
    'manana': dict(de='amanecer', horizonte=1012, ciudad=(170, 1024, 915), sol=(672, 973, 34),
                   cerca=[[(0, 826), (120, 822), (252, 868), (240, 880), (215, 884), (212, 950), (246, 972), (250, 1012), (0, 1012)]]),
    'tarde': dict(de='atardecer', horizonte=974, ciudad=(142, 760, 890), sol=(346, 928, 86),
                  cerca=[[(1024, 520), (960, 526), (924, 560), (918, 610), (872, 622), (864, 700), (858, 790), (820, 790), (770, 800), (756, 830), (736, 850), (716, 900), (690, 930), (672, 974), (1024, 974)]]),
    'noche': dict(de='noche', horizonte=944, ciudad=(100, 768, 745), sol=None,
                  cerca=[[(1024, 480), (985, 510), (958, 570), (950, 616), (900, 622), (886, 700), (846, 760), (838, 800), (812, 815), (770, 880), (766, 944), (1024, 944)]]),
}

for nombre, c in PAISAJES.items():
    im = cv2.imread(str(de / f"{c['de']}.png")); H, W = im.shape[:2]
    b, g, r = (im[..., i].astype(np.float32) for i in range(3))
    filas = np.arange(H)[:, None]; cols = np.arange(W)[None, :]
    if nombre == 'noche':
        fb = cv2.GaussianBlur(cv2.medianBlur(cv2.resize(im, None, fx=.125, fy=.125), 41), (0, 0), 3)
        cielo = cv2.resize(fb, (W, H)).astype(np.float32)
        cerca = (b < cielo[..., 0] * .62) | (r > cielo[..., 2] + 75) & (b < 190) | (g > cielo[..., 1] + 45)
        cerca &= (cols < 420) & (filas < 560) | (cols < 75 - (filas - 560) * .13) | (cols > 690)  # solo donde hay palmeras y hoteles
        cerca &= ~((cols > 690) & (cols < 768) & (filas > 700))
    else:
        cerca = (b < 100) & (r < 185)
    pol = np.zeros((H, W), np.uint8)
    for p in c['cerca']: cv2.fillPoly(pol, [np.array(p)], 1)
    x0, x1, y0 = c['ciudad']
    zona = (cols >= x0) & (cols < x1) & (filas >= y0) & (filas < c['horizonte'])
    if nombre == 'tarde': ciudad = zona & (r < 205)
    elif nombre == 'manana': ciudad = zona & (r < 222) & (g < 150)
    else: ciudad = zona & ((r + g + b) / 3 < 62) | zona & (g > 95)
    if nombre != 'noche': cerca &= ~(zona & (cols < 610 if nombre == 'tarde' else cols < 0))
    ciudad = cv2.morphologyEx(ciudad.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 5)))
    # Cada edificio llega hasta el agua.
    ciudad = (np.cumsum(ciudad, axis=0) > 2) & zona & (pol == 0)
    cerca = cv2.morphologyEx(cerca.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3)))
    n, et, st, _ = cv2.connectedComponentsWithStats(cerca, connectivity=8)
    for i in range(1, n):
        if st[i, 4] < 120: cerca[et == i] = 0
    cerca = (cerca > 0) | (pol > 0) | (filas >= c['horizonte'])

    # Cielo: se borra todo lo que no es cielo y se rellena a baja resolución, que deja un degradado suave.
    quitar = cerca | ciudad
    if c['sol']:
        x, y, rad = c['sol']; quitar |= (cols - x) ** 2 + (filas - y) ** 2 < (rad * 1.12) ** 2
    quitar = cv2.dilate(quitar.astype(np.uint8), np.ones((21, 21)))
    e = 4; chico = cv2.resize(im, (W // e, H // e), interpolation=cv2.INTER_AREA)
    mch = cv2.resize(quitar, (W // e, H // e), interpolation=cv2.INTER_NEAREST); mch = cv2.dilate(mch, np.ones((3, 3)))
    mch[c['horizonte'] // e:] = 1
    lleno = cv2.resize(cv2.GaussianBlur(cv2.inpaint(chico, mch, 6, cv2.INPAINT_TELEA), (0, 0), 1.2), (W, H), interpolation=cv2.INTER_CUBIC)
    peso = cv2.GaussianBlur(quitar.astype(np.float32), (0, 0), 3)[..., None]
    cielo = (im * (1 - peso) + lleno * peso).astype(np.uint8)
    Image.fromarray(cielo[:c['horizonte'] + 60, :, ::-1]).save(a / f'{nombre}-cielo.jpg', quality=84, optimize=True, progressive=True)

    def capa(mascara, archivo, y0=0, y1=H):
        alfa = cv2.GaussianBlur(mascara.astype(np.float32) * 255, (0, 0), .8).astype(np.uint8)
        Image.fromarray(np.dstack([im[..., ::-1], alfa])[y0:y1]).save(a / archivo, quality=84, method=6)
        print(archivo, (a / archivo).stat().st_size // 1024, 'KB')
    capa(ciudad & ~cerca, f'{nombre}-ciudad.webp', y0 - 10, c['horizonte'] + 2)
    capa(cerca, f'{nombre}-frente.webp')
