# iPhone · App Store (v1.47.0)

| Archivo | Para qué |
|---|---|
| `icono_1024.png` | Ícono de la App Store (1024×1024, sin transparencia). Ya está puesto también dentro del proyecto de Xcode. |
| `capturas_iphone_6.9/01…08.png` (2868×1320) | Capturas obligatorias para iPhone de 6.9" (horizontal). Con estas basta: Apple las reduce para los demás tamaños. |
| `capturas_iphone_6.5/01…08.png` (2778×1284) | Capturas para iPhone de 6.5" (opcionales, por si App Store Connect las pide). |
| `ficha_app_store.md` | Nombre, subtítulo, descripción, palabras clave, clasificación por edad, "etiquetas de privacidad" y los **productos de compra** con su tipo. |

El proyecto de Xcode ya está listo en `app-android/ios/` (iPhone, solo horizontal, pantalla completa, AdMob y compras de la App Store configurados).

## Lo que necesitas (Apple no deja compilar desde Windows/Linux)
1. **Apple Developer Program**: 99 USD al año → https://developer.apple.com/programs/
2. **Una Mac con Xcode** (la versión más reciente, desde la Mac App Store).
   - ¿Sin Mac? Se puede compilar en la nube con **Codemagic** (tiene plan gratis con Mac) o con GitHub Actions (`macos-latest`). Igual necesitas la cuenta de Apple Developer para firmar.
3. Un iPhone para probar (o el simulador de Xcode).

## Compilar en la Mac
```bash
cd app-android
npm install
npm run sync:ios        # copia juego-base/ y lo mete al proyecto de iPhone
npx cap open ios        # abre Xcode
```
En Xcode:
1. Selecciona el proyecto **App** > pestaña **Signing & Capabilities** > en **Team** elige tu cuenta de Apple Developer. El Bundle Identifier es `io.github.drecker.zombichos` (el mismo que en Android).
2. Agrega la capacidad **In-App Purchase** (botón "+ Capability").
3. Conecta tu iPhone y dale ▶ para probarlo.
4. Para subirlo: **Product > Archive** y luego **Distribute App > App Store Connect**. En unos minutos aparece en **TestFlight** para probarlo con amigos (hasta 10,000 testers, sin esperar 14 días como en Android).

## En App Store Connect (https://appstoreconnect.apple.com)
1. **Mis apps > +  Nueva app**: plataforma iOS, nombre "Zombichos: Horda Mutante", idioma Español (México), Bundle ID `io.github.drecker.zombichos`, SKU `zombichos`.
2. Llena la ficha con `ficha_app_store.md` y sube el ícono y las capturas de esta carpeta.
3. **Compras dentro de la app**: crea cada producto con el **ID exacto** y el **tipo** de la tabla de `ficha_app_store.md` (consumible o no consumible). Apple pide una captura de cada producto para la revisión: sirve una de la tienda del juego.
4. **Privacidad de la app**: contesta con la sección "Etiquetas de privacidad" de `ficha_app_store.md`. URL de la política: `https://drecker.github.io/html-portfolio/privacidad/`.
5. **Acuerdos, impuestos y banca**: firma el acuerdo de apps de pago y pon tu cuenta de banco (sin esto las compras no funcionan).
6. Manda a revisión. Apple tarda normalmente de 1 a 3 días.

## Anuncios (AdMob) en iPhone
1. En https://admob.google.com agrega una **app nueva de iOS** (es distinta de la de Android) y crea sus 2 bloques: **Bonificado** e **Intersticial**.
2. Cambia los IDs de PRUEBA por los tuyos:
   - `juego-base/index.html` → `MON_CFG.ios.rewarded` y `MON_CFG.ios.interstitial` (y `testing: false`, que es para las dos apps).
   - `app-android/ios/App/App/Info.plist` → `GADApplicationIdentifier` (el ID de la app de iOS, `ca-app-pub-XXXX~YYYY`).
3. En el mismo `Info.plist`, en `SKAdNetworkItems`, pega la lista completa de redes que Google publica en su guía "iOS: Get started > Update your Info.plist" de AdMob (hoy solo está la de Google, `cstr6suwn9`). Sin la lista los anuncios funcionan pero pagan menos.
4. El juego ya pide el permiso de rastreo de Apple (ATT) antes de cargar anuncios, con el texto de `NSUserTrackingUsageDescription`.

## Diferencias del juego en iPhone (ya programadas)
- Usa los IDs de anuncios de iPhone (`MON_CFG.ios`) en lugar de los de Android.
- Pide el permiso de rastreo (ATT) la primera vez.
- Las compras consumibles (monedas, Pack Anti-Jefe) las cierra la App Store sola.
- Google Play Juegos se queda apagado en iPhone (es solo de Android).
- El mensaje de pago pendiente no menciona OXXO (en iPhone es "pendiente de aprobación", por ejemplo cuando un papá tiene que autorizar la compra).

## Checklist
- [ ] Cuenta de Apple Developer (99 USD/año).
- [ ] App de iOS en AdMob, IDs reales en `MON_CFG.ios` y en `Info.plist`, lista de SKAdNetwork completa.
- [ ] Productos creados en App Store Connect con los IDs de `ficha_app_store.md`.
- [ ] Acuerdo de apps de pago + datos de banco e impuestos.
- [ ] Contacto de privacidad (nombre y correo) en `privacidad/index.html`.
- [ ] URL de soporte (puede ser `https://github.com/Drecker/html-portfolio/issues`).
- [ ] `MARKETING_VERSION` igual a `game-version` y `CURRENT_PROJECT_VERSION` +1 en cada envío.
- [ ] Probar en TestFlight antes de mandar a revisión.
