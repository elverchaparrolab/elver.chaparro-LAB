/* Barra inferior: marca la sección que se está leyendo. */
(function () {
  var enlaces = [].slice.call(document.querySelectorAll('.tabbar a[href^="#"]'));
  if (enlaces.length < 2) return;
  var secciones = [].slice.call(document.querySelectorAll('main section[id]'));
  var pendiente = false;
  function marcar() {
    pendiente = false;
    var linea = window.innerHeight * 0.35, actual = null;
    secciones.forEach(function (s) { if (s.getBoundingClientRect().top <= linea) actual = s.id; });
    if (!actual || actual === 'orientacion') actual = 'inicio';
    enlaces.forEach(function (a) {
      if (a.getAttribute('href') === '#' + actual) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); }
  }, { passive: true });
  window.addEventListener('resize', marcar);
  marcar();
})();
