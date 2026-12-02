/* Chestnut site script. Progressive enhancement only: the site reads fine without it. */
(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Analytics events (only fire if gtag exists)
  function track(name, params) { if (window.gtag) window.gtag('event', name, params || {}); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) track('phone_click');
    else if (h.indexOf('wa.me') > -1) track('whatsapp_click');
    else if (h.indexOf('mailto:') === 0) track('email_click');
  });

  // Conditional fields on the quote form
  var cover = document.getElementById('cover');
  function syncConditional() {
    if (!cover) return;
    var group = cover.options[cover.selectedIndex] ? cover.options[cover.selectedIndex].getAttribute('data-group') : '';
    document.querySelectorAll('.conditional').forEach(function (el) {
      el.hidden = el.getAttribute('data-for').split(' ').indexOf(group) === -1;
    });
  }
  if (cover) {
    var q = new URLSearchParams(location.search).get('cover');
    if (q) { for (var i = 0; i < cover.options.length; i++) { if (cover.options[i].value === q) cover.selectedIndex = i; } }
    cover.addEventListener('change', syncConditional);
    syncConditional();
  }

  // A motor-calculator selection is a confirmation request, not a fresh quote.
  var quoteParams = new URLSearchParams(location.search);
  if (quoteParams.get('stage') === 'confirm') {
    var pageTitle = document.querySelector('.page-hero h1');
    var pageLead = document.querySelector('.page-hero .lead');
    var quoteSubmit = document.querySelector('form[data-chestnut-form="quote"] button[type="submit"]');
    var quoteForm = document.querySelector('form[data-chestnut-form="quote"]');
    var messageField = document.getElementById('message');
    var details = [
      'Motor quotation confirmation request',
      'Insurer: ' + (quoteParams.get('insurer') || ''),
      'Cover: ' + (quoteParams.get('cover_type') || ''),
      'Vehicle: ' + (quoteParams.get('vehicle') || ''),
      quoteParams.get('vehicle_value') ? 'Vehicle value: KES ' + quoteParams.get('vehicle_value') : '',
      quoteParams.get('registration') ? 'Registration: ' + quoteParams.get('registration') : '',
      quoteParams.get('total') ? 'Indicative total: KES ' + Number(quoteParams.get('total')).toLocaleString('en-KE', {minimumFractionDigits:2,maximumFractionDigits:2}) : '',
      quoteParams.get('benefits') ? 'Benefits: ' + quoteParams.get('benefits') : ''
    ].filter(Boolean).join('\\n');
    if (pageTitle) pageTitle.textContent = 'Confirm your motor quotation';
    if (pageLead) pageLead.textContent = 'Your indicative premium is shown below. Share your contact details so Chestnut can confirm the insurer’s final premium and terms.';
    if (quoteSubmit) quoteSubmit.textContent = 'Send confirmation request';
    if (quoteForm) quoteForm.setAttribute('data-subject', 'Motor quotation confirmation request');
    if (messageField) messageField.value = details;
  }

  // Forms: validation, then delivery by whichever route is configured
  document.querySelectorAll('form[data-chestnut-form]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    function say(kind, msg) { status.className = 'form-status show ' + kind; status.textContent = msg; status.focus(); }
    function fieldErr(input, msg) {
      var box = input.closest('.field'); var err = box && box.querySelector('.err');
      if (msg) { input.setAttribute('aria-invalid', 'true'); if (err) err.textContent = msg; }
      else { input.removeAttribute('aria-invalid'); if (err) err.textContent = ''; }
    }
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.querySelector('.hp input') && form.querySelector('.hp input').value) return; // honeypot
      var bad = null;
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (el.closest('[hidden]')) return;
        var v = (el.value || '').trim(), msg = '';
        if (el.required && el.type === 'checkbox' && !el.checked) msg = 'Please tick this box to continue.';
        else if (el.required && el.type !== 'checkbox' && !v) msg = 'This field is required.';
        else if (el.type === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = 'Enter a valid email address.';
        else if (el.type === 'tel' && v && !/^[+\d][\d\s\-()]{6,}$/.test(v)) msg = 'Enter a valid phone number.';
        fieldErr(el, msg); if (msg && !bad) bad = el;
      });
      if (bad) { bad.focus(); say('bad', 'Please check the highlighted fields.'); return; }

      var data = {}; new FormData(form).forEach(function (v, k) { if (k !== 'website') data[k] = v; });
      data._form = form.getAttribute('data-chestnut-form'); data._page = location.pathname;
      var endpoint = form.getAttribute('data-endpoint'), email = form.getAttribute('data-email');

      if (endpoint) {
        say('warn', 'Sending...');
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); syncConditional(); track('form_submit', { form: data._form }); say('ok', 'Thank you. Your enquiry has been sent. An advisor will get back to you.'); })
          .catch(function () { say('bad', 'We could not send your enquiry. Please try again, or contact us directly using the details on this page.'); });
      } else if (email) {
        var lines = Object.keys(data).filter(function (k) { return k.charAt(0) !== '_' && data[k]; }).map(function (k) { return k + ': ' + data[k]; });
        location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(form.getAttribute('data-subject') || 'Enquiry') + '&body=' + encodeURIComponent(lines.join('\n'));
        track('form_submit', { form: data._form, route: 'mailto' });
        say('warn', 'Your email app should now open with your enquiry filled in. Nothing is sent until you press send in your email app. This website does not store your details.');
      } else {
        say('warn', 'Your details look complete, but this form is not connected to an inbox yet, so nothing has been sent or stored. Please use the contact details on this site instead.');
      }
    });
  });
})();
