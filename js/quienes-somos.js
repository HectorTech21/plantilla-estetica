/**
 * ===========================================================================
 * QUIENES-SOMOS.JS - Glow Beauty Studio
 * Funcionalidades de la página Quiénes Somos:
 *   - Efecto hover mejorado en las cards del equipo
 *   - Animación de entrada escalonada para las cards de valores
 * ===========================================================================
 */

(function () {
  'use strict';

  /**
   * Añade un efecto de elevación sutil al pasar el ratón sobre las cards
   * del equipo. También aplica una sombra más pronunciada.
   */
  function initTeamCardEffects() {
    var teamCards = document.querySelectorAll('.team-card');

    if (!teamCards.length) return;

    teamCards.forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        card.style.transition = 'all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transition = 'all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      });
    });
  }

  /**
   * Aplica una animación de revelación escalonada a las cards de valores
   * cuando entran en el viewport (complementa el scroll reveal global).
   */
  function initValuesAnimation() {
    var valueCards = document.querySelectorAll('.value-card');

    if (!valueCards.length) return;

    // Reforzar el delay escalonado
    valueCards.forEach(function (card, index) {
      card.style.transitionDelay = (0.15 * index) + 's';
    });
  }

  /* ========================================================================
     INICIALIZACIÓN
     ======================================================================== */
  function init() {
    initTeamCardEffects();
    initValuesAnimation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();