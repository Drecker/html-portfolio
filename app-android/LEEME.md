# Apps de Zombichos (Google Play y App Store)

> Los archivos listos para subir (APK/AAB, capturas, íconos y textos) están en `publicar/android/` y `publicar/apple/`. La app de **iPhone** está en `ios/` y su guía en `publicar/apple/LEEME.md` (se compila en una Mac con Xcode).

La app se arma con **Capacitor** a partir de la versión base del juego (`juego-base/`).
El juego corre dentro de la app sin internet, en pantalla completa y en horizontal.

- Id de la app (no se puede cambiar después de publicar): `io.github.drecker.zombichos`
- Versión: `versionName` y `versionCode` en `android/app/build.gradle`. Sube `versionCode` en 1 cada vez que mandes una versión nueva a Google Play.
- Textos de la ficha, clasificación y seguridad de datos: `publicar/android/ficha/ficha.md`.
- Política de privacidad: https://drecker.github.io/html-portfolio/privacidad/

## Necesitas
- Node 24 o más nuevo, Java 21 y el Android SDK (Android Studio lo instala todo).

## Compilar
```bash
cd app-android
(cd ../herramientas && npm install)   # una sola vez: instala el ofuscador
npm install
npm run sync                # copia juego-base/ a www/, lo protege (ofusca) y lo mete al proyecto de Android
cd android
./gradlew assembleDebug     # APK de prueba: app/build/outputs/apk/debug/app-debug.apk
./gradlew bundleRelease     # AAB para Google Play: app/build/outputs/bundle/release/app-release.aab
```

