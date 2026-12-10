/* CRISOSA — language, menu, and the quote form.
   No dependencies. Copy lives in data-es / data-en. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var STORE = 'crisosa-lang';
  var ATTRS = { ph: 'placeholder', alt: 'alt', label: 'aria-label' };

  function setLang(lang) {
    lang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    $$('[data-' + lang + ']').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });
    Object.keys(ATTRS).forEach(function (k) {
      $$('[data-' + lang + '-' + k + ']').forEach(function (el) {
        el.setAttribute(ATTRS[k], el.getAttribute('data-' + lang + '-' + k));
      });
    });
    var t = document.body.getAttribute('data-' + lang + '-doctitle');
    if (t) document.title = t;
    var d = document.body.getAttribute('data-' + lang + '-docdesc');
    var meta = $('meta[name="description"]');
    if (d && meta) meta.setAttribute('content', d);
    $$('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('form.quote-form input[name="_subject"]').forEach(function (input) {
      input.value = lang === 'en'
        ? 'New quote request – crisosa.com'
        : 'Nueva solicitud de cotización – crisosa.com';
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) {}
  setLang(saved || ((navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'));
  $$('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var menu = $('#menu');
  var trig = $('#mtrig');
  function closeMenu() {
    if (!menu || !trig) return;
    menu.hidden = true;
    trig.setAttribute('aria-expanded', 'false');
  }
  if (menu && trig) {
    trig.addEventListener('click', function () {
      var open = trig.getAttribute('aria-expanded') === 'true';
      menu.hidden = open;
      trig.setAttribute('aria-expanded', String(!open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
  }

  var params = new URLSearchParams(location.search);
  var servicio = params.get('servicio');
  $$('form.quote-form').forEach(function (form) {
    var sel = $('select[name="service"]', form);
    if (servicio && sel && sel.querySelector('option[value="' + servicio + '"]')) sel.value = servicio;
    var email = $('input[name="email"]', form);
    var reply = $('input[name="_replyto"]', form);
    function syncReply() {
      if (reply && email) reply.value = email.value;
    }
    if (email) email.addEventListener('input', syncReply);
    // Do not call preventDefault. FormSubmit's captcha only runs on a real POST.
    form.addEventListener('submit', syncReply);
  });

  var yr = $('#yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  window.CRISOSA = { setLang: setLang };
})();
