/**
 * portfolio/script.js
 * Funcionalidades:
 *   1. Año dinámico en el footer
 *   2. Header sticky con cambio de estilo al hacer scroll
 *   3. Menú hamburguesa para móvil
 *   4. Smooth scroll para navegación interna
 *   5. Animación de entrada suave (Intersection Observer) — tarjetas
 *   6. NUEVO: Filtros de categoría en sección Proyectos
 *   7. NUEVO: Animación de barras de nivel en sección Tecnologías
 */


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
    const SCROLL_THRESHOLD = 20;

    const handleHeaderScroll = () => {
      header.classList.toggle('header--scrolled', window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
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
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      nav.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', () => {
      hamburger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
    });

    nav.querySelectorAll('.header__nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        hamburger.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 640) closeMenu();
    }, { passive: true });
  }


  /* ----------------------------------------------------------
     4. SMOOTH SCROLL
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') { e.preventDefault(); return; }

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop    = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* ----------------------------------------------------------
     5. ANIMACIÓN DE ENTRADA DE TARJETAS (Intersection Observer)
  ---------------------------------------------------------- */
  const entryStyle = document.createElement('style');
  entryStyle.textContent = `
    .skill-card,
    .project-card,
    .contact-btn,
    .tech-category {
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 400ms ease, transform 400ms ease;
    }
    .skill-card.is-visible,
    .project-card.is-visible,
    .contact-btn.is-visible,
    .tech-category.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    @media (prefers-reduced-motion: reduce) {
      .skill-card, .project-card, .contact-btn, .tech-category {
        opacity: 1; transform: none; transition: none;
      }
    }
  `;
  document.head.appendChild(entryStyle);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const siblings = [...entry.target.parentElement.children];
          const delay    = siblings.indexOf(entry.target) * 60;
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(
      '.skill-card, .project-card:not(.project-card--hidden), .contact-btn, .tech-category'
    ).forEach(el => cardObserver.observe(el));

  } else {
    document.querySelectorAll(
      '.skill-card, .project-card, .contact-btn, .tech-category'
    ).forEach(el => el.classList.add('is-visible'));
  }


  /* ----------------------------------------------------------
     6. FILTROS DE PROYECTOS
     Lógica: clic en botón → actualiza data-filter activo →
     muestra/oculta tarjetas según data-category
  ---------------------------------------------------------- */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const emptyMsg     = document.getElementById('projects-empty');

  if (filterBtns.length && projectCards.length) {

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {

        // 1. Actualizar estado activo de botones
        filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');

        const filter = btn.dataset.filter; // "all" | "python" | "frontend" | "wordpress"
        let visibleCount = 0;

        // 2. Mostrar u ocultar cada tarjeta según su data-category
        projectCards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;

          if (match) {
            card.classList.remove('project-card--hidden');
            // Re-dispara la animación de aparición
            card.classList.remove('project-card--visible');
            // Pequeño delay para que el navegador registre la eliminación de la clase
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                card.classList.add('project-card--visible');
                card.classList.add('is-visible'); // compatibilidad con el observer
              });
            });
            visibleCount++;
          } else {
            card.classList.add('project-card--hidden');
            card.classList.remove('project-card--visible');
          }
        });

        // 3. Mostrar mensaje si no hay resultados
        if (emptyMsg) {
          emptyMsg.hidden = visibleCount > 0;
        }
      });
    });
  }


  /* ----------------------------------------------------------
     7. ANIMACIÓN DE BARRAS DE NIVEL (sección Tecnologías)
     Las barras arrancan en scaleX(0) y se expanden al entrar
     en el viewport, con un delay escalonado por fila.
  ---------------------------------------------------------- */
  const techBars = document.querySelectorAll('.tech-item__bar');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && techBars.length) {

    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animar todas las barras de la categoría con delay escalonado
          const category = entry.target.closest('.tech-category');
          if (category) {
            category.querySelectorAll('.tech-item__bar').forEach((bar, i) => {
              setTimeout(() => bar.classList.add('is-animated'), i * 80);
            });
          }
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    // Observar la primera barra de cada categoría como trigger
    document.querySelectorAll('.tech-category').forEach(cat => {
      const firstBar = cat.querySelector('.tech-item__bar');
      if (firstBar) barObserver.observe(firstBar);
    });

  } else {
    // Sin animación: mostrar barras directamente
    techBars.forEach(bar => bar.classList.add('is-animated'));
  }


  /* ----------------------------------------------------------
     8. CAMBIO DE IDIOMA (ES ↔ EN)
  ---------------------------------------------------------- */
  const translations = {
    es: {
      // Meta
      'page-title': 'Portfolio — Matias Santoro',
      'page-description': 'Portfolio de Matias Santoro, Analista de Sistemas y desarrollador Python y web.',
      // Nav
      'nav-about': 'Sobre Mí',
      'nav-skills': 'Habilidades',
      'nav-projects': 'Proyectos',
      'nav-contact': 'Contacto',
      // Hero
      'hero-tag': '// disponible para trabajar',
      'hero-title-1': 'Hola, soy',
      'hero-name': 'Matias Santoro.',
      'hero-subtitle': 'Desarrollador Web & Automation Specialist.',
      'hero-btn-projects': 'Ver mis proyectos',
      'hero-btn-contact': 'Contacto',
      // About
      'about-label': 'sobre mí',
      'about-title': 'De la lógica al código',
      'about-title-em': 'desarrollo soluciones eficientes.',
      'about-body-1': 'Soy <strong>Desarrollador Web</strong> enfocado en la creación de aplicaciones funcionales, <strong>optimización de procesos</strong> y despliegue de soluciones digitales. Implemento herramientas de <strong>Inteligencia Artificial aplicadas al desarrollo</strong> de software para acelerar los tiempos de entrega y potenciar la eficiencia en cada etapa del proyecto. Combino la lógica de programación en <strong>Python y FastAPI</strong> para el desarrollo de herramientas dinámicas, con un dominio fluido de tecnologías web como <strong>HTML5</strong>, <strong>CSS3 y JavaScript</strong> para garantizar interfaces estructuradas de alto rendimiento. Mi enfoque combina la agilidad de los gestores de contenido modernos con la flexibilidad del <strong>código a medida</strong>.',
      'about-body-2': 'Creo firmemente que la calidad de un producto nace de su estructura: <strong>código limpio, rendimiento optimizado y adaptabilidad</strong>.',
      // Skills
      'skills-label': 'habilidades',
      'skills-title': 'Stack técnico.',
      // Projects
      'projects-label': 'proyectos',
      'projects-title': 'Trabajo reciente.',
      'filter-all': 'Todos',
      'filter-python': 'Automatizaciones',
      'filter-frontend': 'Web Apps',
      'filter-wordpress': 'Sitios Web',
      'project-1-title': 'Acortador de URLs',
      'project-1-desc': 'Acortador de enlaces profesional desarrollado con FastAPI. Permite generar alias cortos, gestionar redirecciones en tiempo real y realizar un seguimiento de clics.',
      'project-2-title': 'Sistema CRUD con Autenticación',
      'project-2-desc': 'Sistema de gestión de inventario desarrollado con FastAPI. Permite controlar stock en tiempo real, proteger rutas mediante tokens JWT y gestionar productos con una interfaz dinámica.',
      'project-3-title': 'Landing Page Curso Crypto',
      'project-3-desc': 'Landing page interactiva enfocada en la distribución de un eBook educativo sobre criptomonedas. Cuenta con un sistema de validación de formularios en tiempo real y una interfaz moderna con efectos visuales avanzados y animaciones nativas. Integra la API externa de EmailJS para automatizar el procesamiento y envío real de correos electrónicos directamente desde el navegador.',
      'project-4-title': 'Consolidador de Reservas y Dashboard',
      'project-4-desc': 'Automatización en Python que unifica datos de múltiples plataformas de reserva hotelera. Procesa archivos de diferentes canales, consolida la información en reportes unificados y genera gráficos estadísticos avanzados.',
      'project-5-title': 'Scraper de Precios de Amazon',
      'project-5-desc': 'Automatización en Python para el seguimiento de precios en Amazon. Extrae información de productos, almacena el historial de costos en bases de datos relacionales y envía alertas por correo electrónico ante fluctuaciones de precio.',
      'project-6-title': 'E-Commerce TiendaTech',
      'project-6-desc': 'Plataforma de comercio electrónico full-stack para componentes y periféricos gamer. Desarrollada con arquitectura MERN, incluye un catálogo dinámico con barra de búsqueda avanzada y filtros por categoría, gestión de estado global para el carrito de compras con persistencia de datos en LocalStorage, y un backend robusto que integra la API oficial de Mercado Pago para procesar cobros de forma segura a través de Webhooks.',
      'btn-code': 'Ver Código',
      'btn-demo': 'Demo',
      'projects-empty': 'No hay proyectos en esta categoría todavía.',
      // Contact
      'contact-label': 'contacto',
      'contact-title': 'Hablemos.',
      'contact-sub': '¿Buscás un desarrollador junior? Estoy disponible para sumarme a tu equipo.',
      // Footer
      'footer-copy': 'Diseñado y construido con HTML, CSS & JS',
      // Lang button
      'lang-btn': 'EN',
    },
    en: {
      // Meta
      'page-title': 'Portfolio — Matias Santoro',
      'page-description': 'Portfolio of Matias Santoro, Systems Analyst and Python & web developer.',
      // Nav
      'nav-about': 'About Me',
      'nav-skills': 'Skills',
      'nav-projects': 'Projects',
      'nav-contact': 'Contact',
      // Hero
      'hero-tag': '// open to work',
      'hero-title-1': "Hi, I'm",
      'hero-name': 'Matias Santoro.',
      'hero-subtitle': 'Web Developer & Automation Specialist.',
      'hero-btn-projects': 'View my projects',
      'hero-btn-contact': 'Contact',
      // About
      'about-label': 'about me',
      'about-title': 'From logic to code',
      'about-title-em': 'I build efficient solutions.',
      'about-body-1': 'I\'m a <strong>Web Developer</strong> focused on building functional applications, <strong>process optimization</strong>, and deploying digital solutions. I implement <strong>Artificial Intelligence tools applied to software development</strong> to speed up delivery times and boost efficiency at every stage of a project. I combine programming logic in <strong>Python and FastAPI</strong> to build dynamic tools, with fluent command of web technologies like <strong>HTML5</strong>, <strong>CSS3 and JavaScript</strong> to ensure high-performance structured interfaces. My approach blends the agility of modern CMS platforms with the flexibility of <strong>custom code</strong>.',
      'about-body-2': 'I firmly believe that the quality of a product comes from its structure: <strong>clean code, optimized performance and adaptability</strong>.',
      // Skills
      'skills-label': 'skills',
      'skills-title': 'Tech stack.',
      // Projects
      'projects-label': 'projects',
      'projects-title': 'Recent work.',
      'filter-all': 'All',
      'filter-python': 'Automations',
      'filter-frontend': 'Web Apps',
      'filter-wordpress': 'Websites',
      'project-1-title': 'URL Shortener',
      'project-1-desc': 'Professional link shortener built with FastAPI. Generates short aliases, manages redirects in real time and tracks clicks.',
      'project-2-title': 'CRUD System with Authentication',
      'project-2-desc': 'Inventory management system built with FastAPI. Controls stock in real time, protects routes with JWT tokens and manages products through a dynamic interface.',
      'project-3-title': 'Crypto Course Landing Page',
      'project-3-desc': 'Interactive landing page for distributing an educational eBook about cryptocurrencies. Features real-time form validation, a modern interface with advanced visual effects and native animations, and integrates the EmailJS API to send real emails straight from the browser.',
      'project-4-title': 'Booking Consolidator & Dashboard',
      'project-4-desc': 'Python automation that unifies data from multiple hotel booking platforms. Processes files from different channels, consolidates them into unified reports and generates statistical charts.',
      'project-5-title': 'Amazon Price Scraper',
      'project-5-desc': 'Python automation that tracks Amazon prices. Extracts product data, stores price history in a relational database and sends email alerts when prices change.',
      'project-6-title': 'TiendaTech E-Commerce',
      'project-6-desc': 'Full-stack e-commerce platform for gaming components and peripherals. Built on the MERN stack, with a dynamic catalog, advanced search and category filters, global cart state persisted in LocalStorage, and a backend that processes payments securely through the Mercado Pago API using webhooks.',
      'btn-code': 'View Code',
      'btn-demo': 'Demo',
      'projects-empty': 'No projects in this category yet.',
      // Contact
      'contact-label': 'contact',
      'contact-title': "Let's talk.",
      'contact-sub': 'Looking for a junior developer? I\'m available to join your team.',
      // Footer
      'footer-copy': 'Designed and built with HTML, CSS & JS',
      // Lang button
      'lang-btn': 'ES',
    }
  };

  let currentLang = 'es';

  const applyTranslation = (lang) => {
    const t = translations[lang];

    // Meta
    document.title = t['page-title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t['page-description']);
    document.documentElement.lang = lang;

    // Nav links
    const navLinks = document.querySelectorAll('.header__nav-link');
    const navKeys = ['nav-about', 'nav-skills', 'nav-projects', 'nav-contact'];
    navLinks.forEach((link, i) => { if (navKeys[i]) link.textContent = t[navKeys[i]]; });

    // Lang button label
    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = t['lang-btn'];

    // Hero
    const heroTag = document.querySelector('.hero__tag');
    if (heroTag) heroTag.innerHTML = `<span class="tag-bracket">//</span> ${t['hero-tag'].replace('// ', '')}`;

    const heroTitle = document.querySelector('.hero__title');
    if (heroTitle) heroTitle.innerHTML = `${t['hero-title-1']}<br /><em class="hero__name">${t['hero-name']}</em>`;

    const heroSubtitle = document.querySelector('.hero__subtitle');
    if (heroSubtitle) heroSubtitle.innerHTML = `${t['hero-subtitle']}<br class="break-mobile" />`;

    const heroBtnProjects = document.querySelector('.hero__actions .btn--primary');
    if (heroBtnProjects) heroBtnProjects.textContent = t['hero-btn-projects'];

    const heroBtnContact = document.querySelector('.hero__actions .btn--ghost');
    if (heroBtnContact) heroBtnContact.textContent = t['hero-btn-contact'];

    // About
    const aboutLabel = document.querySelector('#sobre-mi .label-text');
    if (aboutLabel) aboutLabel.textContent = t['about-label'];

    const aboutTitle = document.querySelector('#sobre-mi .section__title');
    if (aboutTitle) aboutTitle.innerHTML = `${t['about-title']}<br /><em>${t['about-title-em']}</em>`;

    const aboutBodies = document.querySelectorAll('#sobre-mi .about__body');
    if (aboutBodies[0]) aboutBodies[0].innerHTML = t['about-body-1'];
    if (aboutBodies[1]) aboutBodies[1].innerHTML = t['about-body-2'];

    // Skills
    const skillsLabel = document.querySelector('#habilidades .label-text');
    if (skillsLabel) skillsLabel.textContent = t['skills-label'];

    const skillsTitle = document.querySelector('#habilidades .section__title');
    if (skillsTitle) skillsTitle.textContent = t['skills-title'];

    // Projects
    const projectsLabel = document.querySelector('#proyectos .label-text');
    if (projectsLabel) projectsLabel.textContent = t['projects-label'];

    const projectsTitle = document.querySelector('#proyectos .section__title');
    if (projectsTitle) projectsTitle.textContent = t['projects-title'];

    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const filterMap = { 'all': 'filter-all', 'python': 'filter-python', 'frontend': 'filter-frontend', 'wordpress': 'filter-wordpress' };
    filterButtons.forEach(btn => {
      const key = filterMap[btn.dataset.filter];
      if (key) btn.textContent = t[key];
    });

    // Project cards
    const cards = document.querySelectorAll('.project-card');
    const cardKeys = [
      { title: 'project-1-title', desc: 'project-1-desc' },
      { title: 'project-2-title', desc: 'project-2-desc' },
      { title: 'project-3-title', desc: 'project-3-desc' },
      { title: 'project-4-title', desc: 'project-4-desc' },
      { title: 'project-5-title', desc: 'project-5-desc' },
      { title: 'project-6-title', desc: 'project-6-desc' },
    ];
    cards.forEach((card, i) => {
      if (!cardKeys[i]) return;
      const titleEl = card.querySelector('.project-card__title');
      const descEl  = card.querySelector('.project-card__desc');
      if (titleEl) titleEl.textContent = t[cardKeys[i].title];
      if (descEl)  descEl.textContent  = t[cardKeys[i].desc];
      // Code/Demo buttons
      const btns = card.querySelectorAll('.project-card__actions .btn');
      if (btns[0]) btns[0].childNodes.forEach(n => { if (n.nodeType === 3) n.textContent = ' ' + t['btn-code']; });
      if (btns[1]) btns[1].childNodes.forEach(n => { if (n.nodeType === 3) n.textContent = ' ' + t['btn-demo']; });
    });

    const emptyMsgEl = document.getElementById('projects-empty');
    if (emptyMsgEl) emptyMsgEl.textContent = t['projects-empty'];

    // Contact
    const contactLabel = document.querySelector('#contacto .label-text');
    if (contactLabel) contactLabel.textContent = t['contact-label'];

    const contactTitle = document.querySelector('#contacto .section__title');
    if (contactTitle) contactTitle.textContent = t['contact-title'];

    const contactSub = document.querySelector('.contact__sub');
    if (contactSub) contactSub.textContent = t['contact-sub'];

    // Footer
    const footerCopy = document.querySelector('.footer__copy');
    if (footerCopy) {
      footerCopy.innerHTML = `<span class="footer__bracket">&lt;</span>Matias<span class="footer__bracket">/&gt;</span> &nbsp;·&nbsp; ${t['footer-copy']}`;
    }
  };

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      applyTranslation(currentLang);
    });
  }


}); // Fin DOMContentLoaded