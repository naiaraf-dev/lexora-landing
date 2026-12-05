# Instrucciones del proyecto

## Idioma
- Respondé siempre en español rioplatense (vos), incluidos los reportes, los resúmenes y las preguntas.
- Los mensajes de commit, los comentarios del código y los textos de la UI también van en español.

## Git
- Trabajá cada cambio en una rama nueva y hacé commit al terminar.
- Antes de crear una rama nueva: git checkout develop && git pull, y creá la rama desde develop actualizado (nunca desde otra rama feat/).
- Nunca hagas git push, merge, rebase ni cambios en el remoto: eso lo hago yo.

## Referencia: sistema Lexora
El sistema real está en D:\lexora-app (frontend Angular + backend Node/Express). Usalo SOLO como referencia de lectura, para que lo que muestre la landing sea fiel al producto:
- Sacá de ahí nombres reales de estados y tareas, campos del expediente, previsión y pago, y el estilo de badges, tablas y colores de estado (si choca con el estilo de la landing, no lo incorpores).
- Si necesitás afirmar algo sobre seguridad, documentos, el log o Litis, verificá primero cómo está implementado; si no podés confirmarlo, no lo pongas y avisame.
- No modifiques nada en D:\lexora-app.
- No abras ni copies .env, credenciales, claves ni configuración de AWS.
- Los ejemplos tienen que ser ficticios: nunca datos reales de clientes o causas.
- Antes de escribir código, decime en 3 o 4 líneas qué tomaste de Lexora y dónde lo vas a usar.

## Calidad
- Respetá la condición compartida de src/lib/useScrollFx.ts para cualquier efecto de scroll.
- Probá en 390x844, 820x1180 táctil, 1280x720, 1366x768, 1440x900 y 1920x1080, en modo normal y con reduced motion: sin scroll horizontal y con la consola limpia.
- Al final, siempre npm run lint y npm run build.
