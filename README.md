# Festivales Culturales por la Paz

Proyecto web educativo para la materia Diseno por Computacion.

## Estructura

- `index.html`: estructura semantica de la pagina.
- `css/styles.css`: estilos visuales y responsive.
- `js/app.js`: datos, filtros, carousel, dialogo y localStorage.
- `img/hero-pattern.svg`: imagen decorativa editable.

## Interacciones incluidas

- Menu desplegable en pantallas chicas.
- Slider/carousel con botones anterior y siguiente.
- Filtros por disciplina.
- Buscador dinamico.
- Tarjetas generadas desde JavaScript.
- Dialogo `<dialog>` para guardar el nombre del visitante con `localStorage`.

## Como editar

Para cambiar iniciativas, editar el arreglo `initiatives` dentro de `js/app.js`.
Cada objeto controla nombre, disciplina, alcance, mision, fundadores, impacto y metricas.
