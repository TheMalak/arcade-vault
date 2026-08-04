# Spec 01: Arcade Vault MVP Visual

## Header
* **Estado:** implementado
* **Fecha:** 2026-08-04
* **Dependencias:** Ninguna
* **Objetivo:** Implementar la versión inicial (MVP) visual de Arcade Vault en Next.js App Router (con Tailwind v4 y TypeScript) adaptando todas las pantallas estáticas definidas en `references/templates` de manera navegable y sin que los juegos sean funcionales.

---

## 1. Alcance (Scope)

### Qué está DENTRO de este spec:
* **Estructura de navegación en Next.js:** Implementación de rutas de Next.js App Router para separar de forma nativa las pantallas:
  * `/` (Biblioteca de juegos)
  * `/auth` (Formulario de login, registro e invitado)
  * `/detalle/[id]` (Detalle del juego seleccionado, con tabla lateral de mejores puntuaciones)
  * `/reproductor/[id]` (HUD de juego, pantalla CRT simulada con efectos y modal de fin de juego)
  * `/salon` (Salón de la Fama con podio visual de campeones y tabla por juego)
* **Estilado retro y adaptabilidad:** Migración e integración de los estilos visuales de `references/templates/styles.css` a `app/globals.css`, combinándolos con las clases de Tailwind v4 y manteniendo las fuentes retro de Google Fonts (`Press Start 2P`, `JetBrains Mono` y `Courier Prime`).
* **Compartición de estado en memoria:** Un contexto React simple (`app/context/AppContext.tsx`) para gestionar en memoria el estado del usuario logueado y el listado de nuevas puntuaciones simuladas mientras dure la sesión.
* **Interactividad en el reproductor:** La pantalla del reproductor tendrá un cronómetro simulado que incrementará la puntuación de forma automática con un intervalo de tiempo. Un botón de "FIN" permitirá terminar la partida, abrir el modal de ingreso de iniciales, y guardar la puntuación ficticia en el estado local de la sesión.
* **Navegación e interactividad en el Salón de la Fama:** Posibilidad de cambiar entre las pestañas de juegos para ver las puntuaciones simuladas. Si el usuario está logueado, se mostrará su mejor marca ficticia al final de la tabla.
* **Buscador y filtros en la biblioteca:** Funcionalidad para buscar juegos por título y filtrar por categorías ("TODOS", "ARCADE", "PUZZLE", "SHOOTER", "VERSUS").
* **Efectos de inclinación 3D (Tilt effect):** Tarjetas de juegos en la biblioteca con interactividad de movimiento tridimensional al pasar el mouse por encima (`onMouseMove`).

### Qué está FUERA de este spec:
* **Juegos funcionales:** Ningún minijuego real de arcade u otro formato interactivo será implementado en este spec. La zona de juego será una animación simulada (un fondo animado CRT simulado).
* **Persistencia persistente en servidor / base de datos:** No habrá base de datos, APIs externas, ni persistencia en base de datos real. Toda la persistencia es local en memoria de React (se borra al recargar la página).
* **Autenticación real:** No se validarán credenciales reales contra ningún backend de autenticación. Cualquier usuario y contraseña que cumpla con los requisitos mínimos de entrada simulará un login exitoso.

---

## 2. Modelo de Datos (Data Model)

Los datos del proyecto y sus tipos se almacenarán en la carpeta `app/data/` (creando `app/data/index.ts`) con los siguientes modelos de TypeScript y mock data portados de `data.jsx`:

### Interfaces
```typescript
export interface Game {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: string;
  cover: string;
  color: string;
  best: number;
  plays: string;
}

export interface ScoreRow {
  rank: number;
  name: string;
  score: number;
  date: string;
}

export interface User {
  name: string;
}

export interface ScoreEntry {
  game: string;
  score: number;
  name: string;
  at: number;
}
```

