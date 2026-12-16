# Documento de cobertura del testing — incremento de categorías EFT

Fecha de ejecución: 16-12-2026 (America/Santiago). Base publicada: frontend `135f10fccd13ff968502eee385e3682eccee3c44`, más los cambios de categorías entregados junto a este documento. Validación realizada en aislamiento; no demuestra un despliegue posterior en AWS.

## Herramientas y comandos

React Testing Library y jsdom para componentes; Vitest con cobertura V8. Las versiones exactas se conservan en package-lock.json.

```bash
npm ci
npm test
npm run test:coverage -- --coverage.include='src/**/*.{js,jsx}'
npm run build
npm run lint
```

## Ejecución actual

**84 pruebas aprobadas en 22 archivos**, ninguna fallida. Se incluyen las 77 anteriores y siete pruebas nuevas de administración y selección de categorías. No sumar esta ejecución a las anteriores.

La cobertura incluye todos los archivos JS/JSX bajo `src`, también los no importados por las pruebas; se excluyen los archivos de tests y el soporte de `src/test`. Se incluyen páginas, servicios, componentes, contextos y utilidades. Las métricas no son el porcentaje de requisitos cumplidos ni un promedio de pruebas aprobadas.

| Métrica | Resultado |
|---|---:|
| Sentencias | 46,43 % (540/1163) |
| Ramas | 45,16 % (476/1054) |
| Funciones | 40,45 % (159/393) |
| Líneas | 52,41 % (423/807) |

El informe HTML se genera en `coverage/index.html`; `coverage/` es un artefacto regenerable y no se incorpora al código fuente. Para el video, ejecutar nuevamente el comando y mostrar su salida y el informe, conservando una captura fechada de la versión final.

## Casos incorporados

| Suite | Casos | Evidencia |
|---|---:|---|
| AdminCategorias.test.jsx | 5 | Crear y actualizar listado; renombrar sin cambiar tipo y refrescar productos; duplicado conserva formulario; eliminación confirmada rechazada conserva registro; eliminación exitosa actualiza listado. |
| SelectorCategoria.test.jsx | 2 | Lista solo categorías del tipo correspondiente y selecciona ID; error de consulta y reintento. |

Se conservan las suites de autenticación, permisos, contraseña visible, catálogo, formularios, mascotas, comprobantes, contactos y módulo clínico. Las pruebas de componentes usan API simulada; no se presentan como pruebas de base de datos.

## Integración real

El ejecutor `scripts/verify-mascotas-citas.py` del backend arranca dos servicios Spring y PostgreSQL efímero, aplica dos veces la migración y comprueba permisos, asociación, renombrado, duplicados, eliminación con 409 y persistencia. Con `--frontend` ejecuta Chromium a través de React/Axios; con `--contract` ejecuta contratos REST. Sus resultados finales se registran en `docs/EFT_CATEGORIAS.md`; no se suman a la cobertura de Vitest.

## Análisis y límites

Hay cobertura parcial del panel completo, Mi cuenta y los formularios de producto y servicio. No se ejecutan todas sus combinaciones mediante pruebas de componentes. Los flujos de navegador aportan evidencia funcional separada y no aumentan este porcentaje V8. Se debe ampliar especialmente la cobertura de acciones administrativas, validaciones y fallos de API.

Compilación frontend aprobada, con advertencia de bundle mayor de 500 kB. Lint aprobado sin errores y con once advertencias preexistentes. No se atribuye una nueva auditoría de dependencias ni pruebas en AWS a esta ejecución.

Este documento reemplaza como resultado actual la tabla antigua de 23 pruebas/99,03 % de líneas de una versión basada en localStorage. Esa cifra histórica no representa la integración actual con las API y PostgreSQL. La Guía 21 proporcionada no establece un umbral obligatorio del 80 % de cobertura.
