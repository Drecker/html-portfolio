# Instrucciones para Claude: proyecto "Zombichos: Horda Mutante"

Este repositorio es el portafolio de Saúl y contiene un juego de zombis para iPhone/web hecho en un solo archivo HTML (canvas + JavaScript, sin dependencias de compilación). Habla siempre en **español (México)** con el dueño del repo.

## Las dos versiones del juego (MUY IMPORTANTE)

| Carpeta | Qué es | ¿Se modifica? |
|---|---|---|
| `juego-base/` | **Versión base / app de Google Play.** El 4-dic-2026 el dueño pidió copiar ahí toda la versión de la comunidad (v1.40.0) y empezar a trabajar en ella para subirla a la **Play Store**. La app de Android se arma desde aquí (ver `app-android/`). | Sí, pero solo cuando el dueño hable de la "versión base", la Play Store, la App Store o la app. |
| `juego/` | **Versión de la comunidad.** Es la que está publicada en la web y se va mejorando con las ideas de los comentarios de TikTok ("Tú decides"). | Sí. Aquí van todos los cambios normales. |

Si el dueño pide un cambio sin decir a cuál versión, **aplícalo solo en `juego/`**.

`app-android/` es el proyecto de Capacitor que mete `juego-base/` dentro de las apps de Android (`app-android/android/`) y de iPhone (`app-android/ios/`); instrucciones en `app-android/LEEME.md`. Todo lo que se sube a las tiendas (APK/AAB, capturas, íconos, textos de las fichas y guías) está en `publicar/android/` y `publicar/apple/` (ver `publicar/LEEME.md`). La política de privacidad de la app está en `privacidad/index.html`. Si cambias `juego-base/`, sube también `versionName` en `app-android/android/app/build.gradle`, `version` en `app-android/package.json` y `MARKETING_VERSION` en `app-android/ios/App/App.xcodeproj/project.pbxproj`; cuando se vaya a mandar una versión nueva a las tiendas, sube `versionCode` / `CURRENT_PROJECT_VERSION`, recompila y deja el APK/AAB nuevos en `publicar/android/`.

## Cómo hacer un cambio en la versión de la comunidad

1. Todo el juego está en `juego/index.html` (HTML + CSS + JS en un solo archivo). La fuente está en `juego/fonts/`, PeerJS (modo en línea) en `juego/peerjs.min.js`.
2. **Sube el número de versión** en `<meta name="game-version" content="X.Y.Z">` de `juego/index.html`. El juego compara ese número al abrir y se recarga solo en los teléfonos de los jugadores. Si no lo subes, la gente seguirá viendo la versión vieja.
3. **Prueba antes de subir** con Playwright (Chromium ya viene instalado): abre `juego/index.html`, juega unos minutos simulados y revisa que no haya errores en la consola. Revisa también cómo se ve en iPhone **vertical y horizontal** (por ejemplo 390×844 y 844×390, y un teléfono chico como 375×667).
4. Si el cambio toca el modo en línea, prueba con dos páginas conectadas (el juego acepta `?peer=host:puerto` para usar un servidor PeerJS local de pruebas).
5. Actualiza la sección "Cómo jugar" (`#help` en el HTML) si el cambio agrega armas, enemigos o mecánicas.
6. Haz commit con un mensaje en español que explique qué idea de la comunidad se agregó (si se sabe, el usuario de TikTok que la propuso).

## Datos útiles del código

- Partida en solitario y en línea comparten la lógica: el anfitrión corre `update()`; los invitados reciben "fotos" del estado (`buildSnap` / `applySnap`). Si agregas algo nuevo que se vea en pantalla (enemigos, proyectiles, objetos), **inclúyelo en la foto** para que los invitados también lo vean.
- Los efectos visuales/sonoros pasan por `fx(nombre, ...)` para que se repliquen a los invitados.
- El juego se llamaba "Bloqueados"; ahora se llama **Zombichos** (la versión base sigue con el nombre viejo). Las claves internas `bloqueados_save_v1` (guardado) y `bloqueados-v1-` (salas en línea) se dejaron así a propósito: cambiarlas borraría el progreso de los jugadores y rompería el modo en línea entre versiones.
- El guardado (monedas, mejoras, récords) está en `localStorage` con la clave `bloqueados_save_v1`; no rompas su formato (agrega campos con valores por defecto).
- El video promocional de TikTok se generó con un script de Playwright que avanza el juego cuadro por cuadro; si el dueño pide otro video, se puede repetir la técnica.
- **Cada vez que entregues un video para TikTok, entrégalo SIEMPRE con su caption listo para copiar, los hashtags (incluye siempre `#zombichos` y `#tudecides`) y un comentario para fijar con el link del juego** (`drecker.github.io/html-portfolio/juego`).

## Protección contra copias

- El repo tiene `LICENSE` de **todos los derechos reservados** (© 2026 Drecker) y avisos de copyright al inicio de cada `index.html` del juego. No los quites.
- Marca de agua: el texto `#ver` del menú muestra `© 2026 Drecker · Zombichos · drecker.github.io/html-portfolio/juego · vX.Y.Z`.
- `herramientas/proteger.js` **ofusca** el `<script>` grande del juego (javascript-obfuscator) y le pone **candado de dominio**: solo corre en `drecker.github.io`, `localhost` (las apps de Capacitor) y `127.0.0.1` (pruebas); en otro dominio manda a la página oficial. Si el juego se publica en otro dominio, agrégalo a `DOMINIOS`.
- El código fuente del repo NO se ofusca; solo lo que se publica:
  - Web: `.github/workflows/pages.yml` corre `herramientas/armar-sitio.js` en cada push a `main` y publica `_site/` en GitHub Pages (Settings → Pages → Source debe estar en "GitHub Actions"). `_site/` no se sube al repo.
  - Apps: `npm run sync` en `app-android/` llama a `herramientas/proteger.js` (antes hay que correr `npm install` en `herramientas/`).
- Las pruebas con Playwright sobre `file://` usan el código sin ofuscar. Para probar lo publicado, corre `node herramientas/armar-sitio.js` y sirve `_site/` en `http://127.0.0.1:PUERTO`, porque `file://` no pasa el candado.
- No actives `controlFlowFlattening`, `deadCodeInjection` ni `selfDefending`: bajan el rendimiento o truenan en iPhone. Tampoco `renameGlobals` ni `renameProperties`: rompen el guardado, el modo en línea y los `<script>` separados.

## Lo que NO hay que hacer

- No modificar `juego-base/` sin que el dueño hable de la versión base o de la app.
- No borrar el progreso de los jugadores ni cambiar la clave de guardado.
- No copiar juegos existentes (nombres, personajes o arte de otros juegos); las ideas de los fans se adaptan con arte y nombres propios.
