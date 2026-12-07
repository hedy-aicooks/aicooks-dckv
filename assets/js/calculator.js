/* Fan energy savings estimator — AICOOKS DCKV.
   Model: P ∝ speed³ (fan affinity laws). Screening estimate only. */
(function () {
  'use strict';
  var form = document.getElementById('savings-calculator');
  if (!form) return;

  var TARIFFS = {
    CN: { label: 'China (CNY)', value: 0.85, currency: '¥' },
    SG: { label: 'Singapore (SGD)', value: 0.28, currency: 'S$' },
    US: { label: 'United States (USD)', value: 0.16, currency: '$' },
    AU: { label: 'Australia (AUD)', value: 0.32, currency: 'A$' },
    VN: { label: 'Vietnam (VND)', value: 2200, currency: '₫' },
    ID: { label: 'Indonesia (IDR)', value: 1500, currency: 'Rp' },
    MY: { label: 'Malaysia (MYR)', value: 0.55, currency: 'RM' },
    TH: { label: 'Thailand (THB)', value: 4.2, currency: '฿' },
    OTHER: { label: 'Other / custom', value: 0.20, currency: '$' }
  };

  var country = document.getElementById('calc-country');
  var priceInput = document.getElementById('calc-price');
  var priceHint = document.getElementById('price-hint');
  var customNote = document.getElementById('custom-tariff-note');

  function money(value, currency) {
    if (currency === '₫' || currency === 'Rp' || currency === '฿') {
      return currency + Math.round(value).toLocaleString('en-US');
    }
    return currency + value.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function syncCountry() {
    var t = TARIFFS[country.value];
    priceInput.value = t.value;
    priceHint.textContent = 'Indicative commercial tariff for ' + t.label.split(' (')[0] + ' — replace with your own bill.';
    customNote.hidden = country.value !== 'OTHER';
  }

  function num(id) {
    var el = document.getElementById(id);
    var v = parseFloat(el.value);
    return isNaN(v) ? 0 : v;
  }

  function selected(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? parseFloat(el.value) : 0;
  }

  function calculate() {
    var exhaustKW = num('calc-exhaust-kw');
    var hours = num('calc-hours');
    var days = num('calc-days');
    var airflow = selected('activity') || 0.70;           // airflow fraction under DCKV
    var makeupRatio = num('calc-makeup-ratio') / 100;      // make-up air as % of exhaust
    var conditioned = num('calc-conditioned') / 100;       // share of make-up air that is conditioned
    var cop = num('calc-cop') || 3.0;
    var tariff = num('calc-price');
    var grid = num('calc-grid') || 0.5;
    var controlMakeup = document.getElementById('calc-control-makeup').checked ? 1 : 0;

    var weeks = 52;
    var runHours = hours * days * weeks;
    var baselineFan = exhaustKW * runHours;                 // fans at 100% all service
    var cube = Math.pow(airflow, 3);
    var exhaustSaved = baselineFan * (1 - cube);

    var makeupSaved = 0;
    if (controlMakeup) {
      makeupSaved = baselineFan * makeupRatio * (1 - cube);
    }

    // Conditioned make-up air: fewer kWh of air thrown away by the hood.
    // Simplified: 1 kW of fan avoids roughly 1.8 kW of cooling at these conditions.
    var coolingSaved = 0;
    if (controlMakeup && conditioned > 0) {
      var avoidedAirflowEnergy = makeupSaved * conditioned;
      coolingSaved = (avoidedAirflowEnergy * 1.8) / cop;
    }

    var totalKWh = exhaustSaved + makeupSaved + coolingSaved;
    var cost = totalKWh * tariff;
    var co2 = totalKWh * grid / 1000;
    // Baseline includes exhaust + make-up air + the cooling of that make-up air.
    var baselineCooling = controlMakeup ? (baselineFan * makeupRatio * conditioned * 1.8) / cop : 0;
    var baselineCost = (baselineFan * (1 + makeupRatio * controlMakeup) + baselineCooling) * tariff;
    var pct = baselineCost > 0 ? (cost / baselineCost) * 100 : 0;

    var currency = TARIFFS[country.value].currency;
    document.getElementById('out-kwh').textContent = Math.round(totalKWh).toLocaleString('en-US') + ' kWh';
    document.getElementById('out-cost').textContent = money(cost, currency);
    document.getElementById('out-co2').textContent = co2.toFixed(1) + ' t CO₂e';
    document.getElementById('out-pct').textContent = pct.toFixed(0) + '% of fan + cooling bill';

    var bars = [
      { label: 'Exhaust fan motors', value: exhaustSaved, color: '68%' },
      { label: 'Make-up air fans', value: makeupSaved, color: '22%' },
      { label: 'Cooling and dehumidification', value: coolingSaved, color: '10%' }
    ];
    var max = Math.max(1, exhaustSaved, makeupSaved, coolingSaved);
    bars.forEach(function (b, i) {
      var row = document.getElementById('bar-' + i);
      row.querySelector('.bar-label span:first-child').textContent = b.label;
      row.querySelector('.bar-label span:last-child').textContent = Math.round(b.value).toLocaleString('en-US') + ' kWh';
      row.querySelector('.bar-fill').style.width = (b.value / max * 100) + '%';
    });

    var caption = document.getElementById('result-caption');
    caption.textContent = 'Based on ' + exhaustKW + ' kW exhaust fans running ' + hours + ' h/day, ' + days + ' days/week at ' + Math.round(airflow * 100) + '% average airflow with DCKV.';

    // Populate the hidden fields used by the email-the-results form.
    var resultsField = document.getElementById('calc-email-results');
    if (resultsField) {
      resultsField.value = [
        'AICOOKS DCKV — kitchen energy estimate',
        '',
        'INPUTS',
        'Country/region: ' + TARIFFS[country.value].label,
        'Exhaust fan rating: ' + exhaustKW + ' kW',
        'Operating hours: ' + hours + ' h/day, ' + days + ' days/week',
        'Average airflow with DCKV: ' + Math.round(airflow * 100) + '%',
        'Make-up air fans: ' + (controlMakeup ? 'controlled (' + num('calc-makeup-ratio') + '% of exhaust)' : 'not controlled'),
        'Conditioned make-up air: ' + num('calc-conditioned') + '%',
        'Cooling COP: ' + cop,
        'Tariff: ' + tariff + ' ' + currency + '/kWh',
        'Grid emission factor: ' + grid + ' kg CO2e/kWh',
        '',
        'RESULTS',
        'Estimated annual electricity saved: ' + Math.round(totalKWh).toLocaleString('en-US') + ' kWh',
        'Estimated annual cost saved: ' + money(cost, currency),
        'Estimated annual CO2 avoided: ' + co2.toFixed(1) + ' t CO2e',
        'Share of baseline fan + cooling bill: ' + pct.toFixed(0) + '%',
        'Breakdown — exhaust: ' + Math.round(exhaustSaved).toLocaleString('en-US') +
          ' kWh, make-up: ' + Math.round(makeupSaved).toLocaleString('en-US') +
          ' kWh, cooling: ' + Math.round(coolingSaved).toLocaleString('en-US') + ' kWh',
        '',
        'Screening estimate only. Verified savings require a site survey and measured baseline.'
      ].join('\n');
    }

    // Structured data stays honest: this is a screening tool, not a guarantee.
  }

  // Email the estimate to the visitor via Web3Forms (no backend required).
  var emailForm = document.getElementById('calc-email-form');
  if (emailForm) {
    emailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = document.getElementById('calc-send-btn');
      var status = document.getElementById('calc-send-status');
      // Re-run so the hidden results always match the current inputs.
      calculate();
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      if (status) { status.textContent = ''; status.style.color = ''; }
      var data = new FormData(emailForm);
      fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
        .then(function (r) { return r.json(); })
        .then(function (json) {
          if (json && json.success) {
            if (status) { status.style.color = '#137a59'; status.textContent = 'Sent — check your inbox. A copy has also reached our team.'; }
            emailForm.reset();
          } else {
            throw new Error('submit failed');
          }
        })
        .catch(function () {
          if (status) {
            status.style.color = '#b45309';
            status.textContent = 'Email could not be sent right now. Please use the contact form instead.';
          }
        })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = 'Send results to my email'; }
        });
    });
  }

  form.addEventListener('change', function (e) {
    if (e.target === country) { syncCountry(); }
    calculate();
  });
  form.addEventListener('input', function (e) {
    if (e.target === priceInput || e.target.id === 'calc-price') {
      var t = TARIFFS[country.value];
      // if user edits tariff, keep it (they know their bill)
    }
    calculate();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); calculate(); });

  syncCountry();
  calculate();
})();
