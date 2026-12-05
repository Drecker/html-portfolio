# Pendientes para la etapa de pulido (versión base / app)

Ideas del crítico (lista del 4-dic-2026) que el dueño pidió **guardar** para cuando empecemos a pulir. No están implementadas.

## 39. Reforzar la identidad de los zombis
El crítico dijo que los infectados especiales (Panzón, Gritón, Jalador, Jinete, Mastodonte) se parecen demasiado en concepto a los de otros juegos de zombis famosos. Para pulir:
- Darles un toque mexicano/propio a cada uno (ropa, accesorios, sonidos, nombres) para que se reconozcan como "de Zombichos".
- Revisar que ninguno copie diseño, nombre o comportamiento exacto de otro juego.
- Opcional: una "ficha" de cada zombi en Cómo jugar con su dibujo.

## 40. Limpieza del código de la app
- Quitar de la app el código del modo en línea que está oculto ("Próximamente") y `peerjs.min.js`, mientras no se active (app más ligera y menos permisos que explicar).
- Unificar el nombre del jefe: en unos lados dice "Jefe Mutante" y en otros "El Carnicero"; elegir uno.
- Quitar textos/funciones que solo sirven en la web (ya se ocultan con `.webonly`, pero se pueden borrar del build de la app).

## 33. Inglés
- Traducir el juego y hacer la ficha en inglés (la de portugués ya está en `publicar/android/ficha/ficha.md`).

## 5. Antes de lanzar (checklist en `LEEME.md`, sección "Checklist de lanzamiento")
