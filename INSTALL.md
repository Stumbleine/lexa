# Evaluación local de Lexa 0.1.1

**Autor** — Cristhian Mercado Cespedes · [Código y licencia](https://github.com/Stumbleine/lexa)

Para una primera demostración, verificar y abrir Lexa-0.1.1-Playground.html en un navegador de escritorio. Es autónomo y no requiere permisos sobre otras páginas. El motor incluye ejemplos y un editor de texto. Usar material ficticio.

## Comprobar la entrega

Obtener SHA256SUMS.txt por un canal de confianza distinto del usado para el paquete. En PowerShell, desde la carpeta de descarga, ejecutar:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Lexa-0.1.1-extension.zip
Get-FileHash -Algorithm SHA256 -LiteralPath .\Lexa-0.1.1-source.zip
Get-FileHash -Algorithm SHA256 -LiteralPath .\Lexa-0.1.1-Playground.html
```

Comparar los 64 caracteres de cada resultado con su fila correspondiente. Ante una diferencia, detenerse. Un atacante que pueda sustituir el ZIP y las sumas podría alterar ambos. Estos paquetes no llevan firma digital. REVISION.txt identifica el commit para revisión independiente.

## Solo para evaluación técnica

1. Revisar permisos, política de privacidad y fuentes. Si el instituto lo autoriza, usar un perfil de Chrome separado sin cuentas personales.
2. Descomprimir el ZIP de extensión en una carpeta exclusiva. En chrome://extensions activar el modo desarrollador y elegir **Cargar descomprimida** en la carpeta con manifest.json.
3. Abrir una lectura pública. Pulsar Lexa y activar el interruptor. Elegir tiempos, consultar los resaltados y verificar los recuentos. Probar una segunda pestaña, que debe permanecer sin análisis hasta activarla.
4. Para retirar el piloto, elegir **Quitar** en chrome://extensions, recargar las páginas y desactivar el modo desarrollador si se habilitó solo para la prueba. Las actualizaciones de este ZIP son manuales.

No pedir al alumnado que active el modo desarrollador. Para un despliegue general, coordinar con TI y revisar las [vías de distribución admitidas por Chrome](https://developer.chrome.com/docs/extensions/how-to/distribute).