### Datos iniciales y generador de puntuaciones
* Portar la constante `GAMES` con los 8 juegos definidos (`bloque-buster`, `caida`, `serpentina`, `gloton`, `invasores`, `rocas`, `ranaria`, `duelo-pixel`).
* Portar la constante `CATS` y `PLAYERS`.
* Implementar la función determinista `seededScores(seed: number, count?: number): ScoreRow[]` para generar la lista inicial de registros simulados.

---

## 3. Plan de Implementación (Implementation Plan)

### Paso 1: Configurar Datos y Tipados en Carpeta app/data
* Crear la carpeta `app/data` y dentro el archivo `app/data/index.ts` exportando los tipos (`Game`, `ScoreRow`, `User`, `ScoreEntry`), la lista `GAMES`, categorías `CATS`, jugadores `PLAYERS` y la función `seededScores`.

### Paso 2: Adaptar Fuentes y Estilos Globales
* Configurar en `app/layout.tsx` las fuentes de Google: `Press_Start_2P`, `JetBrains_Mono` y `Courier_Prime` utilizando variables CSS (`--font-press-start-2p`, `--font-jetbrains-mono`, `--font-courier-prime`).
* Portar el contenido de `references/templates/styles.css` a `app/globals.css`, asegurando que conviva correctamente con Tailwind v4. Adaptar referencias a clases locales e imágenes ficticias.
* Asegurar que el fondo del CRT y los efectos de scanlines (`av-bg`, `av-noise`) estén integrados a nivel global en el layout principal.

### Paso 3: Implementar el Contexto de la Aplicación
* Crear `app/context/AppContext.tsx` con un `AppProvider` que exponga:
  * `user`: El usuario logueado en memoria (`User | null`).
  * `scores`: Un arreglo de puntuaciones locales simuladas (`ScoreEntry[]`).
  * `login(name: string)`: Método para simular inicio de sesión.
  * `logout()`: Método para cerrar sesión.
  * `saveScore(game: string, score: number, name: string)`: Método para añadir una puntuación simulada.
* Envolver la aplicación en `app/layout.tsx` con este `AppProvider`.

### Paso 4: Implementar Componente de Navegación Común
* Crear `app/components/Nav.tsx` adaptando el diseño retro y la barra de créditos ("CRÉDITOS · 03").
* Adaptar el comportamiento móvil (menú hamburguesa y panel lateral).
* Enlazar botones a las rutas `/` (Biblioteca), `/auth` (Login/Registro/Invitado), `/salon` (Salón de la Fama).

### Paso 5: Implementar Biblioteca de Juegos (Home Page)
* Implementar `app/page.tsx` que actuará como la Biblioteca de juegos.
* Crear el componente `GameCard` con el efecto tilt 3D en `onMouseMove` / `onMouseLeave`.
* Implementar buscador por texto y barra de filtrado por categoría (chips interactivos).
* Enlazar tarjetas a `/detalle/[id]`.

### Paso 6: Implementar Pantalla de Autenticación
* Crear la ruta `app/auth/page.tsx`.
* Adaptar el diseño de `references/templates/auth.jsx` (Login, Registro, entrar como Invitado y accesos sociales).
* Al enviar el formulario, llamar a `login(name)` y redirigir a `/`.

### Paso 7: Implementar Pantalla de Detalle de Juego
* Crear la ruta `app/detalle/[id]/page.tsx`.
* Cargar los datos del juego utilizando el parámetro `id`.
* Generar las mejores puntuaciones para la tabla lateral usando la función `seededScores`.
* Crear enlace "JUGAR AHORA" hacia `/reproductor/[id]`.

### Paso 8: Implementar Pantalla de Reproductor de Juego (Simulado)
* Crear la ruta `app/reproductor/[id]/page.tsx`.
* Crear el simulador visual que incremente la puntuación automáticamente y muestre un HUD retro.
* Implementar las acciones de "Pausa", "Salir" y "Fin".
* Implementar el modal de "Fin del juego" (Game Over) con entrada de texto para guardar iniciales del jugador y persistir temporalmente la puntuación en `AppContext`. Redirigir a `/salon` tras guardar la puntuación.

