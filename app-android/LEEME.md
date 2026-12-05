# App de Android de Zombichos (Google Play)

La app se arma con **Capacitor** a partir de la versión base del juego (`juego-base/`).
El juego corre dentro de la app sin internet, en pantalla completa y en horizontal.

- Id de la app (no se puede cambiar después de publicar): `io.github.drecker.zombichos`
- Versión: `versionName` y `versionCode` en `android/app/build.gradle`. Sube `versionCode` en 1 cada vez que mandes una versión nueva a Google Play.
- Textos de la ficha, clasificación y seguridad de datos: `tienda/ficha.md`.
- Política de privacidad: https://drecker.github.io/html-portfolio/privacidad/

## Necesitas
- Node 24 o más nuevo, Java 21 y el Android SDK (Android Studio lo instala todo).

## Compilar
```bash
cd app-android
npm install
npm run sync                # copia juego-base/ a www/ y lo mete al proyecto de Android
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
3. Llena la ficha con `tienda/ficha.md` y sube las imágenes de `tienda/`.
4. Llena "Contenido de la app": política de privacidad, anuncios (**sí**), clasificación, público objetivo y seguridad de datos (respuestas en `tienda/ficha.md`).
4b. Crea los productos integrados con los ID exactos de `tienda/ficha.md` (Monetizar > Productos). Para eso Play Console pide primero subir un `.aab` que tenga el permiso de facturación (este ya lo tiene) y una cuenta de comerciante (Payments profile).
5. **Prueba cerrada**: sube el `.aab`, invita al menos a **12 testers** (por correo de Google) y deja que tengan la app instalada **14 días seguidos**.
6. Después pide el acceso a **Producción** y publica.

## Cuando cambie el juego
1. Haz los cambios en `juego-base/` y sube `game-version`.
2. Sube `versionCode` (+1) y `versionName` en `android/app/build.gradle`.
3. `npm run sync` y `./gradlew bundleRelease`, y sube el nuevo `.aab` a Play Console.

## Anuncios y compras (v1.41)
- Anuncios: plugin `@capacitor-community/admob`. Compras: `@capgo/native-purchases` (Google Play Billing).
- Los IDs de AdMob que vienen en el código son los **de prueba de Google**: muestran anuncios de ejemplo y no pagan. Antes de publicar, cámbialos (pasos en `tienda/ficha.md`, sección "Anuncios: AdMob").
- Toda la lógica está en `juego-base/index.html`, buscando `MON_CFG`, `SKINS`, `PRODUCTS` y `MON`.
- En la web normal no hay anuncios ni compras (los personajes solo se compran dentro de la app). Para probar la tienda en el navegador abre `juego-base/?prueba`: simula anuncios y compras sin cobrar nada.
- Para probar compras reales sin pagar: en Play Console > Configuración > Pruebas de licencia agrega tu correo; tus compras serán de prueba.