## Firmar para Google Play (solo una vez)
1. Crea tu llave de subida (guárdala en un lugar seguro y **nunca la subas a GitHub**):
   ```bash
   keytool -genkeypair -v -keystore zombichos-upload.jks -alias zombichos -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Pon el archivo en `app-android/` y crea `app-android/android/keystore.properties`:
   ```
   storeFile=../zombichos-upload.jks
   storePassword=TU_CONTRASEÑA
   keyAlias=zombichos
   keyPassword=TU_CONTRASEÑA
   ```
   (Los dos archivos ya están en `.gitignore`.)
3. `./gradlew bundleRelease` y el `.aab` sale firmado.
4. En Play Console activa **Firma de apps de Google Play** (viene por defecto): Google guarda la llave final y, si pierdes tu llave de subida, la puedes reemplazar.

## Pasos en Play Console
1. Crea la cuenta de desarrollador (pago único de 25 USD) y verifica tu identidad.
2. Crea la app: nombre "Zombichos: Horda Mutante", idioma español (Latinoamérica), juego, gratis.
3. Llena la ficha con `publicar/android/ficha/ficha.md` y sube las imágenes de `publicar/android/` (carpetas `capturas/` y `ficha/`).
4. Llena "Contenido de la app": política de privacidad, anuncios (**sí**), clasificación, público objetivo y seguridad de datos (respuestas en `publicar/android/ficha/ficha.md`).
4b. Crea los productos integrados con los ID exactos de `publicar/android/ficha/ficha.md` (Monetizar > Productos). Para eso Play Console pide primero subir un `.aab` que tenga el permiso de facturación (este ya lo tiene) y una cuenta de comerciante (Payments profile).
5. **Prueba cerrada**: sube el `.aab`, invita al menos a **12 testers** (por correo de Google) y deja que tengan la app instalada **14 días seguidos**.
6. Después pide el acceso a **Producción** y publica.

## Cuando cambie el juego
1. Haz los cambios en `juego-base/` y sube `game-version`.
2. Sube `versionCode` (+1) y `versionName` en `android/app/build.gradle`.
3. `npm run sync` y `./gradlew bundleRelease`, y sube el nuevo `.aab` a Play Console.

## Anuncios y compras (v1.41)
- Anuncios: plugin `@capacitor-community/admob`. Compras: `@capgo/native-purchases` (Google Play Billing).
- Los IDs de AdMob que vienen en el código son los **de prueba de Google**: muestran anuncios de ejemplo y no pagan. Antes de publicar, cámbialos (pasos en `publicar/android/ficha/ficha.md`, sección "Anuncios: AdMob").
- Toda la lógica está en `juego-base/index.html`, buscando `MON_CFG`, `SKINS`, `PRODUCTS` y `MON`.
- En la web normal no hay anuncios ni compras (los personajes solo se compran dentro de la app). Para probar la tienda en el navegador abre `juego-base/?prueba`: simula anuncios y compras sin cobrar nada.
- Para probar compras reales sin pagar: en Play Console > Configuración > Pruebas de licencia agrega tu correo; tus compras serán de prueba.

## Novedades v1.43 (lista del crítico)
- **Pagos pendientes (OXXO):** el juego escucha `transactionUpdated` y revisa compras al abrir; entrega lo pendiente en cuanto Google lo confirma. Cada compra se guarda por su `purchaseToken` para no darla dos veces; los consumibles se consumen después de entregarse.
- **Restaurar compras** en Ajustes y en la Tienda. **Borrar progreso** ya no borra lo comprado.
- **Vibración:** plugin `@capacitor/haptics` (se apaga en Ajustes).
- **Google Play Juegos:** plugin `@idleflowgames/capacitor-play-games`, **apagado** hasta tener los IDs (ver abajo).
- `.npmrc` trae `legacy-peer-deps=true` porque ese plugin todavía declara Capacitor 8 como dependencia; funciona con el 9.

## Activar Google Play Juegos (logros, récords y guardado en la nube)
1. Play Console > **Servicios de juegos de Play** > Configuración: crea el proyecto y enlázalo a la app (te da el **ID del proyecto**, un número).
2. Crea las credenciales de Android (con la huella SHA-1 de la llave de firma de Google Play, en Configuración > Integridad de la app).
3. Crea una **tabla de clasificación** ("Mejor oleada") y los **logros** (los mismos que `ACH` en `juego-base/index.html`). Copia sus IDs.
4. Crea `android/app/src/main/res/values/games-ids.xml`:
   ```xml
   <resources><string name="game_services_project_id" translatable="false">TU_ID_DE_PROYECTO</string></resources>
   ```
   y en `AndroidManifest.xml`, dentro de `<application>`:
   ```xml
   <meta-data android:name="com.google.android.gms.games.APP_ID" android:value="@string/game_services_project_id" />
   ```
5. En `juego-base/index.html`, en `PGS_CFG`: `enabled: true`, `board: 'ID_DE_LA_TABLA'` y en `ach` pon `{ id_del_logro_en_el_juego: 'ID_DE_PLAY' }`.
6. Agrega en la ficha de seguridad de datos lo de Play Juegos (está en `publicar/android/ficha/ficha.md`).

## Checklist de lanzamiento (punto 5)
- [ ] AdMob: IDs reales en `MON_CFG` (`rewarded`, `interstitial`), `testing: false`, y `APPLICATION_ID` en `AndroidManifest.xml`.
- [ ] `app-ads.txt` publicado (ver `publicar/android/ficha/ficha.md`).
- [ ] Productos creados con los ID exactos de `publicar/android/ficha/ficha.md` (incluye los nuevos `pack_antijefe` —consumible— y `pase_temporada_1`).
- [ ] Pagos pendientes activados en Play Console.
- [ ] Google Play Juegos configurado (opcional, pasos arriba).
- [ ] Contacto de privacidad (nombre y correo) en `privacidad/index.html`.
- [ ] `versionCode` +1 y `versionName` igual a `game-version`.
- [ ] Prueba cerrada con 12 testers × 14 días.
- [ ] Experimento de ícono (`publicar/android/ficha/icono_alt_*.png`) una vez que haya instalaciones.
