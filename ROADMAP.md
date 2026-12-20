# Lexa · Plan de desarrollo

El objetivo es aprender inglés mientras se lee en la web. El análisis debe ser
local, gratuito y conservar el contenido de la página.

- [x] 01. Definir los diez tiempos y sus límites en [GRAMMAR.md](GRAMMAR.md).
- [x] 02. Ejecutar las [pruebas de aceptación](tests/grammar.test.ts) sobre la versión inicial.
- [x] 03. [Tokenizar](src/content/grammar/tokenizer.ts) sin perder posiciones. Probar contracciones, apóstrofos rectos y curvos, espacios y puntuación.
- [x] 04. Unificar el [diccionario de formas verbales](src/shared/verbDictionary.ts). Conservar varias lecturas de read y cut.
- [ ] 05. Reconocer grupos completos en afirmaciones, negaciones y preguntas. Cubrir perfectos continuos, perfectos, presente continuo, futuro con will y simples.
- [ ] 06. Excluir fragmentos y conservar ambigüedades legítimas sin prioridades numéricas. Añadir pruebas unitarias del motor.
- [ ] 07. Renderizar en orden de lectura. Verificar que resaltar y limpiar no duplique texto. Probar etiquetas HTML intermedias.
- [ ] 08. Mostrar un tooltip por grupo con las lecturas válidas, fórmula, uso general y ejemplo.
- [ ] 09. Aplicar filtros después de clasificar, contar cada grupo una vez y corregir el espacio final del identificador de Past Perfect en el popup.
- [ ] 10. Verificar en Chrome con páginas reales, contenido dinámico y textos largos. Medir tiempos y revisar falsos positivos.

## Cómo comprobar el avance

Con Node 24, ejecutar `npm ci` al instalar y `npm test` tras cada cambio.
Para aislar un fallo, usar `npm test -- -t "She works here. I have worked"`.
Agregar ejemplos al bloque de casos en GRAMMAR.md. Vitest lee ese bloque directamente.
Los fallos permanecen visibles y el comando devuelve un código de error hasta resolverlos.

## Tareas 03 y 04

Ejecutar `npm test -- tests/language.test.ts` para comprobar los dos módulos.
Pasaron las 42 pruebas nuevas. La suite inicial mantuvo sus 121 aciertos y 130 fallos.

Para la tarea 05, usar `tokenize(text)` y conservar los índices UTF-16
`[start, end)` del texto original. Consultar `lookupVerb(token.normalized)` para
obtener todas las combinaciones de lema y forma, y `auxiliaryCandidates(token.text)`
para las contracciones. En «won’t» la negación permanece en el token original.
En «Alex’s» el contexto debe distinguir una forma posesiva de is o has.
Una lista vacía indica que el diccionario local desconoce la palabra.
Los detectores actuales aún usan verbUtils.ts. Migrarlos al integrar el motor.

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
