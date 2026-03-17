/**
 * portfolio/script.js
 * Funcionalidades:
 *   1. Año dinámico en el footer
 *   2. Header sticky con cambio de estilo al hacer scroll
 *   3. Menú hamburguesa para móvil
 *   4. Smooth scroll para navegación interna (complementa CSS)
 *   5. Cierre del menú al hacer click en un link
 */


/* ============================================================
Espera a que el DOM esté completamente cargado
============================================================ */
document.addEventListener('DOMContentLoaded', () => {


/* ----------------------------------------------------------
    1. AÑO DINÁMICO EN FOOTER
---------------------------------------------------------- */
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}


/* ----------------------------------------------------------
    2. STICKY HEADER
---------------------------------------------------------- */
const header = document.getElementById('header');

if (header) {
    const SCROLL_THRESHOLD = 20; // px mínimos antes de activar el estilo

    const handleHeaderScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
        header.classList.add('header--scrolled');
    } else {
        header.classList.remove('header--scrolled');
    }
    };

    // Escucha el evento scroll con { passive: true } para no bloquear el hilo principal
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    // Ejecutar al cargar por si la página ya está en medio (ej: reload con scroll)
    handleHeaderScroll();
}


/* ----------------------------------------------------------
    3. MENÚ HAMBURGUESA (MÓVIL)
---------------------------------------------------------- */
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

if (hamburger && nav) {

    const openMenu = () => {
    nav.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    // Bloquea el scroll del body cuando el menú está abierto
    document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
    nav.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    };

    // Click en hamburguesa: toggle
    hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
    });

    // Click en cualquier link del nav: cierra el menú
    const navLinks = nav.querySelectorAll('.header__nav-link');
    navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
    });

    // Tecla Escape cierra el menú
    document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        hamburger.focus(); // Devuelve el foco al botón
    }
    });

    // Cierra el menú si se redimensiona a desktop
    window.addEventListener('resize', () => {
    if (window.innerWidth >= 640) {
        closeMenu();
    }
    }, { passive: true });

}


/* ----------------------------------------------------------
    4. SMOOTH SCROLL
---------------------------------------------------------- */
const allInternalLinks = document.querySelectorAll('a[href^="#"]');

allInternalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');

    // Ignora "#" solo (links vacíos)
    if (targetId === '#') {
        e.preventDefault();
        return;
    }

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return; // Si no existe el destino, no hace nada

    e.preventDefault();

    // Calcula la posición descontando el header
    const headerHeight = header ? header.offsetHeight : 0;
    const targetTop    = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
        top:      targetTop,
        behavior: 'smooth',
    });
    });
});


/* ----------------------------------------------------------
    5. ANIMACIÓN DE ENTRADA SUAVE
---------------------------------------------------------- */

// Agrega estilos de animación dinámicamente para no ensuciar el CSS
const style = document.createElement('style');
style.textContent = `
    .skill-card,
    .project-card,
    .contact-btn,
    .stat-card {
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 400ms ease, transform 400ms ease;
    }
    .skill-card.is-visible,
    .project-card.is-visible,
    .contact-btn.is-visible,
    .stat-card.is-visible {
    opacity: 1;
    transform: translateY(0);
    }
    /* Respeta prefers-reduced-motion */
    @media (prefers-reduced-motion: reduce) {
    .skill-card, .project-card, .contact-btn, .stat-card {
        opacity: 1;
        transform: none;
        transition: none;
    }
    }
`;
document.head.appendChild(style);

// Selecciona todos los elementos a animar
const animatedEls = document.querySelectorAll(
    '.skill-card, .project-card, .contact-btn, .stat-card'
);

// Respeta la preferencia de movimiento reducido del usuario
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {

    const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Escalonamiento con delay basado en el índice del elemento en su grupo
            const siblings = [...entry.target.parentElement.children];
            const index    = siblings.indexOf(entry.target);
            const delay    = index * 60; // ms entre cada elemento

            setTimeout(() => {
            entry.target.classList.add('is-visible');
            }, delay);

            // Deja de observar una vez animado
            observer.unobserve(entry.target);
        }
        });
    },
    {
        threshold:   0.1,   // Activa cuando el 10% del elemento es visible
        rootMargin: '0px 0px -40px 0px', // Margen inferior para activar antes
    }
    );

    animatedEls.forEach(el => observer.observe(el));

} else {
    // Sin IntersectionObserver o con movimiento reducido: muestra todo
    animatedEls.forEach(el => el.classList.add('is-visible'));
}


}); // Fin DOMContentLoaded