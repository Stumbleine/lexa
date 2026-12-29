# Lexa 0.1.1 · Permisos

| Permiso | Motivo | Límite de uso en Lexa |
|---|---|---|
| activeTab | Obtener acceso temporal al invocar la extensión | Solo se solicita el análisis al encender Lexa en esa pestaña. |
| scripting | Insertar el motor y los estilos locales | Solo en el documento principal de la pestaña activa. |
| storage | Recordar los tiempos seleccionados | Solo activeRules en almacenamiento local. |

El manifiesto no declara acceso permanente a sitios, historial, cookies o el permiso tabs. Abrir el popup consulta si existe un análisis en la pestaña. No inyecta el motor hasta activarlo.

La concesión temporal del navegador puede durar mientras se conserve el origen. Apagar Lexa elimina las marcas y deja inactivo el código ya cargado. Recargar descarta el script. Algunas páginas internas y protegidas no admiten extensiones.

Referencias de Chrome sobre [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab), [scripting](https://developer.chrome.com/docs/extensions/reference/api/scripting) y [storage](https://developer.chrome.com/docs/extensions/reference/api/storage).
