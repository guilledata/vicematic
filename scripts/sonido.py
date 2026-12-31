"""Genera el sonido de olas (original, sin licencias de terceros)."""
import subprocess, sys, wave
import numpy as np
sr = 22050; dur = 32; n = sr * dur
r = np.random.default_rng(6)
esp = np.fft.rfft(r.normal(size=n)); f = np.fft.rfftfreq(n, 1 / sr)
def ruido(lo, hi, p): return np.fft.irfft(esp * (1 / np.maximum(f, 20) ** p) * np.exp(-(f / hi) ** 2) * (1 - np.exp(-(f / lo) ** 2)), n)
norm = lambda x: x / np.abs(x).max()
bajo, alto = norm(ruido(60, 500, .8)), norm(ruido(500, 3500, .35))
t = np.arange(n) / sr
# Todo es periódico en 32 s, por eso el bucle no tiene corte.
ola = (0.5 - 0.5 * np.cos(2 * np.pi * t * 4 / dur)) ** 1.6
espuma = np.roll(ola, int(sr * .9)) ** 2
x = norm(bajo * (.35 + .65 * ola) + alto * (.05 + .5 * espuma)) * .6
with wave.open('/tmp/olas.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/olas.wav', '-b:a', '48k', sys.argv[1]], check=True)
