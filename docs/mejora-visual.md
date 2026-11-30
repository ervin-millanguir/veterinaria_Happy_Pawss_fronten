# Mejora visual Happy Paws

La presentación reutiliza los proveedores de autenticación y productos, `useListaRemota`, los formularios, las etiquetas de estado, las tarjetas de catálogo y los servicios REST existentes. El módulo clínico centraliza las llamadas que ya realizaba mediante Axios en `clinicaService.js`, sin cambiar sus rutas ni los cuerpos de solicitud. No se modifican las rutas protegidas, los roles ni el backend.

- `TemaProvider`: preferencia claro/oscuro persistente en `happyPawsTema`; no modifica las claves JWT.
- `SelectorTema`: accesible antes de iniciar sesión y en la navegación autenticada.
- `PlantillaAcceso` y `GaleriaMascotas`: identidad visual compartida; fotografías originales decorativas en WebP. No representan fichas reales ni se almacenan en la base clínica.
- Inicio: servicios, productos y, para el dueño, citas y avisos reales.
- Administración: indicadores y distribución de citas calculados con las respuestas de API; los errores no se presentan como ceros.
- Clínica: tarjetas, historial cronológico según el orden devuelto por API y avisos; mantiene formularios y permisos.
- Pruebas: `AccesoPage` encapsula interacciones de acceso (Page Object Model); cinco casos adicionales de Vitest. No son pruebas E2E en navegador real.

No se añaden recuperación de contraseña, carga de fotos de pacientes, pagos, recordatorios externos ni datos clínicos que el modelo actual no almacena. Tampoco se agrega ninguna dependencia.

## Verificación antes de publicar

Ejecutar `npm test` y `npm run build` con el entorno Node del servidor. Verificar login/registro, persistencia de tema y sesión, menú por rol, CRUD, ficha clínica, mapa y navegación a 360/768/1280 px en ambos temas. Usar una rama aislada; no publicar si falla una prueba. Los archivos `dist/assets/` generados incluyen las imágenes WebP.
