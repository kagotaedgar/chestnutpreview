/* Chestnut site script. Progressive enhancement only: the site reads fine without it. */
(function () {
  // Mobile navigation: full-width menu, Escape dismissal and focus return.
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    function setMenuOpen(open) {
      menu.hidden = !open;
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      var label = btn.querySelector('.menu-label');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    }
    btn.addEventListener('click', function () {
      setMenuOpen(menu.hidden || !menu.classList.contains('open'));
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenuOpen(false); btn.focus(); }
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenuOpen(false); });
    });
  }

  // Desktop dropdowns are real links in the HTML; JavaScript only controls visibility.
  var navGroups = Array.prototype.slice.call(document.querySelectorAll('.nav-group'));
  function closeNavGroups(except) {
    navGroups.forEach(function (group) {
      if (group === except) return;
      var trigger = group.querySelector('.nav-trigger'), panel = group.querySelector('.nav-dropdown');
      if (trigger && panel) { trigger.setAttribute('aria-expanded', 'false'); panel.hidden = true; group.classList.remove('is-open'); }
    });
  }
  navGroups.forEach(function (group) {
    var trigger = group.querySelector('.nav-trigger'), panel = group.querySelector('.nav-dropdown');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', function () {
      var open = trigger.getAttribute('aria-expanded') !== 'true';
      closeNavGroups(group);
      trigger.setAttribute('aria-expanded', String(open)); panel.hidden = !open; group.classList.toggle('is-open', open);
    });
    group.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeNavGroups(); trigger.focus(); }
      if ((e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') && e.target === trigger) {
        e.preventDefault(); trigger.click(); var first = panel.querySelector('a'); if (first) first.focus();
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.nav-group')) closeNavGroups();
  });


  // Client-experience carousel
  document.querySelectorAll('.testimonial-carousel').forEach(function(root){
    var slides=Array.prototype.slice.call(root.querySelectorAll('.testimonial-slide'));
    var dots=Array.prototype.slice.call(root.querySelectorAll('.testimonial-dots button'));
    if(!slides.length)return; var index=0, timer;
    function show(n){index=(n+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('is-active',k===index);s.setAttribute('aria-hidden',k===index?'false':'true')});dots.forEach(function(d,k){d.classList.toggle('is-active',k===index)});restart();}
    function restart(){clearInterval(timer);timer=setInterval(function(){show(index+1)},7000);}
    root.querySelector('.testimonial-prev').addEventListener('click',function(){show(index-1)});
    root.querySelector('.testimonial-next').addEventListener('click',function(){show(index+1)});
    dots.forEach(function(d,k){d.addEventListener('click',function(){show(k)})});
    root.addEventListener('mouseenter',function(){clearInterval(timer)});root.addEventListener('mouseleave',restart);show(0);
  });

  // Conversion analytics: CTA clicks, contact actions, and form engagement.
  // Events are harmless when GA4 is not configured; track() only fires when gtag exists.
  function track(name, params) { if (window.gtag) window.gtag('event', name, params || {}); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var label = (a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 80);
    if (h.indexOf('tel:') === 0) track('phone_click', { link_text: label, destination: h });
    else if (h.indexOf('wa.me') > -1) track('whatsapp_click', { link_text: label, destination: h });
    else if (h.indexOf('mailto:') === 0) track('email_click', { link_text: label, destination: h });
    else if (h.indexOf('/get-a-quote') === 0) { track('cta_click', { cta_type: 'quote', link_text: label, destination: h, page_location: location.pathname }); track('quote_cta_click', { link_text: label, page_location: location.pathname }); }
    else if (h.indexOf('calendly.com') > -1 || h.indexOf('/contact-us') === 0) track('cta_click', { cta_type: 'consultation_or_contact', link_text: label, destination: h, page_location: location.pathname });
    else if (h.indexOf('/insurance-portfolio-review') === 0) track('cta_click', { cta_type: 'insurance_review', link_text: label, destination: h, page_location: location.pathname });
  });

  // Track first engagement with each enquiry form once per page view.
  document.querySelectorAll('form[data-chestnut-form]').forEach(function (form) {
    var formName = form.getAttribute('data-chestnut-form') || 'unknown';
    var started = false;
    function markStart() {
      if (started) return;
      started = true;
      track('form_start', { form: formName, page_location: location.pathname });
    }
    form.addEventListener('focusin', markStart, { once: true });
    form.addEventListener('input', markStart, { once: true });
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
    var submitting = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      track('form_submit_attempt', { form: form.getAttribute('data-chestnut-form') || 'unknown', page_location: location.pathname });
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
      if (bad) { track('form_validation_error', { form: form.getAttribute('data-chestnut-form') || 'unknown', field: bad.name || bad.id || 'unknown' }); bad.focus(); say('bad', 'Please check the highlighted fields.'); return; }

      var data = {}; new FormData(form).forEach(function (v, k) { if (k !== 'website') data[k] = v; });
      data._form = form.getAttribute('data-chestnut-form'); data._page = location.pathname;
      var endpoint = form.getAttribute('data-endpoint'), email = form.getAttribute('data-email');

      if (endpoint) {
        submitting = true;
        var submitButton = form.querySelector('[type="submit"]');
        var originalButtonText = submitButton ? submitButton.textContent : '';
        if (submitButton) { submitButton.disabled = true; submitButton.setAttribute('aria-disabled', 'true'); }
        say('warn', 'Sending your enquiry securely...');
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var timeout = controller ? setTimeout(function () { controller.abort(); }, 20000) : null;
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: controller ? controller.signal : undefined })
          .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r;
          })
          .then(function () {
            form.reset(); syncConditional();
            track('form_submit', { form: data._form, delivery: 'endpoint' });
            track('form_delivery_success', { form: data._form, delivery: 'endpoint' });
            say('ok', 'Thank you. Your enquiry has been received. An advisor will get back to you.');
          })
          .catch(function () {
            track('form_delivery_failure', { form: data._form, delivery: 'endpoint' });
            say('bad', 'We could not confirm receipt of your enquiry. Please try again, or contact us directly using the details on this page.');
          })
          .then(function () {
            if (timeout) clearTimeout(timeout);
            submitting = false;
            if (submitButton) { submitButton.disabled = false; submitButton.removeAttribute('aria-disabled'); submitButton.textContent = originalButtonText; }
          });
      } else if (email) {
        var lines = Object.keys(data).filter(function (k) { return k.charAt(0) !== '_' && data[k]; }).map(function (k) { return k + ': ' + data[k]; });
        location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(form.getAttribute('data-subject') || 'Enquiry') + '&body=' + encodeURIComponent(lines.join('\n'));
        track('form_email_open', { form: data._form, delivery: 'mailto' });
        say('warn', 'Your email app should now open with your enquiry filled in. Nothing is sent until you press send in your email app. This website does not store your details.');
      } else {
        track('form_delivery_unavailable', { form: data._form });
        say('warn', 'Your details look complete, but this form is not connected to an inbox yet, so nothing has been sent or stored. Please use the contact details on this site instead.');
      }
    });
  });
})();