### Paso 9: Implementar Salón de la Fama
* Crear la ruta `app/salon/page.tsx`.
* Implementar el podio tridimensional para los rangos 01, 02 y 03.
* Cargar la tabla completa de puntuaciones. Si hay registros en memoria del `AppContext` para ese juego, insertarlos ordenadamente.
* Si el usuario está logueado en la sesión actual, añadir la fila especial "TU MEJOR MARCA" al final de la tabla de puntuaciones.

---

## 4. Criterios de Aceptación (Acceptance Criteria)

- [ ] Las 5 pantallas principales son accesibles mediante rutas nativas de Next.js (`/`, `/auth`, `/detalle/[id]`, `/reproductor/[id]`, `/salon`).
- [ ] La barra de navegación común se renderiza correctamente, muestra el estado de inicio de sesión y permite navegar entre las secciones.
- [ ] La biblioteca de juegos permite filtrar por categorías y buscar por texto de forma instantánea.
- [ ] El efecto tilt 3D responde dinámicamente al cursor del ratón sobre las tarjetas de juegos.
- [ ] La pantalla de login simula la autenticación en memoria actualizando el contexto de la aplicación.
- [ ] El reproductor cuenta con un marcador que incrementa automáticamente el puntaje mientras el juego esté en curso y no pausado.
- [ ] Al pulsar "FIN" en el reproductor, se despliega el modal de "FIN DEL JUEGO", permitiendo ingresar las iniciales del jugador y guardarlas.
- [ ] Las puntuaciones guardadas en el reproductor se reflejan dinámicamente en la tabla del Salón de la Fama correspondiente al juego en la sesión activa.
- [ ] El Salón de la Fama cuenta con el podio visual para las 3 mejores posiciones y muestra la sección personalizada "TU MEJOR MARCA" si hay sesión de usuario activa.
- [ ] El diseño visual es fiel a las directrices de `references/templates/styles.css` con estilización de neón, CRT y fuentes retro importadas.

---

## 5. Decisiones Tomadas y Descartadas

* **Tomada: Uso de Next.js App Router nativo.** En lugar del sistema de enrutamiento por hash (`location.hash`) en un solo componente React usado por el template original, optamos por rutas de Next.js para mejorar la estructura del proyecto y aprovechar las características modernas del framework.
* **Tomada: Integración del archivo styles.css en globals.css.** Decidimos mantener la hoja de estilos retro base y acoplarla con Tailwind v4 en `globals.css` en lugar de reescribir todo a clases de Tailwind. Esto asegura que el diseño retro sumamente pulido y sus animaciones (CRT, flicker, luces de neón) se mantengan intactas con el menor riesgo de bugs visuales.
* **Tomada: Estado en memoria para persistencia y almacenamiento en app/data.** Se acordó con el usuario utilizar un estado de React en memoria temporal para simular el inicio de sesión y el guardado de records. Asimismo, los datos estáticos de juegos, categorías y funciones helper se almacenarán centralizados bajo la carpeta `app/data/` para una mejor organización de la información base del MVP.

---

## 6. Riesgos Identificados

* **Conflictos de especificidad en CSS:** Al acoplar `styles.css` tradicional con Tailwind v4 en Next.js, podrían ocurrir colisiones menores en márgenes, rellenos y colores. Se mitigará usando clases específicas de Tailwind para overrides cuando sea necesario y estructurando limpiamente las secciones en el archivo de estilos global.
* **Hydration Mismatch:** Dado que usamos un generador de puntuaciones aleatorias (`seededScores`) basado en semillas y estados del cliente, hay riesgo de errores de hidratación en Next.js si se intenta renderizar en el servidor contenido aleatorio o condicionado por el cliente. Se mitigará utilizando componentes de cliente (`"use client"`) para secciones altamente dinámicas o utilizando la propiedad `suppressHydrationWarning`.
