/* Comportamiento común: menú móvil, botón de WhatsApp, inclinación 3D de tarjetas. */
(function () {
  var C = window.SAYME_CONFIG || {};

  /* menú móvil */
  var tog = document.getElementById('navToggle'), nav = document.getElementById('nav');
  if (tog && nav) {
    tog.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* enlaces de WhatsApp: todos los que tengan data-wa */
  function waUrl(text) { return 'https://wa.me/' + (C.whatsapp || '') + '?text=' + encodeURIComponent(text || C.whatsappMensaje || ''); }
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var t = a.getAttribute('data-wa'); a.href = waUrl(t === '1' || t === '' ? C.whatsappMensaje : t);
    a.target = '_blank'; a.rel = 'noopener';
  });
  document.querySelectorAll('[data-mail]').forEach(function (a) { a.href = 'mailto:' + (C.email || ''); a.textContent = a.textContent || C.email; });

  /* inclinación 3D en tarjetas */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.tilt').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty('--ry', (x * 9) + 'deg'); c.style.setProperty('--rx', (-y * 9) + 'deg');
      });
      c.addEventListener('pointerleave', function () { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
    });
  }
})();
