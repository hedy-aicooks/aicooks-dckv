(function () {
  'use strict';

  var COOKIE = 'googtrans';
  var YEAR = 60 * 60 * 24 * 365;

  function readCookie(name) {
    var parts = document.cookie ? document.cookie.split(';') : [];
    for (var i = 0; i < parts.length; i += 1) {
      var piece = parts[i].trim();
      var pos = piece.indexOf('=');
      if (pos !== -1 && decodeURIComponent(piece.slice(0, pos)) === name) {
        return decodeURIComponent(piece.slice(pos + 1));
      }
    }
    return '';
  }

  function currentCode() {
    var value = readCookie(COOKIE);
    var parts = value.split('/');
    return parts.length > 2 ? parts[2] : 'en';
  }

  function setCode(code) {
    document.cookie = COOKIE + '=/en/' + code + '; path=/; Max-Age=' + YEAR + '; SameSite=Lax';
  }

  function clearCode() {
    document.cookie = COOKIE + '=; path=/; Max-Age=0; SameSite=Lax';
  }

  function syncSelects() {
    var code = currentCode();
    var selects = document.querySelectorAll('[data-lang-select]');
    for (var i = 0; i < selects.length; i += 1) {
      selects[i].value = code;
    }
  }

  document.addEventListener('DOMContentLoaded', syncSelects);

  document.addEventListener('change', function (event) {
    var target = event.target;
    if (!target || !target.matches || !target.matches('[data-lang-select]')) return;

    var code = target.value;
    if (code === currentCode()) return;

    if (code === 'en') clearCode();
    else setCode(code);

    window.location.reload();
  });
})();
