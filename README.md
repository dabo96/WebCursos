# WebCursos

Sitio de los cursos de programación: Motor Gráfico I, Desarrollo Android I y Desarrollo Web I. Hecho con [Astro](https://astro.build/) y [Starlight](https://starlight.astro.build/), y publicado en GitHub Pages:

**https://dabo96.github.io/WebCursos/**

## Trabajar en local

```sh
npm install
npm run dev       # http://localhost:4321/WebCursos/
npm run build     # genera dist/
```

Cada push a `main` publica el sitio con el workflow `.github/workflows/deploy.yml`.

## Estructura

```
src/
├─ content/docs/              ← una página por archivo .mdx
│  ├─ index.mdx               ← portada
│  ├─ motor-grafico/
│  │  ├─ index.mdx            ← presentación del curso
│  │  ├─ temario.mdx          ← las 16 semanas y su estado
│  │  └─ semana-01/           ← una carpeta por semana
│  │     ├─ index.mdx         ← introducción y progreso de la semana
│  │     ├─ 01-…mdx … 07-…    ← capítulos de teoría
│  │     ├─ 08-entorno.mdx
│  │     ├─ 09-laboratorio.mdx
│  │     └─ 10-repaso.mdx
│  ├─ android/
│  └─ web/
├─ components/                ← componentes propios del curso
└─ styles/cursos.css          ← colores y estilos de los componentes
astro.config.mjs              ← menú lateral (sidebar) y configuración
```

## Componentes para escribir una semana

| Componente | Uso |
| --- | --- |
| `Ejercicio` | `tipo="resuelto"` con `<div slot="solucion">` (visible), o `tipo="propuesto"` con preguntas interactivas y `<div slot="pistas">` |
| `Opciones` | Opción múltiple corregida en la página; cada opción con su explicación. `multiple` para varias correctas |
| `Clasificar` | Asignar cada elemento a una categoría, con corrección inmediata. `codigo` para mostrar los textos como código |
| `RespuestaCorta` | Respuesta escrita, comparada sin mayúsculas, tildes ni espacios, con pista y "ver la respuesta" |
| `Marcador` | Resumen de aciertos de las `Opciones` de la página (repaso) |
| `Pista` | `nivel={1\|2\|3}` para pistas por niveles, o `sintoma="..."` para un error concreto |
| `Checklist` | Lista que recuerda lo marcado en el navegador |
| `MarcarLeido` | Botón al final de cada capítulo; alimenta el progreso |
| `ProgresoSemana` | Índice de capítulos con lo leído, en la introducción de cada semana |
| `DiagramaCapas` | Diagrama de capas del motor (Semana 1) |

Los textos que se pasan como props admiten `código` y **negrita**.

Además están los de Starlight: `Aside`, `Tabs`, `Steps`, `FileTree`, `Card`, `LinkCard`, `Badge`.

## Reglas de contenido

- El laboratorio de cada semana **nunca** trae el código resuelto: requisitos, hitos y pistas. La solución de referencia se publica recién después de aprobar la semana.
- Los ejercicios resueltos son ejemplos aparte, pequeños y que compilan.
- Los enlaces internos dentro de un `.mdx` son relativos (`../06-cmake/`), porque el sitio vive bajo `/WebCursos/`.
- Al publicar una semana nueva: crear su carpeta, agregarla al `sidebar` de `astro.config.mjs` y cambiar su estado en `temario.mdx`.
