/**
 * ===========================================================================
 * INDEX.JS - Glow Beauty Studio
 * Funcionalidades exclusivas de la página de inicio:
 *   - Animación de estadísticas con IntersectionObserver
 *   - Carrusel de reseñas con swipe táctil en móvil
 * ===========================================================================
 */

(function () {
  'use strict';

  /* ========================================================================
     ANIMACIÓN DE ESTADÍSTICAS
     ======================================================================== */

  /**
   * Anima los números de las estadísticas contando desde 0 hasta el valor objetivo.
   * Soporta números enteros y decimales (ej: 4.9).
   */
  function animateStats() {
    var statCards = document.querySelectorAll('.stat-card__number');

    if (!statCards.length) return;

    var observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.4
    };

    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseFloat(el.getAttribute('data-target'));
          var suffix = el.getAttribute('data-suffix') || '';
          var isDecimal = el.getAttribute('data-decimal') === 'true';
          var duration = 2000; // duración total en ms
          var startTime = null;

          function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing ease-out (cúbico)
            var easedProgress = 1 - Math.pow(1 - progress, 3);

            var currentValue;
            if (isDecimal) {
              currentValue = (easedProgress * target).toFixed(1);
            } else {
              currentValue = Math.floor(easedProgress * target);
            }

            el.textContent = currentValue + suffix;

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              // Asegurar valor final exacto
              el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
            }
          }

          requestAnimationFrame(step);
          statsObserver.unobserve(el);
        }
      });
    }, observerOptions);

    statCards.forEach(function (el) {
      statsObserver.observe(el);
    });
  }

  /* ========================================================================
     CARRUSEL DE RESEÑAS
     ======================================================================== */

  function initTestimonialsCarousel() {
    var track = document.getElementById('testimonialsTrack');
    var dotsContainer = document.getElementById('testimonialsDots');
    var prevBtn = document.getElementById('testimonialPrev');
    var nextBtn = document.getElementById('testimonialNext');

    if (!track || !dotsContainer) return;

    // Datos de reseñas (array solicitado)
    var testimonials = [
      {
        name: 'Sofía Ramírez',
        text: '¡Un servicio impecable! Me hice las uñas acrílicas y el diseño de cejas. El resultado fue espectacular. Sin duda, mi nuevo centro de confianza.',
        stars: 5,
        initials: 'SR'
      },
      {
        name: 'Elena Vargas',
        text: 'El tratamiento facial hidratante me dejó la piel radiante. El ambiente es súper acogedor y el trato es inmejorable. ¡Repetiré seguro!',
        stars: 5,
        initials: 'EV'
      },
      {
        name: 'Carmen Díaz',
        text: 'Llevo más de 7 meses viniendo para el lifting de pestañas. Resultados naturales y duraderos. Las chicas son encantadoras y muy profesionales.',
        stars: 5,
        initials: 'CD'
      },
      {
        name: 'Marta López',
        text: 'Probé la manicura semipermanente y aguantó más de 3 semanas intacta. La atención personalizada marca la diferencia. ¡Recomendadísimo!',
        stars: 5,
        initials: 'ML'
      },
      {
        name: 'Ana Beltrán',
        text: 'Me hice las extensiones de pestañas para una boda y quedaron preciosas. Recibí muchísimos cumplidos. Mil gracias por el trato tan cercano.',
        stars: 5,
        initials: 'AB'
      },
      {
        name: 'Lucía Fernández',
        text: 'La limpieza facial profunda fue una maravilla. Salí renovada y con la piel súper luminosa. Se nota que usan productos de calidad.',
        stars: 5,
        initials: 'LF'
      }
    ];

    // Construir HTML de las cards
    function createTestimonialCard(data) {
      var starsHTML = '';
      for (var i = 0; i < data.stars; i++) {
        starsHTML += '<i class="fa-solid fa-star"></i>';
      }

      return (
        '<div class="testimonial-card">' +
          '<div class="testimonial-card__stars">' + starsHTML + '</div>' +
          '<p class="testimonial-card__text">"' + data.text + '"</p>' +
          '<div class="testimonial-card__author">' +
            '<div class="testimonial-card__avatar">' + data.initials + '</div>' +
            '<span class="testimonial-card__name">' + data.name + '</span>' +
          '</div>' +
        '</div>'
      );
    }

    // Renderizar cards
    testimonials.forEach(function (t) {
      track.innerHTML += createTestimonialCard(t);
    });

    var cards = track.querySelectorAll('.testimonial-card');
    var totalCards = cards.length;
    var currentIndex = 0;
    var cardsPerView = 2; // Escritorio muestra 2 cards

    // Actualizar cardsPerView según tamaño de pantalla
    function updateCardsPerView() {
      if (window.innerWidth <= 1024) {
        cardsPerView = 1;
      } else {
        cardsPerView = 2;
      }
    }
    updateCardsPerView();

    // Crear dots
    function createDots() {
      dotsContainer.innerHTML = '';
      var totalDots = Math.ceil(totalCards / cardsPerView);
      for (var i = 0; i < totalDots; i++) {
        var dot = document.createElement('button');
        dot.className = 'testimonials__dot' + (i === 0 ? ' testimonials__dot--active' : '');
        dot.setAttribute('aria-label', 'Ir a reseñas ' + (i + 1));
        dot.addEventListener('click', (function (index) {
          return function () {
            goToSlide(index);
          };
        })(i));
        dotsContainer.appendChild(dot);
      }
    }
    createDots();

    var dots = dotsContainer.querySelectorAll('.testimonials__dot');

    // Calcular ancho de card + gap
    function getCardWidth() {
      var cardEl = track.querySelector('.testimonial-card');
      if (!cardEl) return 0;
      var cardStyle = window.getComputedStyle(cardEl);
      var cardWidth = cardEl.offsetWidth;
      var gap = parseInt(cardStyle.marginRight) || 0;
      // Obtener el gap real del track
      var trackStyle = window.getComputedStyle(track);
      var trackGap = parseInt(trackStyle.gap) || parseInt(trackStyle.columnGap) || 24;
      return cardWidth + trackGap;
    }

    function goToSlide(slideIndex) {
      var maxSlideIndex = Math.ceil(totalCards / cardsPerView) - 1;
      if (slideIndex < 0) slideIndex = 0;
      if (slideIndex > maxSlideIndex) slideIndex = maxSlideIndex;
      currentIndex = slideIndex;

      var cardWidth = getCardWidth();
      var offset = -slideIndex * cardWidth * cardsPerView;
      track.style.transform = 'translateX(' + offset + 'px)';

      // Actualizar dots
      dots.forEach(function (dot, i) {
        dot.classList.toggle('testimonials__dot--active', i === slideIndex);
      });
    }

    // Botones anterior/siguiente
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }

    /* ====================================================================
       SWIPE TÁCTIL PARA MÓVIL
       ==================================================================== */

    var touchStartX = 0;
    var touchEndX = 0;
    var isDragging = false;
    var startTransform = 0;

    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      isDragging = true;
      // Obtener transform actual
      var style = window.getComputedStyle(track);
      var matrix = new DOMMatrixReadOnly(style.transform);
      startTransform = matrix.m41; // translateX
      track.style.transition = 'none';
    }, { passive: true });

    track.addEventListener('touchmove', function (e) {
      if (!isDragging) return;
      touchEndX = e.changedTouches[0].screenX;
      var diff = touchEndX - touchStartX;
      track.style.transform = 'translateX(' + (startTransform + diff) + 'px)';
    }, { passive: true });

    track.addEventListener('touchend', function () {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

      var diff = touchEndX - touchStartX;
      var threshold = 60; // umbral mínimo para considerar swipe

      if (diff < -threshold) {
        // Swipe izquierda → siguiente
        goToSlide(currentIndex + 1);
      } else if (diff > threshold) {
        // Swipe derecha → anterior
        goToSlide(currentIndex - 1);
      } else {
        // Volver a la posición original
        goToSlide(currentIndex);
      }
    });

    // Recalcular al redimensionar ventana
    var resizeTimeout;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(function () {
        updateCardsPerView();
        createDots();
        dots = dotsContainer.querySelectorAll('.testimonials__dot');
        currentIndex = 0;
        goToSlide(0);
      }, 250);
    });

    // Iniciar en slide 0
    goToSlide(0);
  }

  /* ========================================================================
     INICIALIZACIÓN CUANDO EL DOM ESTÁ LISTO
     ======================================================================== */
  function init() {
    animateStats();
    initTestimonialsCarousel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();