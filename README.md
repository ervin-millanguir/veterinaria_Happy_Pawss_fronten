# Happy Paws

Aplicación web para una veterinaria y tienda de productos para mascotas.

## Integrantes

- Camilo Alegria
- Ervin Millanguir

## Tecnologías

- React
- Vite
- React Router
- Bootstrap
- Vitest
- React Testing Library

## Requisitos

- Node.js y npm instalados.

## Instalación y ejecución

Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

La aplicación estará disponible en la dirección que muestre Vite, normalmente
`http://localhost:5173`.

## Comandos disponibles

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm test
npm run test:run
npm run test:coverage
npm run test:cov
```

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: genera la versión de producción.
- `npm run preview`: sirve localmente la compilación de producción.
- `npm run lint`: revisa problemas de estilo y código.
- `npm test` y `npm run test:run`: ejecutan las pruebas unitarias en modo único.
- `npm run test:coverage` y `npm run test:cov`: ejecutan las pruebas y generan el informe HTML en
  `coverage/index.html`.

Antes de abrir un Pull Request, ejecuta `npm run test:run` para comprobar que
la suite completa pase.

## Funcionalidades

### Catálogo de productos

- Listado de productos veterinarios.
- El catálogo público es de consulta; la gestión CRUD está disponible solo en
  `/admin/productos`.
- Emojis visuales según la categoría del producto.
- Crear, editar y eliminar productos desde el panel administrativo.
- Confirmación visual antes de agregar, guardar cambios o eliminar.
- Persistencia de datos en `localStorage`.
- Categorías veterinarias mediante selector.
- Búsqueda por nombre, principio activo y especie.
- Filtro por categoría.
- Vista de detalle para cada producto.

### Servicios

- Listado de servicios veterinarios.
- Emojis visuales según la categoría del servicio.
- Filtro por categoría.
- Página de categorías.
- Vista de detalle para cada servicio.
- Solicitud de citas con validación, resultado y resumen.
- Consulta de mis citas.
- Panel protegido para administrar servicios y estados de citas.

### Página de inicio

- Sección de productos destacados obtenida desde `ProductosContext`.
- La sección muestra tres productos del catálogo y enlaza al detalle y al
  catálogo completo.

### Registro y navegación

- Formulario de registro con validaciones y persistencia local.
- Validaciones aisladas en funciones puras para campos obligatorios, correo,
  contraseña y confirmación.
- Inicio de sesión con mensajes de error visibles.
- Sesión persistente mientras exista una cuenta autenticada.
- Protección de la ruta administrativa y cierre de sesión.
- Navegación entre inicio, servicios, categorías, productos y registro.

## Rutas principales

- `/`: inicio de sesión.
- `/registro`: registro de cliente.
- `/inicio`: página de inicio.
- `/servicios`: catálogo de servicios y filtro por categoría.
- `/servicios/:id`: detalle de un servicio.
- `/cita`: redirección compatible al formulario de solicitud.
- `/solicitar-cita`: formulario para solicitar una cita.
- `/cita-resultado`: resultado y resumen de la solicitud.
- `/mis-citas`: citas guardadas en el navegador.
- `/categorias`: categorías de servicios.
- `/productos`: catálogo público, búsqueda, filtros y detalles.
- `/categoria/:nombre`: catálogo filtrado por una categoría.
- `/buscar/:texto`: resultados del catálogo según un texto.
- `/productos/:id`: detalle de un producto.
- `/login`: inicio de sesión.
- `/admin`: dashboard administrativo protegido, con resumen y accesos a los
  módulos.
- `/admin/productos`: CRUD protegido de productos.
- `/admin/servicios`: CRUD administrativo de servicios.
- `/admin/citas`: gestión administrativa de estados de citas.

## Pruebas

La suite contiene 23 pruebas y cubre componentes atómicos, componentes
moleculares, autenticación local, validaciones y las operaciones del servicio
CRUD de productos.

```bash
npm test
npm run test:coverage
```

El informe de cobertura se genera en la carpeta `coverage/`. Esta carpeta es
un resultado generado y está excluida de Git.

## Estructura principal

src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── context/
├── data/
│   └── productos.json
├── pages/
├── services/
│   ├── authService.js
│   ├── citaService.js
│   ├── productoService.js
│   └── servicioService.js
├── test/
├── utils/
├── App.jsx
├── index.css
└── main.jsx

## Material complementario

- [ERS versión 2](./ERS_VERSION_2.md)
- [Documento de cobertura del testing](./COBERTURA_TESTING.md)
- [Bitácora de desarrollo](./BITACORA.md)

Documentos del semestre:

<https://drive.google.com/drive/folders/1sBZz8nqT04jvfUIeWwUNZRod3w3K-RjQ?usp=sharing>

## tabla cobertura

 % Coverage report from v8
----------------------|---------|----------|---------|---------|-------------------
File                  | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------------------|---------|----------|---------|---------|-------------------
All files             |    97.5 |    77.89 |   96.36 |   97.32 |                   
 components/atoms     |     100 |      100 |     100 |     100 |                   
  CampoTexto.jsx      |     100 |      100 |     100 |     100 |                   
  EtiquetaEspecie.jsx |     100 |      100 |     100 |     100 |                   
 components/molecules |     100 |    68.42 |     100 |     100 |                   
  CampoFormulario.jsx |     100 |      100 |     100 |     100 |                   
  TarjetaServicio.jsx |     100 |    57.14 |     100 |     100 | 8-13,28-57        
 data                 |     100 |      100 |     100 |     100 |                   
  productos.json      |     100 |      100 |     100 |     100 |                   
 services             |   97.87 |       75 |   95.12 |   97.67 |                   
  authService.js      |     100 |      100 |     100 |     100 |                   
  citaService.js      |     100 |    64.28 |     100 |     100 | 31-46             
  productoService.js  |     100 |      100 |     100 |     100 |                   
  servicioService.js  |    91.3 |       50 |   83.33 |    90.9 | 26-29             
 utils                |   94.44 |    83.33 |     100 |   94.44 |                   
  adaptarCatalogo.js  |    87.5 |       70 |     100 |    87.5 | 8                 
  iconosCatalogo.js   |     100 |       75 |     100 |     100 | 28                
  validaciones.js     |     100 |      100 |     100 |     100 |                   
----------------------|---------|----------|---------|---------|-------------------

---

## EP3: JWT, rutas y administración de usuarios

Se incorporó una integración React ↔ API Node/Express de Happy Paws. Ver [`INTEGRACION_EP3.md`](INTEGRACION_EP3.md) para instalarla y conocer las limitaciones actuales (citas y catálogo no conectados íntegramente a la base).


## Guía 20 — Integración React, Axios y AWS

- Integración real con Express y Amazon RDS.
- Autenticación JWT y control de acceso por roles.
- Productos, servicios y citas mediante API REST v1.
- Revalidación de sesiones.
- Corrección del registro de clientes.
- 34 pruebas automatizadas aprobadas.
- 9 comprobaciones funcionales exitosas.
- Despliegue mediante Nginx en AWS EC2.

### Documentación y evidencias

- [Documento de integración](docs/guia20-integracion-aws.md)
- [Evidencias visuales](evidencias/guia20/)
- [Pruebas frontend](evidencias/guia20/pruebas-frontend.txt)
- [Configuración Nginx](deploy/nginx-happy-paws.conf)


## Despliegue final EP3 - Happy Paws

- Frontend: https://35.175.2.192/
- Swagger: https://35.175.2.192/api/docs/
- API REST: https://35.175.2.192/api/v1
- Health: https://35.175.2.192/api/v1/health

### Repositorios

- Backend: https://github.com/ervin-millanguir/veterinaria_Happy_Pawss_backend
- Frontend: https://github.com/ervin-millanguir/veterinaria_Happy_Pawss_fronten

### Arquitectura

- React y Axios.
- Java 21 y Spring Boot 4.1.3.
- Spring Security, JWT y BCrypt.
- Amazon RDS PostgreSQL.
- AWS EC2, Nginx, HTTPS y Elastic IP.
- Node.js y Express como backend de respaldo.
- AWS Lambda con autenticacion IAM.

### Pruebas automatizadas

- Express: 35 pruebas aprobadas.
- React: 34 pruebas aprobadas.
- Spring Boot: 5 pruebas Java y 35 pruebas REST aprobadas.

Total acumulado durante el desarrollo: 109 pruebas aprobadas.

## Mejoras de cierre EP3

- Espera de revalidacion JWT antes de mostrar rutas protegidas.
- Catalogo accesible mediante autenticacion.
- Reprogramacion de citas para personal autorizado.
- 38 pruebas automatizadas aprobadas.
- 12 archivos de pruebas ejecutados correctamente.
- Compilacion de produccion Vite exitosa.
- Integracion con Spring Boot mediante HTTPS.

## Modulo clinico y ubicacion

- Registro y edicion de fichas de mascotas.
- Historial de consultas y vacunacion.
- Avisos de vacunacion y reportes administrativos.
- Privacidad de fichas segun el usuario autenticado.
- Mapa interactivo Leaflet con ubicacion referencial.
- Integracion REST con dos microservicios Spring Boot.
- 41 pruebas React aprobadas.
- Aplicacion: https://35.175.2.192/
