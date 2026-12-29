# Seguridad · Lexa

La versión 0.1.0 es candidata para evaluación técnica. No tiene certificación externa ni revisión de una tienda. Evaluar en un perfil separado y con contenido público de prueba.

## Reportar un problema

Usá la opción de reporte privado en [Security](https://github.com/Stumbleine/lexa/security) si está disponible. Si no aparece, solicitá un canal privado al mantenedor mediante un issue sin detalles sensibles. Incluí versión, navegador, impacto y una reproducción mínima con texto ficticio. Nunca adjuntes credenciales o datos de estudiantes.

## Revisión de una versión

1. Confirmar el origen y la revisión Git. Comparar las sumas por un canal independiente según [INSTALL.md](INSTALL.md).
2. Revisar permisos y diferencias respecto de la versión previa. Ejecutar npm ci, npm audit, npm test y npm run build en un entorno aislado.
3. Verificar en un perfil de prueba el acceso por página, la ausencia de tráfico atribuible a Lexa, el funcionamiento en fondos claros y oscuros y la exclusión de formularios.
4. Probar desactivación, recarga y desinstalación. Si aparece comportamiento inesperado, desactivar y retirar la versión hasta revisar el incidente.

Las páginas pueden observar cambios en su DOM. La política de seguridad de las páginas de extensión no controla el sitio visitado. Los informes de npm se limitan a avisos conocidos. La suma SHA-256 no firma el paquete ni identifica al autor.
