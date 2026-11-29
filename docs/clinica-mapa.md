# Fichas y ubicación

Instalar Leaflet con `npm install --save-exact leaflet@1.9.4` (actualiza package.json y package-lock.json). El mapa usa teselas OpenStreetMap y un enlace de indicaciones de Google Maps. Variables Vite opcionales: `VITE_CLINIC_ADDRESS`, `VITE_CLINIC_LAT`, `VITE_CLINIC_LNG`. Sin las tres variables, muestra una referencia de Rancagua explícitamente no confirmada. No se solicita la ubicación del navegador automáticamente.

La ruta protegida `/clinica` usa `/api/v1/clinica` por Axios. El administrador elige dueños activos; recepción selecciona dueños con citas registradas. Los dueños sólo pueden ver fichas e historial propios; los permisos se verifican en el servidor. Los avisos de vacunación se muestran en la pantalla, no por correo. El administrador puede consultar atenciones por período. El mapa se encuentra en `/ubicacion`.
