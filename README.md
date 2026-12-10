# Portfolio Personal — Matias Santoro

> Analista de Sistemas · Desarrollador Python & Web · Disponible para trabajar

🌐 **Sitio en vivo:** https://matisantoro-05.github.io/personal-portfolio/

---

## Introducción

Este repositorio contiene el código fuente de mi portfolio personal, desarrollado como demostración de **dominio de las tecnologías base del desarrollo web**. Cada decisión de arquitectura priorizó la claridad estructural, la mantenibilidad y la semántica por encima de la velocidad de desarrollo que ofrecen los frameworks.

El proyecto no utiliza Bootstrap, Tailwind ni ninguna librería de componentes. Todo el layout, la responsividad y la interactividad fueron construidos desde cero, lo que garantiza un código limpio, predecible y sin dependencias externas.

---

## Características Técnicas

- **Sin frameworks CSS ni JS** — implementación pura de HTML5, CSS3 y JavaScript nativo, evidenciando comprensión real de las bases del lenguaje
- **Mobile-first** — los estilos base están escritos para móvil; las Media Queries escalan progresivamente hacia pantallas más grandes
- **Layout con Flexbox y CSS Grid** — sin floats, sin hacks; estructuras de layout modernas y predecibles
- **Optimización estructural** — arquitectura CSS organizada en bloques comentados con separación clara de responsabilidades
- **Código semántico** — uso correcto de etiquetas HTML5 (`<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`) para estructura accesible e indexable
- **Mantenibilidad** — sistema de Custom Properties (variables CSS) centralizado para colores, tipografía y espaciado; modificar la paleta completa requiere cambiar un único bloque
- **Accesibilidad** — atributos `aria-label`, `aria-expanded`, `aria-hidden` y navegación funcional por teclado
- **Animaciones con Intersection Observer** — entradas escalonadas de elementos sin librerías externas, con respeto a `prefers-reduced-motion`
- **JavaScript sin dependencias** — smooth scroll, sticky header y menú hamburguesa implementados en JS vanilla con comentarios explicativos

---

## Árbol de Directorios

```
personal-portfolio/
├── index.html       # Estructura semántica completa (una sola página)
├── style.css        # Estilos organizados en bloques comentados
├── script.js        # Scroll, header sticky, menú móvil, filtros de proyectos y cambio de idioma ES/EN
└── img/
    ├── profile.jpg      # Foto de perfil
    └── project-1..6.jpg # Capturas de los proyectos
```

---

## Stack

| Tecnología        | Uso                                              |
| ----------------- | ------------------------------------------------ |
| HTML5             | Estructura semántica y accesibilidad             |
| CSS3              | Layout (Flexbox + Grid), animaciones, responsive |
| JavaScript (ES6+) | Interactividad, DOM, Intersection Observer       |

---

## Decisiones de Diseño

**¿Por qué sin frameworks?**
El objetivo fue demostrar que entiendo _qué resuelve_ un framework antes de depender de uno. Conocer Flexbox y Grid en profundidad, escribir Media Queries a mano y estructurar CSS escalable son habilidades que un framework puede ocultar pero no reemplazar.

**¿Por qué Custom Properties y no variables Sass?**
Las CSS Custom Properties son nativas del navegador, no requieren compilación y permiten modificación en runtime. Para un proyecto de esta escala, añadir una capa de preprocesado hubiera sido complejidad sin beneficio real.

---

## Contacto

- **Email:** [matisantoro03@gmail.com](mailto:matisantoro03@gmail.com)
- **LinkedIn:** [linkedin.com/in/matias-santoro-b49a25406](https://www.linkedin.com/in/matias-santoro-b49a25406)
- **GitHub:** [github.com/matisantoro-05](https://github.com/matisantoro-05)

---

<sub>Desarrollado con HTML, CSS y JS nativos · Sin frameworks · Mobile-first</sub>
