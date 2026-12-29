# Lexa 0.1.0 · Privacidad

**Responsable del proyecto** — Cristhian Mercado Cespedes, [Stumbleine/lexa](https://github.com/Stumbleine/lexa).

La extensión analiza texto del documento principal cuando activás Lexa en esa página. El motor se ejecuta en el navegador. Lexa no envía el contenido a un servicio de análisis, no incorpora telemetría ni crea un historial de páginas. No requiere cuenta.

El análisis recorre nodos de texto, incluidos algunos que podrían estar fuera de la vista. Omite formularios, controles habituales, áreas editables y elementos marcados como ocultos. No garantiza detectar toda información sensible. Evitá páginas médicas, bancarias, evaluaciones y documentos privados. El sitio puede observar cambios en su propio HTML y los resaltados.

Los filtros se guardan en chrome.storage.local. La activación y los recuentos se mantienen en memoria en el documento analizado. Clear highlights retira las marcas y conserva los recuentos. Apagar Lexa borra el resultado activo. Recargar la página descarta el análisis y desinstalar la extensión elimina los ajustes locales. Esta versión no lee las preferencias sincronizadas de versiones previas.

El Playground procesa únicamente el texto del editor y los ejemplos. Lexa no lo guarda. El navegador, otras extensiones o el sistema operativo pueden tener sus propias funciones de restauración, sincronización o accesibilidad.

Consultas generales mediante el [repositorio](https://github.com/Stumbleine/lexa). Para problemas de seguridad consultar [SECURITY.md](SECURITY.md). No incluyas datos de estudiantes.
