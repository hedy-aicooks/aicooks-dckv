/* AICOOKS DCKV — shared UI behaviours. No dependencies. */
(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  var megaItems = Array.prototype.slice.call(document.querySelectorAll('.has-mega'));
  var desktop = window.matchMedia('(min-width: 1181px)');

  function setMega(item, open) {
    if (!item) return;
    var trigger = item.querySelector('.nav-trigger');
    item.classList.toggle('open', open);
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeMegas(except) {
    megaItems.forEach(function (item) { if (item !== except) setMega(item, false); });
  }

  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) closeMegas();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        closeMegas();
      }
    });
  }

  megaItems.forEach(function (item) {
    var trigger = item.querySelector('.nav-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !item.classList.contains('open');
      closeMegas(item);
      setMega(item, open);
    });
    item.addEventListener('mouseenter', function () {
      if (desktop.matches) { closeMegas(item); setMega(item, true); }
    });
    item.addEventListener('mouseleave', function () {
      if (desktop.matches) setMega(item, false);
    });
    item.addEventListener('focusin', function () {
      if (desktop.matches) { closeMegas(item); setMega(item, true); }
    });
    item.addEventListener('focusout', function (e) {
      if (desktop.matches && !item.contains(e.relatedTarget)) setMega(item, false);
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-mega')) closeMegas();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMegas(); if (nav) nav.classList.remove('open'); }
  });

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form -> Web3Forms (same endpoint + access key as original site), with mailto fallback
  var form = document.getElementById('assessment-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('form-status');
      var btn = form.querySelector('button[type="submit"]');
      var data = new FormData(form);
      var name = (data.get('name') || '').toString().trim();
      var company = (data.get('company') || '').toString().trim();
      var email = (data.get('email') || '').toString().trim();
      var product = (data.get('productInterest') || '').toString().trim();
      var stage = (data.get('projectStage') || '').toString().trim();
      var hoods = (data.get('exhaustHoods') || '').toString().trim();
      var first = (data.get('firstDeliverable') || '').toString().trim();
      var exhaust = (data.get('exhaustPower') || '').toString().trim();
      var fresh = (data.get('freshPower') || '').toString().trim();
      var message = (data.get('message') || '').toString().trim();
      var mailBody = [
        'Name: ' + name, 'Company: ' + company, 'Email: ' + email,
        'Product interest: ' + product, 'Project stage: ' + stage,
        'Number of exhaust hoods: ' + hoods, 'What would you like first: ' + first,
        'Exhaust fan power (kW): ' + exhaust, 'Fresh air fan power (kW): ' + fresh,
        '', message || '(not provided)'
      ].join('\n');
      var mailto = 'mailto:jimmy@hedy.com.cn?subject=' +
        encodeURIComponent('New Inquiry from AICOOKS Website — ' + (company || name)) +
        '&body=' + encodeURIComponent(mailBody);

      if (btn) { btn.disabled = true; }
      if (status) { status.textContent = 'Sending your request…'; }

      fetch(form.getAttribute('action'), { method: 'POST', body: data })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.success) { throw new Error('Form service rejected the request'); }
          if (status) { status.textContent = 'Thank you — redirects to the confirmation page…'; }
          form.reset();
          if (typeof gtag === 'function') {
            // Analytics event only. The Ads conversion is reported by the
            // official event snippet on the thank-you page (no double count).
            gtag('event', 'generate_lead', { 'event_category': 'contact', 'event_label': product || 'assessment' });
          }
          window.location.href = '/thank-you.html';
        })
        .catch(function () {
          if (status) {
            status.innerHTML = 'Automatic sending did not work. Please <a href="' + mailto +
              '" style="color:#2f8f6b;text-decoration:underline">open this email</a> or write to jimmy@hedy.com.cn directly.';
          }
        })
        .then(function () { if (btn) { btn.disabled = false; } });
    });
  }

  // Copy email utility
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          var old = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = old; }, 1800);
        });
      }
    });
  });

  // Current year in footer
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  // Live demo embeds grow to their true content height. The demo posts its
  // scrollHeight on load / resize; we match the iframe to it. This removes the
  // nested scrolling that misaligns the caption and cards in WeChat / UC mobile.
  window.addEventListener('message', function (event) {
    if (!event.data || typeof event.data !== 'object') return;
    var h = event.data.aicooksDemoHeight;
    if (typeof h !== 'number' || h < 200 || h > 5000) return;
    var frames = document.querySelectorAll('iframe.demo-frame');
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      if (frame.contentWindow === event.source) {
        var current = parseInt(frame.style.height, 10) || 0;
        if (Math.abs(current - h) > 4) { frame.style.height = h + 'px'; }
      }
    }
  });
})();
