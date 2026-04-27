/**
 * ===========================================================================
 * SERVICIOS.JS - Glow Beauty Studio
 * Funcionalidades de la página de servicios:
 *   - Botones de reserva que abren WhatsApp con mensaje personalizado
 *     según el nombre del servicio.
 * ===========================================================================
 */

(function () {
  'use strict';

  /**
   * Inicializa los botones de reserva de la página de servicios.
   * Cada botón tiene un atributo data-service con el nombre del servicio.
   * Al hacer clic, abre WhatsApp con un mensaje personalizado que incluye
   * el nombre del servicio seleccionado.
   */
  function initServiceBookingButtons() {
    var bookingButtons = document.querySelectorAll('.service-item__btn');

    if (!bookingButtons.length) return;

    bookingButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var serviceName = btn.getAttribute('data-service') || 'un servicio';
        var phoneNumber = '34612345678';
        var message = encodeURIComponent(
          'Hola, quiero reservar una cita en Glow Beauty Studio para: ' + serviceName + '. ¿Podríais informarme de la disponibilidad? ¡Gracias!'
        );
        var whatsappURL = 'https://wa.me/' + phoneNumber + '?text=' + message;

        // Abrir en nueva pestaña
        window.open(whatsappURL, '_blank', 'noopener,noreferrer');
      });
    });
  }

  /* ========================================================================
     INICIALIZACIÓN
     ======================================================================== */
  function init() {
    initServiceBookingButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();