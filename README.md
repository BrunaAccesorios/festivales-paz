# Festivales Culturales por la Paz

Proyecto web educativo para la materia Diseño por Computación.

## Estructura

- `index.html`: estructura semántica de la página.
- `css/styles.css`: estilos visuales y responsive.
- `js/app.js`: datos, filtros, carousel, diálogo y localStorage.
- `img/hero-pattern.svg`: imagen decorativa editable.

## Interacciones incluidas

- Menu desplegable en pantallas chicas.
- Slider/carousel con botones anterior y siguiente.
- Filtros por disciplina.
- Buscador dinámico.
- Tarjetas generadas desde JavaScript.
- Diálogo `<dialog>` para guardar el nombre del visitante con `localStorage`.

## Cómo editar

Para cambiar iniciativas, editar el arreglo `initiatives` dentro de `js/app.js`.
Cada objeto controla nombre, disciplina, alcance, misión, fundadores, impacto y métricas.
