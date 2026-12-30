/* BrandMe redesign preview — small, dependency-free behaviour */
(function () {
  'use strict';

  // mobile drawer
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var closeBtn = document.getElementById('drawerClose');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) drawer.addEventListener('click', function (e) { if (e.target === drawer) setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });

  // faq accordion
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('is-open');
      var parent = item.parentElement;
      parent.querySelectorAll('.faq__item.is-open').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.faq__a').style.maxHeight = '';
          other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('is-open', !open);
      q.setAttribute('aria-expanded', String(!open));
      a.style.maxHeight = !open ? a.scrollHeight + 40 + 'px' : '';
    });
  });

  // work filters
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('#workGrid .work');
  if (filters.length && cards.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filters.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var cat = btn.getAttribute('data-filter');
        cards.forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // lead form -> whatsapp
  var form = document.getElementById('leadForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) {
        var el = document.getElementById(id);
        return el && el.value ? el.value.trim() : '—';
      };
      var text = 'مرحبًا براند مي،\n'
        + 'الاسم: ' + val('name') + '\n'
        + 'الواتساب: ' + val('phone') + '\n'
        + 'الخدمة: ' + val('service') + '\n'
        + 'الميزانية: ' + val('budget') + '\n'
        + 'التفاصيل: ' + val('msg');
      window.open('https://wa.me/201002052205?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  // mark current page in nav (safety net for direct file links)
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    if (a.getAttribute('href') === path) a.classList.add('is-active');
  });
})();
