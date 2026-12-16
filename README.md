# Happy Paws — Frontend


> **Incremento de categorías EFT:** [funciones, migración y pruebas](docs/EFT_CATEGORIAS.md). Aplicar coordinadamente la migración y la nueva API antes del frontend.
> **EFT — mejoras en revisión:** vistas públicas, Contacto persistente y mascotas/citas. [Cambios, pruebas y aplicación](docs/EFT_PUBLICO_CONTACTO.md). Validado en aislamiento; no desplegado en AWS.


**Plataforma web de gestión veterinaria y bienestar animal**

Happy Paws facilita la atención veterinaria mediante una interfaz web que permite consultar productos y servicios, solicitar citas, administrar usuarios y gestionar fichas clínicas de mascotas. La aplicación integra autenticación, permisos por roles, historial clínico y avisos de vacunación en una experiencia adaptable a distintos dispositivos, con modo claro y oscuro.

Proyecto académico de **Desarrollo Fullstack II (DSY1104) — Evaluación Parcial 3, Duoc UC**.

## Accesos al proyecto

| Recurso | Enlace |
|---|---|
| Aplicación web | [Happy Paws](https://35.175.2.192/) |
| Repositorio frontend | [GitHub](https://github.com/ervin-millanguir/veterinaria_Happy_Pawss_fronten) |
| Repositorio backend | [GitHub](https://github.com/ervin-millanguir/veterinaria_Happy_Pawss_backend) |
| Documentación del proyecto | [Carpeta de documentación EFT](https://drive.google.com/drive/folders/1F04742ksd05mc7eRSMadX8Zix05sFCn0) |
| Video de presentación EFT | [Ver presentación](https://drive.google.com/file/d/1SwqBxwL2IRp8UiClR2ZWK2Ylr_u-DQ1Y/view) |
| Swagger principal | [API de usuarios, catálogo y citas](https://35.175.2.192/api/docs/) |
| Swagger clínico | [API de fichas, consultas, vacunas y reportes](https://35.175.2.192/api/v1/clinica/docs/) |
| Health principal | [Estado del servicio](https://35.175.2.192/api/v1/health) |
| Health clínico | [Estado del servicio clínico](https://35.175.2.192/api/v1/clinica/health) |

## Funcionalidades implementadas

### Autenticación y cuenta de usuario

- Registro público de dueños de mascotas, con validación de los datos y confirmación de contraseña.
- Inicio y cierre de sesión mediante JWT, con manejo de credenciales incorrectas y sesiones expiradas.
- Persistencia de sesión al recargar y revalidación periódica contra `/api/v1/auth/me`.
- Espera de la validación antes de mostrar vistas protegidas; bloqueo de cuentas desactivadas y actualización de permisos.
- Navegación y acceso a módulos según el rol del usuario.
- Consulta y actualización de nombre, apellido y correo desde Mi cuenta.

### Inicio y navegación

- Página de inicio personalizada, con fotografías de mascotas, servicios y productos destacados provenientes de la API.
- Accesos rápidos a las funcionalidades disponibles según el perfil.
- Visualización de citas y avisos de vacunación del dueño de mascota.
- Menú adaptable, categorías, navegación entre módulos y página para rutas no encontradas.

### Catálogo de productos

- Catálogo público conectado a PostgreSQL mediante API REST; cambios reservados al administrador.
- Consulta de productos, precios, existencias, categorías y detalles disponibles.
- Búsqueda por nombre, principio activo o especie; filtro por categoría.
- Iconografía representativa de los productos.
- Creación, edición y eliminación desde el panel administrativo, con confirmaciones y mensajes de error.

### Servicios veterinarios

- Consulta de servicios y categorías, con filtros y vistas de detalle.
- Visualización de datos como descripción, precio, especie y duración cuando están disponibles.
- Administración de servicios mediante operaciones CRUD reservadas al administrador.
- Acceso a la solicitud de atención desde el catálogo para el dueño de mascota.

### Gestión de citas

- Registro propio de mascotas desde Mis mascotas, sin permisos para escribir datos clínicos.
- Solicitud de cita seleccionando una mascota registrada, servicio, motivo, fecha y hora.
- Resumen de la solicitud y consulta de citas propias desde Mis citas.
- Administración y recepción pueden consultar citas, gestionar estados y reagendar las pendientes o confirmadas.
- Estados de cita: pendiente, confirmada, atendida y cancelada.
- Validación de fechas y prevención de conflictos de horarios por el backend.
- Visualización de errores, confirmaciones y estados de carga.

### Gestión clínica y vacunación

- Registro y edición de fichas de mascotas por personal autorizado.
- Asociación de la ficha con su propietario; registro de nombre, especie y raza.
- Registro de consultas clínicas, diagnóstico, medicamentos, vacunas y fecha de próxima vacunación.
- Historial clínico organizado cronológicamente y avisos de vacunación próximos o vencidos.
- Privacidad de la información: los propietarios solo pueden consultar fichas e historial propios.
- Reportes administrativos de atenciones por rango de fechas.
- Comunicación con un microservicio Spring Boot clínico independiente, con su propia base de datos.

### Panel administrativo

- Menú lateral y accesos rápidos a usuarios, citas, productos, servicios y gestión clínica.
- Indicadores calculados con información real: usuarios activos, citas pendientes, mascotas registradas y avisos de vacunación.
- Distribución de citas por estado, listado de solicitudes recientes y próximos avisos.
- Administración de usuarios: creación, consulta, edición, asignación de roles y desactivación lógica.
- Estados de carga y errores explícitos, evitando presentar información no disponible como estadísticas reales.

### Ubicación de la clínica

- Mapa interactivo mediante Leaflet y OpenStreetMap, con controles de navegación y zoom.
- Enlace externo de indicaciones mediante Google Maps.
- Ubicación referencial en Rancagua, Región de O’Higgins, configurable para una dirección confirmada.

## Roles y permisos

| Funcionalidad | Administrador | Recepcionista | Dueño de mascota |
|---|:---:|:---:|:---:|
| Inicio, catálogo, ubicación y cuenta propia | Sí | Sí | Sí |
| Panel administrativo general | Sí | No | No |
| CRUD de usuarios y asignación de roles | Sí | No | No |
| CRUD de productos y servicios | Sí | No | No |
| Registrar mascotas propias (datos básicos) | No | No | Sí |
| Solicitar y consultar citas propias | No | No | Sí |
| Gestionar y reagendar citas | Sí | Sí | No |
| Registrar y editar fichas de mascotas | Sí | Sí* | No |
| Registrar consultas y vacunas | Sí | Sí | No |
| Consultar historial y avisos de vacunación | Sí | Sí | Solo propios |
| Reportes clínicos | Sí | No | No |

\* Recepción selecciona propietarios asociados a citas existentes. Las operaciones están sujetas a las validaciones del servidor. Ocultar opciones en React no sustituye la autorización del backend.

## Identidad visual y experiencia de usuario

La renovación visual conserva las funcionalidades existentes y mejora la presentación de inicio, login, registro, panel administrativo y fichas clínicas.

- Identidad visual Happy Paws en tonos verdes y fotografías originales de mascotas optimizadas en WebP, con encuadre adaptado a sus rostros y perfiles.
- Modo claro y oscuro seleccionable desde el acceso y la navegación autenticada.
- Preferencia de tema persistente mediante `localStorage` (`happyPawsTema`), independiente de los datos de autenticación.
- Formularios, tarjetas, tablas, botones y estados visuales coherentes entre módulos.
- Diseño responsive orientado a teléfonos, tabletas y computadores.
- Las fotografías decorativas no corresponden necesariamente a pacientes registrados.

## Tecnologías y arquitectura

| Capa | Tecnologías |
|---|---|
| Interfaz | React 19, Vite, JavaScript, React Router |
| Diseño | Bootstrap 5, CSS, WebP, Leaflet |
| Estado y reutilización | Context API, hooks, servicios y componentes compartidos |
| Comunicación | Axios, REST, JSON, JWT Bearer |
| Backend integrado | Java 21, Spring Boot, Spring Security, BCrypt |
| Persistencia del negocio | Amazon RDS PostgreSQL, bases separadas por servicio |
| Despliegue | AWS EC2, Nginx, HTTPS, Elastic IP y Docker para el módulo clínico |
| Testing | Vitest, React Testing Library, jsdom |

Flujo de comunicación:

    Navegador → React / Axios → Nginx (HTTPS)
                                 ├─ API principal → PostgreSQL principal
                                 └─ API clínica   → PostgreSQL clínico

El servicio clínico revalida la identidad mediante comunicación REST con el servicio principal. El frontend no accede directamente a PostgreSQL. Express y AWS Lambda se mantienen como implementaciones complementarias de las guías de aprendizaje.

### Organización y buenas prácticas

- Atomic Design: componentes organizados en átomos, moléculas, organismos y plantillas.
- Separación de responsabilidades entre vistas, componentes, contextos, servicios API y utilidades.
- Reutilización de formularios, validaciones y servicios bajo principios DRY, KISS y SRP.
- Page Object Model (POM) en las pruebas de acceso, mediante `AccesoPage`, para encapsular interacciones repetidas. Estas pruebas se ejecutan con Vitest, no constituyen una suite E2E de navegador real.

    src/
    ├── assets/mascotas/       Fotografías optimizadas
    ├── components/
    │   ├── atoms/
    │   ├── molecules/
    │   ├── organisms/
    │   └── templates/
    ├── context/               Autenticación, productos, tema y hooks
    ├── pages/                 Vistas y módulos del sistema
    ├── services/              Integración Axios y operaciones REST
    ├── test/pages/            Page Object de acceso
    ├── utils/                 Validaciones, roles e iconografía
    ├── App.jsx                Rutas y protección de vistas
    ├── index.css              Estilos globales y temas
    └── main.jsx               Punto de entrada

## Rutas principales

| Ruta | Función |
|---|---|
| `/`, `/inicio` | Inicio público y resumen privado según sesión |
| `/login` | Inicio de sesión y elección de tema |
| `/registro` | Registro de usuario |
| `/nosotros`, `/contacto` | Información del proyecto y formulario persistente |
| `/blog`, `/blog/:slug` | Dos artículos y sus detalles públicos |
| `/admin/contactos` | Mensajes recibidos, sólo administrador |
| `/servicios`, `/servicios/:id` | Servicios y detalle |
| `/categorias` | Categorías de servicios |
| `/productos`, `/productos/:id` | Catálogo y detalle de productos |
| `/categoria/:nombre`, `/buscar/:texto` | Filtros y búsqueda de productos |
| `/solicitar-cita`, `/cita-resultado` | Solicitud y resumen de cita |
| `/mis-mascotas` | Registrar y consultar mascotas propias |
| `/mis-citas` | Citas del propietario y acceso a comprobantes |
| `/mi-cuenta` | Perfil del usuario |
| `/clinica` | Fichas, historial, vacunas y reportes según rol |
| `/ubicacion` | Mapa e indicaciones |
| `/admin` | Panel administrativo |
| `/admin/usuarios` | Gestión de usuarios |
| `/admin/productos`, `/admin/servicios` | Gestión de catálogo |
| `/admin/citas` | Gestión de citas por personal autorizado |

Inicio, catálogo, detalles, categorías, mapa, Nosotros, Contacto y Blog son públicos. Las citas, mascotas, perfiles, fichas y administración requieren sesión y permisos. Las API verifican identidad, rol y titularidad.

## Instalación y ejecución local

Requisitos: Node.js 22 compatible con el proyecto, npm y acceso a los servicios backend.

```bash
npm ci
npm run dev
```

Vite indica la dirección local, normalmente `http://localhost:5173`. Para probar las operaciones reales, deben estar disponibles ambas API y configurado el proxy de `vite.config.js` o `VITE_API_URL` para el entorno correspondiente. En producción se usa `/api/v1` mediante Nginx y HTTPS. No es necesario configurar credenciales de PostgreSQL en React.

Variables opcionales del frontend:

| Variable | Propósito |
|---|---|
| `VITE_API_URL` | URL base de la API, por defecto `/api/v1` |
| `VITE_CLINIC_ADDRESS` | Dirección confirmada de la clínica |
| `VITE_CLINIC_LAT`, `VITE_CLINIC_LNG` | Coordenadas de la clínica |

Las variables `VITE_` son visibles para el navegador: no deben contener secretos.

### Comandos de desarrollo

| Comando | Función |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción (`dist/`) |
| `npm run preview` | Vista previa de la compilación |
| `npm run lint` | Análisis estático con Oxlint |
| `npm test` / `npm run test:run` | Suite automatizada Vitest |
| `npm run test:coverage` | Generación de informe de cobertura |

## Pruebas y resultados

La tabla siguiente conserva la evidencia histórica de EP3. Para las ejecuciones del incremento EFT y la cobertura actual, consultar [EFT público y Contacto](docs/EFT_PUBLICO_CONTACTO.md); no sumar ambas como una misma ejecución.

| Suite | Pruebas aprobadas registradas |
|---|---:|
| Frontend React / Vitest | 46 |
| Spring Boot principal — Java / Maven | 5 |
| Spring Boot principal — contrato REST | 36 |
| Microservicio clínico — contrato REST en Docker | 21 |
| Express — guías de aprendizaje | 35 |
| **Total acumulado del proyecto** | **143** |

El frontend registró 46 pruebas aprobadas en 14 archivos de pruebas y una compilación Vite exitosa. La suite incluye validaciones, componentes, servicios, autenticación, roles, módulo clínico y cinco casos adicionales de acceso y tema. Las 36 pruebas del servicio principal repetidas en Docker no se contabilizan dos veces. Los resultados se registraron antes del último ajuste exclusivamente visual de ubicación; no se atribuye una ejecución posterior no documentada ni un porcentaje de cobertura no actualizado.

## Documentación y evidencias

- [Integración React, Axios y AWS — Guía 20](docs/guia20-integracion-aws.md)
- [Correcciones de cierre EP3](CIERRE-EP3.md)
- [Módulo clínico y mapa](docs/clinica-mapa.md)
- [Renovación visual](docs/mejora-visual.md)
- [Configuración de referencia Nginx](deploy/nginx-happy-paws.conf)
- [Evidencias de pruebas de la renovación visual](evidencias/mejora-visual/pruebas-frontend.txt)
- [Evidencias del módulo clínico](evidencias/clinica/pruebas-frontend.txt)

La entrega académica incluye además los ZIP de ambos proyectos, ERS, documento de integración, manual de usuario, documentación API REST y enlaces de acceso.

## Alcance de la versión

La aplicación gestiona citas, catálogo y atención clínica; no realiza compras, pagos en línea, recuperación de contraseña, carga de fotografías clínicas ni envíos automáticos de correo o SMS. Los avisos de vacunación se consultan dentro del sistema. La dirección del mapa es referencial mientras no se confirme una sede. Las comprobaciones visuales, de accesibilidad y de carga completas requieren evidencia específica; el diseño adaptable y las pruebas automatizadas no sustituyen dichas verificaciones.

## Integrantes

- Camilo Alegría Vargas.
- Ervin Benjamín Millanguir Ojeda.

**Duoc UC — Ingeniería en Informática — Desarrollo Fullstack II — EP3**
