/** Genera siluetas de palmera como trazos SVG. Siempre da el mismo dibujo para la misma semilla. */
const n = (v: number) => v.toFixed(1);

function azarFijo(semilla: number) {
  let s = semilla;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

function hoja(x0: number, y0: number, ang: number, largo: number, caida: number): string {
  const punto = (t: number) => ({
    x: x0 + Math.cos(ang) * largo * t,
    y: y0 + Math.sin(ang) * largo * t + caida * largo * t * t,
  });
  let d = '';
  const pasos = 18;
  for (let i = 1; i < pasos; i++) {
    const t = i / pasos;
    const a = punto(t); const b = punto(Math.min(1, t + 1.3 / pasos));
    const tan = Math.atan2(b.y - a.y, b.x - a.x);
    const l = largo * 0.42 * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.16 + t * 0.8)), 0.8);
    for (const lado of [-1, 1]) {
      const dir = tan + lado * 0.8;
      const px = a.x + Math.cos(dir) * l;
      const py = a.y + Math.sin(dir) * l * 0.75 + l * 0.42; // la gravedad dobla las puntas
      d += `M${n(a.x)} ${n(a.y)}L${n(px)} ${n(py)}L${n(b.x)} ${n(b.y)}Z`;
    }
  }
  const m = punto(0.5); const f = punto(1);
  const cx = 2 * m.x - (x0 + f.x) / 2; const cy = 2 * m.y - (y0 + f.y) / 2;
  const g = largo * 0.022;
  return `${d}M${n(x0)} ${n(y0 - g)}Q${n(cx)} ${n(cy - g)} ${n(f.x)} ${n(f.y)}Q${n(cx)} ${n(cy + g)} ${n(x0)} ${n(y0 + g)}Z`;
}

export function palmera(x: number, base: number, alto: number, inclina: number, semilla: number): string {
  const r = azarFijo(semilla);
  const tx = x + inclina; const ty = base - alto;
  const w = alto * 0.024;
  const cx = x + inclina * 0.15; const cy = base - alto * 0.55;
  let d = `M${n(x - w * 1.7)} ${n(base)}Q${n(cx - w)} ${n(cy)} ${n(tx - w * 0.7)} ${n(ty)}L${n(tx + w * 0.7)} ${n(ty)}Q${n(cx + w)} ${n(cy)} ${n(x + w * 1.7)} ${n(base)}Z`;
  const hojas = 11;
  const largo = alto * 0.36;
  for (let i = 0; i < hojas; i++) {
    const p = i / (hojas - 1);
    const ang = -Math.PI * 1.12 + p * Math.PI * 1.24 + (r() - 0.5) * 0.16;
    const vertical = Math.abs(Math.sin(ang));
    d += hoja(tx, ty, ang, largo * (0.86 + r() * 0.26), 0.42 + vertical * 0.3 + r() * 0.12);
  }
  for (const [ox, oy] of [[-0.018, 0.012], [0.02, 0.016], [0, 0.03]]) {
    const q = alto * 0.018; const px = tx + ox * alto; const py = ty + oy * alto;
    d += `M${n(px - q)} ${n(py)}a${n(q)} ${n(q)} 0 1 0 ${n(q * 2)} 0a${n(q)} ${n(q)} 0 1 0 ${n(-q * 2)} 0Z`;
  }
  return d;
}
