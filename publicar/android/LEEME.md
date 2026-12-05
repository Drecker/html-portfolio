# Android · Google Play (v1.47.0)

| Archivo | Para qué |
|---|---|
| `Zombichos-v1.47.0-prueba.apk` | Instálalo directo en un teléfono Android para probar (abre el archivo y acepta "instalar apps de fuentes desconocidas"). Trae **anuncios de prueba** de Google y compras de prueba; no sirve para la tienda. |
| `Zombichos-v1.47.0-sin-firmar.aab` | El paquete para Google Play, **sin firmar**. Play Console lo rechaza hasta que lo firmes con tu llave de subida (abajo). |
| `capturas/01…08.png` (1920×1080) | Capturas de teléfono y tableta, en orden: katana, horda, jefe, personajes, cartas, Mastodonte, pase, premio diario. |
| `ficha/icono_512.png` | Ícono de la app (512×512). |
| `ficha/imagen_destacada_1024x500.png` | Imagen destacada (Feature graphic). |
| `ficha/icono_alt_*.png` | Íconos para el experimento de ficha. |
| `ficha/promo_personajes_vertical.png` | Para TikTok / historias (no va en Play Console). |
| `ficha/ficha.md` | Nombre, descripciones (español y portugués), clasificación, seguridad de datos, **IDs de los productos** y pasos de AdMob. |

## Firmar el AAB
La llave de subida **nunca** se sube a GitHub. Opción fácil (sale firmado directo):
1. Sigue "Firmar para Google Play" en `app-android/LEEME.md` (crea `zombichos-upload.jks` y `keystore.properties`).
2. `cd app-android && npm run aab` → `android/app/build/outputs/bundle/release/app-release.aab` ya firmado.

O firma este mismo archivo con Java:
```bash
jarsigner -keystore zombichos-upload.jks Zombichos-v1.47.0-sin-firmar.aab zombichos
```

## Antes de publicar (resumen; la lista completa está en `app-android/LEEME.md`)
- [ ] IDs reales de AdMob en `MON_CFG` y en `AndroidManifest.xml`, y `testing: false`.
- [ ] Productos creados en Play Console con los IDs de `ficha/ficha.md`.
- [ ] Contacto de privacidad en `privacidad/index.html`.
- [ ] Prueba cerrada: 12 testers durante 14 días.
