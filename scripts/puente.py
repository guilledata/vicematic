"""Separa la carretera del cierre en capas: costa.webp (cielo y mar) y puente.webp (se repite de lado sin costura).
Uso: python3 scripts/puente.py puente.png web/pagina/arte"""
import sys
import numpy as np
from PIL import Image

entrada, salida = sys.argv[1:]
a = np.asarray(Image.open(entrada).convert('RGB')).astype(float)

# Cielo y mar, hasta justo antes del barandal.
Image.fromarray(a[:625].astype('uint8')).resize((2048, 833), Image.LANCZOS).save(f'{salida}/costa.webp', quality=80, method=6)

# Una vuelta del puente: tres postes. La orilla derecha se funde con lo que hay antes de la izquierda.
X0, X1, Y0, FUNDE = 290, 1136, 647, 40
t = a[Y0:, X0:X1].copy()
k = np.linspace(0, 1, FUNDE)[None, :, None]
t[:, -FUNDE:] = t[:, -FUNDE:] * (1 - k) + a[Y0:, X0 - FUNDE:X0] * k
alfa = np.full(t.shape[:2], 255.0)
postes = [(380, 416), (665, 700), (942, 978)]
hueco = np.ones(t.shape[1], bool)
for i, f in postes:
    hueco[i - X0:f - X0] = False
alfa[666 - Y0:692 - Y0, hueco] = 0
Image.fromarray(np.dstack([t, alfa]).astype('uint8')).resize((1128, round(t.shape[0] * 1128 / t.shape[1])), Image.LANCZOS).save(f'{salida}/puente.webp', quality=82, method=6)
