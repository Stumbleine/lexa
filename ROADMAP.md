# Lexa · Plan de desarrollo

El objetivo es aprender inglés mientras se lee en la web. El análisis debe ser
local, gratuito y conservar el contenido de la página.

- [x] 01. Definir los diez tiempos y sus límites en [GRAMMAR.md](GRAMMAR.md).
- [x] 02. Ejecutar las [pruebas de aceptación](tests/grammar.test.ts) sobre la versión inicial.
- [x] 03. [Tokenizar](src/content/grammar/tokenizer.ts) sin perder posiciones. Probar contracciones, apóstrofos rectos y curvos, espacios y puntuación.
- [x] 04. Unificar el [diccionario de formas verbales](src/shared/verbDictionary.ts). Conservar varias lecturas de read y cut.
- [x] 05. Reconocer grupos completos en afirmaciones, negaciones y preguntas para los diez tiempos.
- [x] 05.5. Abrir [Lexa Playground](playground.html) desde el popup. Incluir análisis local en vivo, ejemplos editables y guía de los diez tiempos.
- [x] 06. Ampliar la resolución de ambigüedades y probar casos de posesivos, participios y sujetos complejos.
- [x] 08. Compartir tooltips con fórmula, uso y ejemplo entre lectura y Playground. Renovar el popup en oliva y beige.
- [x] 09. Contar grupos por pestaña y mostrar los diez recuentos, incluidos ceros y tiempos desactivados. Cada grupo ambiguo cuenta una vez en el total y una vez en cada interpretación.
- [x] 10a. Ampliar el diccionario y variantes regionales, retirar detectores obsoletos y usar bordes en los resaltados.
- [ ] 10b. Medir precisión y rendimiento con textos independientes y validar páginas reales.
- [x] 11a. Activación manual, mínimos permisos declarados, filtros locales y revisión de dependencias.
- [ ] 11b. Revisar tráfico, instalación y desinstalación en un perfil de prueba.
- [x] 12. Documentar autoría, licencia, permisos, privacidad e instalación.
- [x] 13a. Empaquetado local con ZIP, fuentes, demo y sumas SHA-256.
- [ ] 13b. Establecer firma de versiones y canal de distribución institucional.
- [ ] 14. Preparar la presentación institucional después de la evaluación técnica.
- [ ] 07. Al final, conectar texto entre etiquetas, gestionar cambios dinámicos y repetir las pruebas en páginas reales.

## Cómo comprobar el avance

Para probar el popup, abrir una página con «They read books. Have you eaten?».
Se esperan dos grupos y tres tiempos. Al desmarcar todos los tiempos o limpiar
los resaltados, los recuentos se mantienen. Al apagar Lexa se ocultan.
El historial, los filtros por familia y la navegación entre coincidencias quedan pendientes.

Con Node 24, ejecutar `npm ci` al instalar y `npm test` tras cada cambio.
Para aislar un fallo, usar `npm test -- -t "She works here. I have worked"`.
Agregar ejemplos al bloque de casos en GRAMMAR.md. Vitest lee ese bloque directamente.
Los fallos permanecen visibles y el comando devuelve un código de error hasta resolverlos.

## Tarea 06

Se agregaron 26 casos en GRAMMAR.md. Cubren posesivos, contracciones, pasivas,
marcas temporales y preguntas con sujetos compuestos. Se mantienen los límites
del diccionario y del análisis por nodo. Queda pendiente validar en páginas reales.

## Tarea 05.5

Ejecutar `npm run build` y recargar la extensión desde `dist`. El enlace
**Open Playground** abre una pestaña local. La demo usa los diez tiempos sin
modificar las preferencias. Las [pruebas](tests/playground.test.tsx) verifican
los ejemplos de la guía y la interacción con el editor. Se conserva `test.html`
para pruebas manuales. La publicación web queda para una etapa posterior.

## Tarea 05

El [motor](src/content/grammar/index.ts) recorre los tokens en orden y consume
grupos completos antes de aplicar filtros. El resaltador admite varios segmentos
por pregunta y conserva el texto en el caso de duplicación de la primera ejecución.
Se retiraron las prioridades del flujo activo. Los detectores anteriores quedan
desconectados. Al leer las preferencias se corrige el espacio de Past Perfect.

Pasaron 251 pruebas de aceptación, 42 de lenguaje y 13 del motor. La compilación
de producción pasó. Pendiente validar en Chrome. El conteo provisional de la
primera interpretación se reemplazó en la tarea 09.

## Tareas 03 y 04

Ejecutar `npm test -- tests/language.test.ts` para comprobar los dos módulos.
Pasaron las 42 pruebas nuevas. La suite inicial mantuvo sus 121 aciertos y 130 fallos.

Para la tarea 05, usar `tokenize(text)` y conservar los índices UTF-16
`[start, end)` del texto original. Consultar `lookupVerb(token.normalized)` para
obtener todas las combinaciones de lema y forma, y `auxiliaryCandidates(token.text)`
para las contracciones. En «won’t» la negación permanece en el token original.
En «Alex’s» el contexto debe distinguir una forma posesiva de is o has.
Una lista vacía indica que el diccionario local desconoce la palabra.
El motor nuevo utiliza el diccionario en lugar de verbUtils.ts.

## Primera ejecución con Vitest y jsdom

| Comprobación | Pasan | Fallan |
|---|---:|---:|
| Clasificación y recuento visibles | 29 | 52 |
| Posiciones y texto resaltado | 7 | 74 |
| Texto original al resaltar y limpiar | 80 | 1 |
| Filtros | 4 | 3 |
| Cobertura de diez etiquetas en el documento | 1 | 0 |
| Total | 121 | 130 |

Las primeras tres filas evalúan los mismos 81 ejemplos. Los casos sin detecciones
esperadas también cuentan. Se usa el resaltador real sobre un DOM simulado, sin
abrir Chrome. Los resultados incluyen el efecto de la resolución de solapamientos.

**Defecto reproducido.** En «She works here. I have worked here.» el resaltador
duplica texto. Conviene adelantar la corrección del orden de lectura de la tarea
07 antes de probar el motor nuevo en páginas reales. Mantener este caso como
prueba de regresión.
