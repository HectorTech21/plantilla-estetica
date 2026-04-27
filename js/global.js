/**
 * ===========================================================================
 * GLOBAL.JS - Glow Beauty Studio
 * Funcionalidades globales: menú móvil, scroll reveal, año dinámico,
 * y utilidades compartidas entre todas las páginas.
 * ===========================================================================
 */

(function () {
  'use strict';

  /* ========================================================================
     ELEMENTOS DEL DOM
     ======================================================================== */

  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');
  const currentYearSpan = document.getElementById('currentYear');

  /* ========================================================================
     ACTUALIZAR AÑO EN EL FOOTER
     ======================================================================== */
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  /* ========================================================================
     MENÚ MÓVIL FULL SCREEN
     ======================================================================== */

  /**
   * Abre el menú móvil full screen.
   * Añade clases para animar la entrada y bloquea el scroll del body.
   */
  function openMobileMenu() {
    mobileMenu.classList.add('mobile-menu--open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenuOverlay.classList.add('mobile-menu__overlay--visible');
    hamburgerBtn.classList.add('header__hamburger--active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }

  /**
   * Cierra el menú móvil full screen.
   * Restaura el scroll del body y las clases de animación.
   */
  function closeMobileMenu() {
    mobileMenu.classList.remove('mobile-menu--open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenuOverlay.classList.remove('mobile-menu__overlay--visible');
    hamburgerBtn.classList.remove('header__hamburger--active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  // Event listeners del menú
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMobileMenu);
  }
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }
  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
  }

  // Cerrar menú al hacer clic en un enlace
  mobileMenuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMobileMenu();
    });
  });

  // Cerrar menú con tecla Escape
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('mobile-menu--open')) {
      closeMobileMenu();
    }
  });

  /* ========================================================================
     EFECTO SCROLL EN EL HEADER (sombra al hacer scroll)
     ======================================================================== */
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 30) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  // Ejecutar al cargar por si ya hay scroll
  handleHeaderScroll();

  /* ========================================================================
     SCROLL REVEAL CON IntersectionObserver
     ======================================================================== */

  /**
   * Observa los elementos con clase .reveal y les añade la clase
   * .reveal--visible cuando entran en el viewport.
   * Aplica un retardo escalonado para elementos consecutivos.
   */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll('.reveal');

    if (!revealElements.length) return;

    // Configurar delays escalonados para elementos dentro del mismo contenedor
    var revealGroups = {};
    revealElements.forEach(function (el) {
      var parent = el.parentElement;
      var parentKey = parent ? parent.className.split(' ')[0] : 'default';
      if (!revealGroups[parentKey]) {
        revealGroups[parentKey] = [];
      }
      revealGroups[parentKey].push(el);
    });

    // Asignar delays
    Object.keys(revealGroups).forEach(function (key) {
      revealGroups[key].forEach(function (el, index) {
        el.style.transitionDelay = index * 0.1 + 's';
      });
    });

    // Crear el observer
    var observerOptions = {
      root: null, // viewport
      rootMargin: '0px 0px -60px 0px', // se activa 60px antes de entrar
      threshold: 0.1
    };

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          // Dejar de observar una vez revelado
          revealObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // Iniciar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollReveal);
  } else {
    initScrollReveal();
  }

})();