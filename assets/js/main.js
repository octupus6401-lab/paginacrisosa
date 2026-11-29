/* CRISOSA — language, menu, and the quote form.
   No dependencies. Copy lives in data-es / data-en. */
(function () {
  'use strict';

  var EMAIL = 'ventas@crisosa.com';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var STORE = 'crisosa-lang';
  var ATTRS = { ph: 'placeholder', alt: 'alt', label: 'aria-label' };

  function setLang(lang) {
    document.documentElement.lang = lang === 'en' ? 'en' : 'es';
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
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = $('button[type="submit"]', form);
      var ok = $('.form__status--ok', form);
      var err = $('.form__status--err', form);
      if (ok) ok.hidden = true;
      if (err) err.hidden = true;
      var fd = new FormData(form);
      if (String(fd.get('_honey') || '').trim() !== '') {
        if (ok) ok.hidden = false;
        if (btn) btn.disabled = true;
        return;
      }
      var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
      var label = sel && sel.selectedOptions.length ? sel.selectedOptions[0].textContent.trim() : (fd.get('service') || '');
      var keys = lang === 'en'
        ? ['Company', 'Contact', 'Email', 'Phone', 'Service', 'm², pallets or volume', 'Message']
        : ['Empresa', 'Contacto', 'Correo', 'Teléfono', 'Servicio', 'm², tarimas o volumen', 'Mensaje'];
      var values = [fd.get('company'), fd.get('name'), fd.get('email'), fd.get('phone'), label, fd.get('volume'), fd.get('message')];
      var payload = {
        _subject: lang === 'en' ? 'New quote request – crisosa.com' : 'Nueva solicitud de cotización – crisosa.com',
        _template: 'table',
        _captcha: 'false',
        _honey: '',
        _replyto: fd.get('email') || ''
      };
      keys.forEach(function (key, i) { payload[key] = values[i] == null ? '' : String(values[i]); });
      if (btn) btn.disabled = true;
      fetch('https://formsubmit.co/ajax/' + EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.text().then(function (text) {
          var data = {};
          try { data = JSON.parse(text); } catch (parseErr) { throw new Error('submit'); }
          if (!res.ok || String(data.success) !== 'true') throw new Error('submit');
          if (ok) ok.hidden = false;
        });
      }).catch(function () {
        if (btn) btn.disabled = false;
        if (err) err.hidden = false;
      });
    });
  });

  var yr = $('#yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  window.CRISOSA = { setLang: setLang };
})();
