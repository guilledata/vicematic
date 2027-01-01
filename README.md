# VIcematic

App de metas y hábitos que convierte tu vida real en un juego de mundo abierto: cumples misiones, subes stats y ganas logros. Funciona en iPhone, Android y web. Un proyecto de **Winkloud**.

**[Abrir la app](https://guilledata.github.io/vicematic/app/)** y **[Conocer el proyecto](https://guilledata.github.io/vicematic/)**

![Portada de VIcematic](web/pagina/img/hoy.webp)

## Qué hace

- Cinco preguntas arman tus misiones diarias y semanales, de una biblioteca de unas 350.
- Doce stats suben con lo que haces y bajan poco a poco si dejas un área.
- Metas grandes divididas en pasos, diario, series de gym, respiración, lavado de manos y cronómetro de videojuego.
- Todo se guarda en el dispositivo. Sin cuentas, anuncios, analítica ni servidor.
- Una copia en archivo permite pasar el avance a otro teléfono.

## Cómo funciona por detrás

Cada logro del día es un **evento** con fecha, área y experiencia. El nivel y los stats no se guardan: se calculan a partir de esa lista, y por eso deshacer una misión corrige todo.

| Quiero ver… | Archivo |
| --- | --- |
| Cómo sube y baja un stat | [`src/domain/progreso.ts`](src/domain/progreso.ts) |
| Cómo se eligen las misiones | [`src/domain/generador.ts`](src/domain/generador.ts) |
| Cómo se guarda el estado | [`src/store/usarApp.ts`](src/store/usarApp.ts) |
| Cómo se revisa una copia antes de usarla | [`src/domain/respaldo.ts`](src/domain/respaldo.ts) |
| El paisaje que cambia con la hora | [`src/art/Paisaje.tsx`](src/art/Paisaje.tsx) |
| La perilla de caja fuerte | [`src/screens/juego/Perilla.tsx`](src/screens/juego/Perilla.tsx) |
| La app web sin internet | [`web/app/sw.js`](web/app/sw.js) |

### Carpetas

| Carpeta | Contenido |
| --- | --- |
| `src/domain` | Reglas del juego, sin pantallas, con pruebas |
| `src/data` | Misiones, logros, metas, preguntas y textos legales |
| `src/store` | Estado guardado en el dispositivo |
| `src/screens` | Pantallas. La lógica va en `.tsx` y los estilos en `.styles.ts` |
| `src/services` | Lo que cambia entre teléfono y web (`.ts` y `.web.ts`) |
| `src/art` y `src/theme` | Ilustraciones, marca, colores y letras |
| `web` | Página del proyecto, app instalable y privacidad |

Hecha con Expo SDK 58, React Native 0.88, TypeScript, Zustand, Reanimated y SVG.

## Correrla en tu computadora

Requiere Node 22.13 o superior.

    npm install
    npm run web      # en el navegador
    npm start        # en tu teléfono con Expo Go

    npm test         # pruebas
    npm run tipos    # revisión de tipos
    npm run sitio    # arma el sitio completo en sitio/

Cada cambio en `main` pasa por las pruebas y se publica solo en GitHub Pages.

## Mantenimiento

- `node scripts/extraer-iconos.mjs`: después de usar un ícono nuevo.
- `node scripts/iconos.mjs`: vuelve a dibujar el ícono (necesita Chrome y macOS).
- `python3 scripts/arte.py <originales> assets/arte`: recorta y comprime las ilustraciones (numpy, scipy y Pillow).
- Antes de subirla a las tiendas: mover la política a su dirección definitiva en `src/data/legal.ts`, confirmar `com.winkloud.vicematic` en `app.json` y probar en teléfonos reales.

## Créditos y uso

Ilustraciones creadas con ayuda de inteligencia artificial. Íconos de Material Design Icons (Apache 2.0). Letras Sofia Sans y Ms Madi (SIL OFL).

© 2026 Winkloud. El código está a la vista para que lo explores. No incluye permiso para copiar, redistribuir o publicar la app, la marca o las ilustraciones.

## Versión

Ajustes muestra la versión, que sube sola con cada publicación: los dos primeros números salen de `app.json` y el último es el número de cambios en git. La calcula `scripts/web.mjs`. Para un cambio grande, sube a mano el primero o el segundo en `app.json`.
