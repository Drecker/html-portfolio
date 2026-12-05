# Publicar Zombichos en las tiendas

Aquí está todo lo que se sube a **Google Play** (Android) y a la **App Store** (iPhone), con la versión actual de la app (**v1.49.0**, armada desde `juego-base/`).

| Carpeta | Qué tiene |
|---|---|
| [`android/`](android/LEEME.md) | APK para instalar y probar, AAB para Google Play, capturas 1920×1080, ícono, imagen destacada y textos de la ficha. |
| [`apple/`](apple/LEEME.md) | Ícono 1024×1024, capturas para iPhone 6.9" y 6.5", textos de la ficha de la App Store y la guía para compilar en Xcode. |

El código de las dos apps vive en `app-android/` (el nombre es histórico: ahí está el proyecto de Capacitor con las carpetas `android/` **e** `ios/`).

## Cada vez que cambie la versión base
1. Cambia `juego-base/index.html` y sube `game-version`.
2. Sube `versionName` (y `versionCode` +1 si va a Google Play) en `app-android/android/app/build.gradle`, `version` en `app-android/package.json` y `MARKETING_VERSION` (y `CURRENT_PROJECT_VERSION` +1) en `app-android/ios/App/App.xcodeproj/project.pbxproj`.
3. Vuelve a armar el APK/AAB (ver `android/LEEME.md`) y cópialos aquí con el número de versión en el nombre.
4. Si cambió algo que se ve en las capturas, regénéralas.
