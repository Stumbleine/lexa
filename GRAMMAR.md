# Lexa · Especificación de lectura

Lexa identifica grupos verbales en inglés. Analiza los diez tiempos antes de aplicar
los filtros de visualización. Una construcción completa excluye las lecturas de sus
fragmentos, incluso si el usuario desactiva su tiempo. Dos verbos independientes
conservan sus propias etiquetas. Ante evidencia insuficiente se omite el resultado.

## Cómo leer los casos

Cada línea del bloque de casos es una prueba. A la izquierda de la barra vertical
figuran los identificadores esperados en orden de lectura. Los corchetes delimitan
el resaltado exacto. Una barra dentro de la etiqueta indica dos interpretaciones
en un único tooltip. El guion indica cero resultados. En preguntas, dos segmentos
con una sola etiqueta forman una unidad y cuentan una vez. Se excluye el sujeto,
se conservan auxiliares, negaciones y adverbios internos. El apóstrofo forma parte
del auxiliar contraído. Se respetan mayúsculas, espacios y puntuación originales.

## Formas de referencia

V es la forma base, V3 el participio pasado y V-ing la forma en -ing.
Los auxiliares admiten negación e inversión. En los simples se usa do/does/did
cuando corresponde. Be puede funcionar solo. Una contracción se interpreta con
el verbo siguiente. Una marca temporal explícita puede resolver una ambigüedad.

| Tiempo | Forma afirmativa |
|---|---|
| Present Simple | V, V-s o am/is/are |
| Past Simple | pasado regular o irregular, was/were |
| Present Continuous | am/is/are + V-ing |
| Future Will | will + V |
| Present Perfect | have/has + V3 |
| Past Perfect | had + V3 |
| Future Perfect | will + have + V3 |
| Present Perfect Continuous | have/has + been + V-ing |
| Past Perfect Continuous | had + been + V-ing |
| Future Perfect Continuous | will + have + been + V-ing |

## Casos ejecutables

```cases
present-simple | I [work] here.
present-simple | She [works] here.
present-simple | They [do not work] here.
present-simple | He [doesn't work] here.
present-simple | [Do] you [work] here?
present-simple | She['s] my sister.
present-simple | I [have] a car.
past-simple | She [worked] yesterday.
past-simple | They [went] home.
past-simple | I [did not go] home.
past-simple | He [didn't eat] lunch.
past-simple | [Did] she [go] home?
past-simple | He [was] tired.
present-continuous | She [is working] today.
present-continuous | I [am not sleeping].
present-continuous | They [aren't waiting].
present-continuous | [Are] you [reading] now?
present-continuous | She['s working] today.
present-continuous | We [are still waiting].
future-will | I [will work] tomorrow.
future-will | We [will not go].
future-will | He [won't come].
future-will | [Will] they [come] tomorrow?
future-will | I['ll go] home.
future-will | She [will probably win].
present-perfect | I [have worked] here.
present-perfect | She [has eaten] breakfast.
present-perfect | We [have not finished].
present-perfect | They [haven't arrived] yet.
present-perfect | [Have] you [seen] this movie?
present-perfect | I['ve finished] my homework.
present-perfect | She[’s eaten] lunch.
present-perfect | She [has never visited] London.
present-perfect | He [has been] ill.
past-perfect | They [had left] by noon.
past-perfect | I [had not finished].
past-perfect | He [hadn't eaten].
past-perfect | [Had] they [left] already?
past-perfect | She['d gone] home.
past-perfect | We [had already arrived].
future-perfect | I [will have worked] here for a year by June.
future-perfect | She [will not have arrived] by then.
future-perfect | They [won't have finished] by noon.
future-perfect | [Will] you [have eaten] by then?
future-perfect | We['ll have left] by noon.
future-perfect | He [will already have gone].
present-perfect-continuous | I [have been working] all day.
present-perfect-continuous | She [has not been sleeping] well.
present-perfect-continuous | We [haven't been waiting] long.
present-perfect-continuous | [Have] they [been studying] long?
present-perfect-continuous | He['s been running].
present-perfect-continuous | It [has been raining] for hours.
past-perfect-continuous | We [had been studying] all day.
past-perfect-continuous | He [had not been listening].
past-perfect-continuous | They [hadn't been working].
past-perfect-continuous | [Had] she [been sleeping] well?
past-perfect-continuous | I['d been waiting] for hours.
past-perfect-continuous | She [had only been working] for a week.
future-perfect-continuous | I [will have been working] here for five years by May.
future-perfect-continuous | He [will not have been waiting] long.
future-perfect-continuous | She [won't have been studying] for long.
future-perfect-continuous | [Will] you [have been working] for a year by June?
future-perfect-continuous | We['ll have been living] here for a year by July.
future-perfect-continuous | They [will have been traveling] for hours by then.
present-simple/past-simple | They [read] books.
present-simple/past-simple | We [cut] paper.
present-simple | Alex’s running shoes [are] blue.
present-simple | Maria's broken phone [is] here.
present-continuous | Alex[’s running] today.
present-perfect | Maria['s written] a letter.
present-perfect/present-simple | She['s gone].
present-perfect | She['s gone] to London.
present-continuous | The report [is being written].
present-continuous | [Are] the windows [being cleaned]?
future-will | The report [will be written] tomorrow.
- | The report was being written yesterday.
present-simple | The report [is written] in English.
past-simple | The windows [were broken] by the storm.
present-perfect | The report [has been written].
future-perfect | The work [will have been finished] by Friday.
present-perfect | [Have] the two new students [already arrived]?
present-perfect | [Has] Alex’s older brother [finished] yet?
past-simple | [Did] Alice and Bob [work] yesterday?
present-continuous | [Are] the people in the park [running]?
future-will | [Will] my older sister [visit] tomorrow?
past-simple | My brother and I [went] home.
present-simple | The children [play] outside.
past-simple | They [put] it there last night.
present-simple | They [cut] paper every morning.
- | Alex's running shoes.
- | A freshly painted door.
- | They might have been working.
past-simple | Yesterday they [read] books.
present-simple | They [read] books every day now.
present-simple,present-perfect-continuous | I [work] here and I [have been studying] English.
present-perfect,present-continuous | I [have finished] my homework and [am watching] TV.
present-simple,present-perfect | She [works] here. I [have worked] here.
past-simple,past-simple | She [went] home and [ate] dinner.
present-simple,present-simple | I [work] here. They [work] there.
- | A long walk in the park.
- | The broken window.
- | To work from home.
- | She was working yesterday.
- | I will be working tomorrow.
- | They can swim.
- | She has went home.
- | 12345!
```

Las formas continuas de pasado y futuro, modales distintos de will, infinitivos
aislados y fragmentos nominales quedan fuera de esta versión. Tampoco se rescata
un verbo simple dentro de una cadena mal formada. Los casos son una muestra de
aceptación, no una estimación de precisión sobre páginas reales.

## Decisiones de interpretación

En una pasiva se incluye el participio y se clasifica el tiempo del grupo completo.
«She’s gone» aislado admite «she has gone» y «she is gone». Un complemento de
destino favorece la lectura perfecta. En «Alex’s running shoes» el posesivo y el
modificador pertenecen al sustantivo. Las preguntas admiten sujetos de hasta
doce tokens entre auxiliar y predicado. Son heurísticas locales y pueden fallar
con nombres desconocidos, modificadores o cláusulas anidadas.
