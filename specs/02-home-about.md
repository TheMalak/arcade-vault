# Spec 02: Nuevas Páginas (Home y About)

## Header
* **Estado:** Aprobada
* **Fecha:** 2026-08-05
* **Dependencias:** SPEC 01
* **Objetivo:** Añadir las nuevas páginas al portal Retro Arcade Vault basándose en las plantillas de `references/templates/home-about/`, ubicando la nueva Landing Page en `/`, moviendo la biblioteca a `/biblioteca`, y desactivando la sección "Acerca de" sin implementar bajo ninguna circunstancia el archivo `about.jsx`.

---

## 1. Alcance (Scope)

### Qué está DENTRO de este spec:
* **Nueva Landing Page (Home) en `/`:** Reemplazar el archivo `app/page.tsx` para implementar la pantalla principal definida en `references/templates/home-about/home.jsx`. Incluirá las siluetas flotantes animadas, la sección de características con iconos SVG pixelados, la sección de estadísticas de uso, el carrusel o listado de juegos disponibles actualizados, la actividad en vivo de las últimas puntuaciones, el top de jugadores del día y la tabla de precios del plan gratuito.
* **Migración del Catálogo (Biblioteca) a `/biblioteca`:** Crear `app/biblioteca/page.tsx` con la funcionalidad completa del buscador, filtros por categoría y grilla con efecto de inclinación 3D que antes residían en la raíz.
* **Componente de Navegación Nav Actualizado:** Modificar `app/components/Nav.tsx` para reflejar la nueva estructura:
  * "Inicio" apuntando a `/`.
  * "Biblioteca" apuntando a `/biblioteca`.
  * "Acerca de" deshabilitado (no clickeable / sin acción).
* **Validación con Playwright:** Scripts automatizados utilizando el MCP de Playwright para comprobar que las nuevas rutas carguen con estado HTTP 200, verificar que el diseño y textos concuerden con los templates y validar que la ruta `/about` o similar no esté implementada.

### Qué está FUERA de este spec:
* **Implementación de `about.jsx`:** El archivo `references/templates/home-about/about.jsx` y su correspondiente ruta `/about` o similar no deben crearse bajo ningún concepto.
* **Funcionalidad real de base de datos o correos para contacto:** Al no implementarse el formulario de contacto ni la página de about, estas integraciones quedan totalmente excluidas.

---

## 2. Modelo de Datos (Data Model)
Este spec no introduce nuevos modelos de datos en persistencia ni memoria; reutiliza el modelo de `Game` y `ScoreEntry` configurado en `app/data/index.ts`.

---

## 3. Plan de Implementación (Implementation Plan)

### Paso 1: Mover la biblioteca de juegos a la ruta /biblioteca
* Crear el archivo `app/biblioteca/page.tsx`.
* Trasladar el código actual de `app/page.tsx` (buscador, grilla de juegos, chips de categoría y lógica de selección) a esta nueva página de Next.js.

### Paso 2: Implementar la Nueva Landing Page (Home) en /
* Sobrescribir `app/page.tsx` con el diseño completo de `references/templates/home-about/home.jsx`.
* Traducir elementos de React clásicos a sintaxis Next.js, reemplazando el helper de `navigate` por `router.push`.
* Mapear las siluetas SVG animadas de `FloatingSilhouettes`.
* Integrar la grilla de juegos destacados cargando dinámicamente los primeros 6 elementos de `GAMES` desde `app/data/index.ts`.
* Portar los widgets de actividad en vivo y del top de jugadores.

### Paso 3: Actualizar el Nav Común
* Editar `app/components/Nav.tsx` para actualizar los enlaces.
* Asegurar que el enlace a "Acerca de" permanezca visible pero con comportamiento inactivo / deshabilitado (sin acción).

### Paso 4: Validar Visualmente con Playwright
* Crear y ejecutar pruebas automáticas con Playwright para inspeccionar visualmente la UI y la navegación.

---

## 4. Criterios de Aceptación (Acceptance Criteria)

- [x] La raíz `/` carga la nueva landing page estructurada según `home.jsx`.
- [x] La biblioteca de juegos está disponible en `/biblioteca` con toda su funcionalidad de búsqueda y filtros.
- [x] El menú de navegación incluye los enlaces a "Inicio" (`/`), "Biblioteca" (`/biblioteca`), "Salón de la Fama" (`/salon`) y un enlace inactivo para "Acerca de".
- [x] Bajo ninguna circunstancia existe o se renderiza la página `about.jsx` o ruta `/about`.
- [x] Playwright verifica que las interfaces carguen correctamente y se correspondan con el diseño original de las plantillas.

---

## 5. Decisiones Tomadas y Descartadas

* **Tomada: Enlace "Acerca de" inactivo.** Se mantiene en el Navbar como elemento estático inactivo para respetar la estructura visual solicitada por el usuario sin infringir la prohibición estricta de no programar el archivo `about.jsx`.
* **Descartada: Ruta `/about` vacía.** Se descartó crear una ruta `/about` vacía o dummy para no agregar archivos innecesarios al proyecto.

---

## 6. Riesgos Identificados

* **Compatibilidad de estilos:** Algunas animaciones de `styles.css` para las siluetas flotantes o elementos del home podrían requerir pequeños ajustes en Next.js. Se resolverá garantizando la correcta carga de `app/globals.css`.
