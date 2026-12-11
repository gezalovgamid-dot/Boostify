(function () {
  // мобильное меню
  var b = document.querySelector('.burger'), m = document.getElementById('menu');
  b.addEventListener('click', function () {
    var o = m.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
    b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });

  // переключатель тарифов
  var sw = document.getElementById('sw'), lm = document.getElementById('lm'), ly = document.getElementById('ly');
  sw.addEventListener('click', function () {
    var y = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', y);
    sw.classList.toggle('y', y);
    lm.classList.toggle('on', !y); ly.classList.toggle('on', y);
    document.querySelectorAll('.pp b').forEach(function (el) { el.textContent = '$' + (y ? el.dataset.y : el.dataset.m); });
  });

  // FAQ
  document.querySelectorAll('.fq button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !open);
      document.getElementById(btn.getAttribute('aria-controls')).hidden = open;
      btn.parentNode.parentNode.classList.toggle('open', !open);
    });
  });

  // отзывы: стрелки
  var l = document.getElementById('tlist');
  function step(d) { var c = l.querySelector('.tcard'); l.scrollBy({ left: d * (c.offsetWidth + 16), behavior: 'smooth' }); }
  document.getElementById('prev').addEventListener('click', function () { step(-1); });
  document.getElementById('next').addEventListener('click', function () { step(1); });
})();
