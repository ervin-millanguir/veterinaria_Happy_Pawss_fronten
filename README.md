# Happy Paws - Frontend

Plataforma de gestion veterinaria desarrollada con React, Vite y Axios, integrada con dos microservicios Spring Boot y bases PostgreSQL independientes en Amazon RDS.

## Funcionalidades

- Autenticacion JWT y revalidacion de sesiones.
- Administracion de usuarios y control por roles.
- Catalogo de productos y servicios.
- Solicitud y reagendamiento de citas.
- Fichas e historial clinico de mascotas.
- Avisos de vacunacion y reportes.
- Mapa interactivo Leaflet con ubicacion referencial.

## Tecnologias

React, Vite, Axios, Bootstrap, Leaflet, Spring Boot, Java 21, PostgreSQL, Docker, AWS EC2, Amazon RDS y Nginx.

## Enlaces

- Aplicacion: https://35.175.2.192/
- Backend: https://github.com/ervin-millanguir/veterinaria_Happy_Pawss_backend
- Swagger principal: https://35.175.2.192/api/docs/
- Swagger clinico: https://35.175.2.192/api/v1/clinica/docs/

## Instalacion local

    npm ci
    npm run dev

## Pruebas y compilacion

    npm test
    npm run build

## Resultados

- React: 46 pruebas aprobadas.
- Spring Boot principal: 41 pruebas aprobadas.
- Microservicio clinico: 21 pruebas aprobadas.
- Express: 35 pruebas aprobadas.
- Total: 143 pruebas aprobadas.

## Proyecto academico

Duoc UC - DSY1104 - Desarrollo Fullstack II - EP3.

Integrantes:

- Camilo Alegria Vargas.
- Ervin Millanguir Ojeda.


## Renovacion visual

- Modo claro y oscuro con persistencia de preferencia.
- Diseno renovado de inicio, login y registro.
- Panel administrativo con estadisticas reales.
- Fichas clinicas e historial renovados.
- Fotografias optimizadas en formato WebP.
- Atomic Design y Page Object Model en pruebas.
- Sin modificaciones al backend.
