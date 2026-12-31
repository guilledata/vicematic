// Antes de pintar: avisa al CSS que hay JavaScript y si la persona acepta movimiento.
document.documentElement.classList.add('js');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('animado');
