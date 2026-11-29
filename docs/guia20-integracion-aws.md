# Guía 20 — Integración React, Axios y AWS

## Implementación

React y Bootstrap conservan la interfaz existente. Axios consume la API REST `/api/v1` de Express. Los productos, servicios, usuarios y citas se consultan o modifican en PostgreSQL mediante el backend; el catálogo ya no depende exclusivamente de datos locales. Las sesiones utilizan JWT y control de acceso por roles. Se corrigió el envío asíncrono del formulario de registro.

## Migración del catálogo

Se amplió la estructura de las tablas existentes para almacenar metadatos de productos y servicios, y se cargó el catálogo original con scripts SQL. Se conservó el producto y el servicio preexistentes. El dashboard mostró 23 productos y 32 servicios. Se localizó un respaldo previo de RDS; no se ha comprobado una restauración completa.

## Despliegue

- React compilado con `npm run build`, publicado en `/var/www/happy-paws-ep3`.
- Nginx 1.24.0 escucha en `127.0.0.1:5173` y redirige `/api/` a Express en `127.0.0.1:3001`.
- Nginx activo y habilitado mediante systemd. Express EP3 mantiene su servicio independiente.
- Acceso privado desde Windows por túnel SSH: `ssh -N -o ExitOnForwardFailure=yes -L 15173:127.0.0.1:5173 lab-springboot`.
- Navegación: `http://127.0.0.1:15173/`. No es un sitio público; no requiere abrir el puerto 5173 en el grupo de seguridad.
- Autorizar explícitamente los orígenes de desarrollo utilizados en `CORS_ORIGINS`, incluyendo `http://127.0.0.1:15173`; no desactivar CORS ni publicar `.env`.

## Validaciones realizadas

35 pruebas de backend y 34 de frontend aprobadas. Las 34 pruebas de frontend también pasaron después de corregir el formulario de registro. La compilación final fue exitosa. Las pruebas del backend utilizan una base local aislada; las pruebas funcionales visuales utilizan el backend desplegado con RDS.

Se comprobó el login del administrador, el catálogo y las categorías, la creación de un recepcionista, el registro y login de cliente, la solicitud de una cita, su consulta desde administración, la confirmación por el recepcionista y la actualización del estado en la cuenta del cliente. El recepcionista recibió acceso denegado al intentar entrar a administración de usuarios.

La verificación HTTP posterior al reinicio de Nginx devolvió 200 con encabezado `Server: nginx/1.24.0 (Ubuntu)`. El proxy devolvió `{"status":"ok","servicio":"happy-paws"}` en `/api/v1/health`.

## Evidencias y alcance

- [Capturas de integración](../evidencias/guia20/README.md).
- [Verificación Nginx](../evidencias/guia20/despliegue-nginx.txt).

Las capturas de integración corresponden a Vite antes de sustituirlo por Nginx. La evidencia HTTP acredita el despliegue estático y su proxy, no una nueva ejecución de todas las pruebas visuales. Queda por contrastar el cumplimiento integral de la rúbrica EP3 y verificar Lambda después de la ampliación del catálogo.
